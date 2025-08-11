import React from "react";
import Dashboard from "@/components/Dashboard";
import {
  getTrendingMovies,
  getPopularMovies,
  getPopularTVSeries,
  getGenres,
  searchMovies,
} from "@/lib/tmdb";
import { Movie, Genre } from "@/types/tmdb";
import Header from "@/components/header/header";

const page = async ({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) => {
  const searchQuery = searchParams?.search as string;

  let trendingMovies: Movie[] = [];
  let popularMovies: Movie[] = [];
  let popularTVSeries: Movie[] = [];
  let genresList: Genre[] = [];

  if (searchQuery) {
    const [searchResults, allGenres] = await Promise.all([
      searchMovies(searchQuery),
      getGenres(),
    ]);
    trendingMovies = searchResults;
    genresList = allGenres;
  } else {
    [trendingMovies, popularMovies, popularTVSeries, genresList] =
      await Promise.all([
        getTrendingMovies(),
        getPopularMovies(),
        getPopularTVSeries(),
        getGenres(),
      ]);
  }

  return (
    <div className="bg-[#2b1b14]">
      <Header />
      <Dashboard
        trendingMovies={trendingMovies}
        popularMovies={popularMovies}
        popularTVSeries={popularTVSeries}
        genresList={genresList}
        searchQuery={searchQuery}
      />
    </div>
  );
};

export default page;
