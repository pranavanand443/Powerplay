const img = (name) => `/assets/images/${name}`;

const rooms = [
  ["Living room 1", "Sofa · Air conditioning · Ceiling fan · TV", ["a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg", "a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg", "f1da1c3d-0d10-481e-9b63-c71f9073f30b.jpeg"]],
  ["Living room 2", "Ceiling fan · Hot tub", ["090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg", "9be71047-fc52-438a-9270-75cb470f6752.jpeg", "f6de1663-4e9c-4414-b63b-29a154a92ee1.jpeg", "2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg", "34529829-a971-44d3-ac2f-90ea3678a34d.jpeg", "153aa732-4935-48b8-a6fe-b469b6af5efc.jpeg", "3c6e6809-1bb1-47a6-8e24-aff593e1c28f.jpeg"]],
  ["Full kitchen", "Breakfast bar · Cooking basics", ["56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg", "ddc853d7-e658-405c-bedc-8f31106c447e.jpeg"]],
  ["Bedroom", "1 double bed · Air conditioning", ["67c61c6f-6260-4809-9510-0360e58a345d.jpeg", "1c827136-4a85-4fe0-8e69-3fd8ea19bb17.jpeg", "0622ab42-b851-4d55-9d9f-df3143bc5909.jpeg", "a74e3c0b-3188-4442-9146-1cd4d6ea45df.jpeg", "48a8ffbc-fbf7-4f84-bc29-ee400da3f08b.jpeg", "3cf31697-f3f3-4c60-82c4-029acb119ae4.jpeg"]],
  ["Full bathroom", "Shower · Hot water", ["97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg"]],
  ["Gym", "Exercise equipment", ["9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg", "246bd88d-4dd6-4117-a401-02a36ebfcf16.jpeg", "4fede77d-7a71-446f-89e3-263af937f3fa.jpeg", "79f59adb-5a5f-4d6c-8109-1f01f4ca0d03.jpeg", "f19d8c0a-1d88-42a4-9218-686d4f0db7e4.jpeg"]],
  ["Exterior", "Building views", ["23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg", "5adfdf3e-d497-4efc-ab8c-fc559dab311e.jpeg", "608748cd-6ee7-4a71-88a2-ba79d3ddba5a.jpeg", "5b856fde-a393-41bf-b373-c9d02e64221f.jpeg", "c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg", "42befad7-fb29-473d-91db-b03e7a544d1d.jpeg"]],
  ["Pool", "Shared outdoor pool", ["fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg", "929545d3-e241-46c0-8a70-c24531ce7b54.jpeg", "8eb65a8b-e795-4870-b141-6f63b1be24ae.jpeg"]],
  ["Additional photos", "", ["70325367-cbae-4993-b560-18cd3f6edd53.jpeg", "cc7a56bd-242c-498a-9aef-0cffac619e54.jpeg", "30ad93b2-293f-494d-b645-626303c6cb93.jpeg", "9642a60d-e9de-4e1a-89c2-9ebd230f4a74.jpeg", "b6599f26-d65c-4df0-baf2-ef18c82a86a3.jpeg", "dc01fd46-b119-48d3-a43b-f6c093e26eca.jpeg", "fe37b80e-da8a-4225-b27b-dfbb5d763c01.jpeg", "3c90338e-86b4-423f-aae1-279e0ccc3a18.jpeg", "862d936c-0f34-4e50-af87-b519e2781d19.jpeg", "79addceb-8c2d-419b-80ff-e29af426a94c.jpeg"]],
];

const photos = rooms.flatMap(([room, , files]) => files.map((file) => ({ room, src: img(file) })));
let index = 0;

function fillDays(id, count, start, selected = []) {
  const root = document.getElementById(id);
  root.innerHTML = `${"<span></span>".repeat(start)}${Array.from({ length: count }, (_, i) => {
    const day = i + 1;
    return `<span class="${selected.includes(day) ? "selected" : ""}">${day}</span>`;
  }).join("")}`;
}

function openTour() {
  document.getElementById("photoTour").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeTour() {
  document.getElementById("photoTour").hidden = true;
  document.body.style.overflow = "";
}

function openLightbox(nextIndex) {
  index = Math.max(0, Math.min(nextIndex, photos.length - 1));
  const photo = photos[index];
  document.getElementById("lbTitle").textContent = photo.room;
  document.getElementById("lbCount").textContent = `${index + 1} of ${photos.length}`;
  document.getElementById("lbImage").src = photo.src;
  document.getElementById("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").hidden = true;
  if (document.getElementById("photoTour").hidden) document.body.style.overflow = "";
}

function renderTour() {
  document.getElementById("tourThumbs").innerHTML = rooms.map(([name, , files], i) => `<button type="button" data-room="room-${i}"><img src="${img(files[0])}" alt=""><span>${name}</span></button>`).join("");
  let running = 0;
  document.getElementById("tourRooms").innerHTML = rooms.map(([name, details, files], roomIndex) => {
    const start = running;
    running += files.length;
    const buttons = files.map((file, i) => `<button type="button" class="${i === 0 && files.length !== 2 ? "wide" : ""}" data-lightbox="${start + i}"><img src="${img(file)}" alt="${name}"></button>`).join("");
    return `<section class="tour-room" id="room-${roomIndex}"><div class="tour-room-text"><h3>${name}</h3>${details ? `<p>${details}</p>` : ""}</div><div class="tour-room-photos">${buttons}</div></section>`;
  }).join("");
}

function renderCards() {
  const reviews = [
    ["A", "Amit", "2 months on Airbnb", "1 week ago", "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property."],
    ["", "Aheesh", "3 years on Airbnb", "2 weeks ago", "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay."],
    ["", "Samiksha", "8 months on Airbnb", "May 2026", "the host nitish was really great help"],
    ["V", "Vedant", "4 years on Airbnb", "May 2026", "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived."],
  ];
  document.getElementById("reviewsGrid").innerHTML = reviews.map(([initial, name, meta, date, text]) => `<article class="review-card"><div class="review-person"><span>${initial || name[0]}</span><div><strong>${name}</strong><small>${meta}</small></div></div><div class="stars">★★★★★ <span>· ${date}</span></div><p>${text}</p></article>`).join("");
  const cohosts = ["Sharath", "Aman Dev Pahwa", "Maria Karen Priyanka", "Simran", "Pallavi", "Sanyukta", "Shruti", "Amisha"];
  document.getElementById("cohosts").innerHTML = cohosts.map((name, i) => `<div><span class="initial-avatar">${name[0]}</span><span>${name}</span></div>`).join("");
  const stays = [["s1.jpeg", "Beautiful Studio with a view to die for", "₹23,600", "4.91"], ["s2.jpeg", "NAQAB - 1bhk with private pool", "₹42,218", "4.95"], ["s3.jpeg", "Greentique Luxury Flat with plunge pool, Calangute", "₹44,506", "4.94"], ["s4.jpeg", "The Tropical Studio | 5 mins to Beach", "₹22,824", "4.96"], ["s5.jpeg", "Luxury Casa Bella 1BHK with plunge pool, Calangute", "₹39,942", "4.95"]];
  document.getElementById("nearbyRow").innerHTML = stays.map(([file, title, price, rating]) => `<article class="nearby-card"><img src="/assets/images/similar/${file}" alt=""><h3>${title}</h3><p>${price} <span>★ ${rating}</span></p></article>`).join("");
}

fillDays("octDays", 31, 4, [18, 23]);
fillDays("novDays", 30, 0);
renderTour();
renderCards();

document.getElementById("openTour").addEventListener("click", openTour);
document.getElementById("closeTour").addEventListener("click", closeTour);
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("backToTour").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => openLightbox(index - 1));
document.getElementById("lbNext").addEventListener("click", () => openLightbox(index + 1));
document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-lightbox]");
  if (target) openLightbox(Number(target.dataset.lightbox));
  const roomTarget = event.target.closest("[data-room]");
  if (roomTarget) document.getElementById(roomTarget.dataset.room).scrollIntoView({ behavior: "smooth", block: "start" });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeTour();
  }
  if (!document.getElementById("lightbox").hidden && event.key === "ArrowLeft") openLightbox(index - 1);
  if (!document.getElementById("lightbox").hidden && event.key === "ArrowRight") openLightbox(index + 1);
});
