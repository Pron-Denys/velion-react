export type ContentType = "Movie" | "Series" | "Animation" | "Anime";

export type Movie = {
  id: number;
  contentType: ContentType;
  name: string;
  description: string;
  releaseYear: number;
  poster: string;
  trailer: string | null;
  genreId: number;
  genreName: string;
  isAvailable: boolean;
  fullVideoUrl: string | null;
};

export type MediaResponse = {
  items: Movie[];
};