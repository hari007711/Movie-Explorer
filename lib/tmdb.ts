import { Genre, Movie } from "@/types/tmdb";
import axios from "axios";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_READ_ACCESS_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN;

export async function getTrendingMovies() {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/trending/movie/day`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });
    console.log(response, "rrrrrrrr");

    return response.data.results;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    if (axios.isAxiosError(error) && error.response) {
      console.error("API Error Response:", error.response.data);
    }
    return [];
  }
}

export const getMovieDetails = async (id: string) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
      timeout: 10000,
    });
    return response.data;
  } catch (error) {
    // console.error("Error fetching movie details:", error);
    return null;
  }
};

export const getMovieCredits = async (id: string) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}/credits`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });
    return response.data;
  } catch (error) {
    // console.error("Error fetching movie credits:", error);
    return null;
  }
};

export async function getPopularMovies() {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/popular`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });
    return response.data.results;
  } catch (error) {
    // console.error("Error fetching popular movies:", error);
    if (axios.isAxiosError(error) && error.response) {
      // console.error("API Error Response:", error.response.data);
    }
    return [];
  }
}

export async function getPopularTVSeries() {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/tv/popular`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });
    return response.data.results;
  } catch (error) {
    // console.error("Error fetching popular TV series:", error);
    if (axios.isAxiosError(error) && error.response) {
      // console.error("API Error Response:", error.response.data);
    }
    return [];
  }
}

export async function getGenres(): Promise<Genre[]> {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/genre/movie/list`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });
    return response.data.genres;
  } catch (error) {
    // console.error("Error fetching genres:", error);
    return [];
  }
}

export async function getSeriesGenres(): Promise<Genre[]> {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/genre/tv/list`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });
    return response.data.genres;
  } catch (error) {
    // console.error("Error fetching genres:", error);
    return [];
  }
}

export async function getSimilarMovies(id: string): Promise<Movie[]> {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}/similar`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error fetching similar movies:", error);
    return [];
  }
}

export async function getRecommendedMovies(id: string): Promise<Movie[]> {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/${id}/recommendations`,
      {
        headers: {
          Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
          "Content-Type": "application/json;charset=utf-8",
        },
      }
    );
    return response.data.results;
  } catch (error) {
    console.error("Error fetching recommended movies:", error);
    return [];
  }
}

export async function searchMovies(query: string): Promise<Movie[]> {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      headers: {
        Authorization: `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
      params: {
        query: query,
      },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error searching for movies:", error);
    return [];
  }
}
