import type { Review, Room, SimilarStay } from "@/types/listing";

const img = (name: string) => `/assets/images/${name}`;

export const heroPhotos = [
  img("2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg"),
  img("090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg"),
  img("9be71047-fc52-438a-9270-75cb470f6752.jpeg"),
  img("67c61c6f-6260-4809-9510-0360e58a345d.jpeg"),
  img("c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg"),
];

export const rooms: Room[] = [
  {
    name: "Living room 1",
    details: "Sofa · Air conditioning · Ceiling fan · TV",
    cover: img("a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg"),
    photos: [
      img("a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg"),
      img("a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg"),
      img("f1da1c3d-0d10-481e-9b63-c71f9073f30b.jpeg"),
    ].map((src) => ({ src, room: "Living room 1", alt: "Living room 1" })),
  },
  {
    name: "Living room 2",
    details: "Ceiling fan · Hot tub",
    cover: img("090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg"),
    photos: [
      img("090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg"),
      img("9be71047-fc52-438a-9270-75cb470f6752.jpeg"),
      img("f6de1663-4e9c-4414-b63b-29a154a92ee1.jpeg"),
      img("2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg"),
      img("34529829-a971-44d3-ac2f-90ea3678a34d.jpeg"),
      img("153aa732-4935-48b8-a6fe-b469b6af5efc.jpeg"),
      img("3c6e6809-1bb1-47a6-8e24-aff593e1c28f.jpeg"),
    ].map((src) => ({ src, room: "Living room 2", alt: "Living room 2" })),
  },
  {
    name: "Full kitchen",
    details: "Breakfast bar · Cooking basics",
    cover: img("56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg"),
    photos: [
      img("56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg"),
      img("ddc853d7-e658-405c-bedc-8f31106c447e.jpeg"),
    ].map((src) => ({ src, room: "Full kitchen", alt: "Full kitchen" })),
  },
  {
    name: "Bedroom",
    details: "1 double bed · Air conditioning",
    cover: img("67c61c6f-6260-4809-9510-0360e58a345d.jpeg"),
    photos: [
      img("67c61c6f-6260-4809-9510-0360e58a345d.jpeg"),
      img("1c827136-4a85-4fe0-8e69-3fd8ea19bb17.jpeg"),
      img("0622ab42-b851-4d55-9d9f-df3143bc5909.jpeg"),
      img("a74e3c0b-3188-4442-9146-1cd4d6ea45df.jpeg"),
      img("48a8ffbc-fbf7-4f84-bc29-ee400da3f08b.jpeg"),
      img("3cf31697-f3f3-4c60-82c4-029acb119ae4.jpeg"),
    ].map((src) => ({ src, room: "Bedroom", alt: "Bedroom" })),
  },
  {
    name: "Full bathroom",
    details: "Shower · Hot water",
    cover: img("97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg"),
    photos: [
      img("97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg"),
    ].map((src) => ({ src, room: "Full bathroom", alt: "Full bathroom" })),
  },
  {
    name: "Gym",
    details: "Exercise equipment",
    cover: img("9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg"),
    photos: [
      img("9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg"),
      img("246bd88d-4dd6-4117-a401-02a36ebfcf16.jpeg"),
      img("4fede77d-7a71-446f-89e3-263af937f3fa.jpeg"),
      img("79f59adb-5a5f-4d6c-8109-1f01f4ca0d03.jpeg"),
      img("f19d8c0a-1d88-42a4-9218-686d4f0db7e4.jpeg"),
    ].map((src) => ({ src, room: "Gym", alt: "Gym" })),
  },
  {
    name: "Exterior",
    details: "Building views",
    cover: img("23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg"),
    photos: [
      img("23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg"),
      img("5adfdf3e-d497-4efc-ab8c-fc559dab311e.jpeg"),
      img("608748cd-6ee7-4a71-88a2-ba79d3ddba5a.jpeg"),
      img("5b856fde-a393-41bf-b373-c9d02e64221f.jpeg"),
      img("c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg"),
      img("42befad7-fb29-473d-91db-b03e7a544d1d.jpeg"),
    ].map((src) => ({ src, room: "Exterior", alt: "Exterior" })),
  },
  {
    name: "Pool",
    details: "Shared outdoor pool",
    cover: img("fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg"),
    photos: [
      img("fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg"),
      img("929545d3-e241-46c0-8a70-c24531ce7b54.jpeg"),
      img("8eb65a8b-e795-4870-b141-6f63b1be24ae.jpeg"),
    ].map((src) => ({ src, room: "Pool", alt: "Pool" })),
  },
  {
    name: "Additional photos",
    details: "",
    cover: img("70325367-cbae-4993-b560-18cd3f6edd53.jpeg"),
    photos: [
      img("70325367-cbae-4993-b560-18cd3f6edd53.jpeg"),
      img("cc7a56bd-242c-498a-9aef-0cffac619e54.jpeg"),
      img("30ad93b2-293f-494d-b645-626303c6cb93.jpeg"),
      img("9642a60d-e9de-4e1a-89c2-9ebd230f4a74.jpeg"),
      img("b6599f26-d65c-4df0-baf2-ef18c82a86a3.jpeg"),
      img("dc01fd46-b119-48d3-a43b-f6c093e26eca.jpeg"),
      img("fe37b80e-da8a-4225-b27b-dfbb5d763c01.jpeg"),
      img("3c90338e-86b4-423f-aae1-279e0ccc3a18.jpeg"),
      img("862d936c-0f34-4e50-af87-b519e2781d19.jpeg"),
      img("79addceb-8c2d-419b-80ff-e29af426a94c.jpeg"),
    ].map((src) => ({ src, room: "Additional photos", alt: "Additional photos" })),
  },
];

export const allPhotos = rooms.flatMap((room) => room.photos);

export const amenities = [
  "Kitchen",
  "Wifi",
  "Dedicated workspace",
  "Free parking on premises",
  "Pool",
  "Hot tub",
  "Pets allowed",
  "Exterior security cameras on property",
  "Carbon monoxide alarm",
  "Smoke alarm",
];

export const reviews: Review[] = [
  {
    name: "Amit",
    initial: "A",
    meta: "2 months on Airbnb",
    date: "1 week ago",
    text: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
  },
  {
    name: "Aheesh",
    avatar: "/assets/images/avatars/rev1.jpeg",
    meta: "3 years on Airbnb",
    date: "2 weeks ago",
    text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    more: true,
  },
  {
    name: "Samiksha",
    avatar: "/assets/images/avatars/rev2.jpeg",
    meta: "8 months on Airbnb",
    date: "May 2026",
    text: "the host nitish was really great help",
  },
  {
    name: "Vedant",
    initial: "V",
    meta: "4 years on Airbnb",
    date: "May 2026",
    text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine...",
    more: true,
  },
  {
    name: "Vaibhav S",
    avatar: "/assets/images/avatars/rev3.jpeg",
    meta: "3 years on Airbnb",
    date: "May 2026",
    text: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
  },
  {
    name: "Mohd",
    avatar: "/assets/images/avatars/rev4.jpeg",
    meta: "5 years on Airbnb",
    date: "May 2026",
    text: "Great place. Exactly as described in the listing.",
  },
];

export const similarStays: SimilarStay[] = [
  {
    title: "Beautiful Studio with a view to die for",
    price: "₹23,600",
    rating: "4.91",
    image: "/assets/images/similar/s1.jpeg",
  },
  {
    title: "NAQAB - 1bhk with private pool",
    price: "₹42,218",
    rating: "4.95",
    image: "/assets/images/similar/s2.jpeg",
  },
  {
    title: "Greentique Luxury Flat with plunge pool, Calangute",
    price: "₹44,506",
    rating: "4.94",
    image: "/assets/images/similar/s3.jpeg",
  },
  {
    title: "The Tropical Studio | 5 mins to Beach",
    price: "₹22,824",
    rating: "4.96",
    image: "/assets/images/similar/s4.jpeg",
  },
  {
    title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
    price: "₹39,942",
    rating: "4.95",
    image: "/assets/images/similar/s5.jpeg",
  },
  {
    title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool",
    price: "₹45,648",
    rating: "5.0",
    image: "/assets/images/similar/s6.jpeg",
  },
];
