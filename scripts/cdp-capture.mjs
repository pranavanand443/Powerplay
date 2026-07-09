import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const endpoint = process.argv[2];
const action = process.argv[3] ?? "screenshot";
const output = process.argv[4] ?? "capture.png";

if (!endpoint) {
  throw new Error("Usage: node scripts/cdp-capture.mjs <ws-endpoint> <action> <output>");
}

let id = 0;
const socket = new WebSocket(endpoint);
const pending = new Map();

function send(method, params = {}) {
  const messageId = ++id;
  socket.send(JSON.stringify({ id: messageId, method, params }));
  return new Promise((resolve, reject) => {
    pending.set(messageId, { resolve, reject });
  });
}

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

await send("Page.enable");
await send("Runtime.enable");
await send("DOM.enable");

if (action === "screenshot") {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Runtime.evaluate", {
    expression: "document.fonts && document.fonts.ready",
    awaitPromise: true,
  });
  const metrics = await send("Page.getLayoutMetrics");
  const { contentSize } = metrics;
  const capture = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    fromSurface: true,
    clip: {
      x: 0,
      y: 0,
      width: Math.ceil(contentSize.width),
      height: Math.ceil(contentSize.height),
      scale: 1,
    },
  });
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, Buffer.from(capture.data, "base64"));
}

if (action === "viewport") {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Runtime.evaluate", {
    expression: "document.fonts && document.fonts.ready",
    awaitPromise: true,
  });
  const capture = await send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
  });
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, Buffer.from(capture.data, "base64"));
}

if (action === "html") {
  const result = await send("Runtime.evaluate", {
    expression: "document.documentElement.outerHTML",
    returnByValue: true,
  });
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, result.result.value);
}

if (action === "eval") {
  const expression = process.argv.slice(4).join(" ");
  const result = await send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails) {
    console.error(JSON.stringify(result.exceptionDetails, null, 2));
    process.exit(1);
  }
  console.log(JSON.stringify(result.result.value, null, 2));
}

if (action === "cookies") {
  await send("Network.enable");
  const result = await send("Network.getAllCookies");
  console.log(JSON.stringify(result.cookies, null, 2));
}

if (action === "click") {
  const x = Number(process.argv[4]);
  const y = Number(process.argv[5]);
  await send("Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x,
    y,
    button: "none",
  });
  await send("Input.dispatchMouseEvent", {
    type: "mousePressed",
    x,
    y,
    button: "left",
    clickCount: 1,
  });
  await send("Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x,
    y,
    button: "left",
    clickCount: 1,
  });
}

socket.close();
