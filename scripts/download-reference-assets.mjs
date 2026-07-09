import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const html = await readFile("reference/reference-listing.html", "utf8");
const matches = [...html.matchAll(/src="(\/assets\/[^"]+)"/g)].map((match) => match[1]);
const sources = [...new Set(matches)];
const base = "https://airbnb-clone-umber-two.vercel.app";

let cdpSend;

if (process.env.CDP_ENDPOINT) {
  let id = 0;
  const socket = new WebSocket(process.env.CDP_ENDPOINT);
  const pending = new Map();

  cdpSend = (method, params = {}) => {
    const messageId = ++id;
    socket.send(JSON.stringify({ id: messageId, method, params }));
    return new Promise((resolve, reject) => {
      pending.set(messageId, { resolve, reject });
    });
  };

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) {
      return;
    }
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) {
      reject(new Error(message.error.message));
      return;
    }
    resolve(message.result);
  });

  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  await cdpSend("Runtime.enable");
}

async function fetchAsset(source) {
  if (!cdpSend) {
    const response = await fetch(`${base}${source}`, {
      headers: process.env.REFERENCE_COOKIE
        ? { cookie: process.env.REFERENCE_COOKIE }
        : undefined,
    });
    if (!response.ok) {
      throw new Error(`Failed ${source}: ${response.status}`);
    }
    return Buffer.from(await response.arrayBuffer());
  }

  const expression = `(async () => {
    const response = await fetch(${JSON.stringify(source)}, { credentials: "include" });
    if (!response.ok) throw new Error(String(response.status));
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = "";
    for (let i = 0; i < bytes.length; i += 32768) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
    }
    return btoa(binary);
  })()`;
  const result = await cdpSend("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    throw new Error(`Failed ${source}: ${result.exceptionDetails.text}`);
  }
  return Buffer.from(result.result.value, "base64");
}

for (const source of sources) {
  const target = join("public", source);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, await fetchAsset(source));
  console.log(source);
}

process.exit(0);
