export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  backdrop_path: string;
  genre_ids: number[];
  adult: boolean;
  original_language: string;
  name: string;
}

export interface Genre {
  id: number;
  name: string;
}
