export type Photo = {
  src: string;
  room: string;
  alt: string;
};

export type Room = {
  name: string;
  details: string;
  cover: string;
  photos: Photo[];
};

export type Review = {
  name: string;
  meta: string;
  date: string;
  avatar?: string;
  initial?: string;
  text: string;
  more?: boolean;
};

export type SimilarStay = {
  title: string;
  price: string;
  rating: string;
  image: string;
};
