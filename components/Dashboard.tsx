"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { Movie, Genre } from "@/types/tmdb";
import Trending from "./Trending";
import Popular from "./Popular";
import WebSeries from "./WebSeries";
import DashboardCarousel from "./DashboardCarousel";
import Header from "./header/header";
import Results from "./Results";

interface DashboardProps {
  trendingMovies: Movie[];
  popularMovies: Movie[];
  popularTVSeries: Movie[];
  genresList: Genre[];
  searchQuery: string;
}

const Dashboard = ({
  trendingMovies,
  popularMovies,
  popularTVSeries,
  genresList,
  searchQuery,
}: DashboardProps) => {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  console.log("trendingMovies", trendingMovies);

  if (searchQuery) {
    return (
      <div className="p-8 bg-[#2b1b14] min-h-screen">
        <h1 className="text-3xl text-white">
          Search Results for "{searchQuery}"
        </h1>
        <Results movies={trendingMovies} genresList={genresList} />
      </div>
    );
  }

  switch (type) {
    case "popular":
      return (
        <>
          <div className="pt-20">
            <Popular movies={popularMovies} genresList={genresList} />
          </div>
        </>
      );
    case "trending":
      return (
        <>
          <div className="pt-20">
            <Trending movies={trendingMovies} genresList={genresList} />
          </div>
        </>
      );
    default:
      return (
        <div className="py-10">
          <DashboardCarousel trendingMovies={trendingMovies} />
          <Trending
            movies={trendingMovies.slice(0, 5)}
            genresList={genresList}
          />
          <Popular movies={popularMovies.slice(0, 5)} genresList={genresList} />
        </div>
      );
  }
};

export default Dashboard;
