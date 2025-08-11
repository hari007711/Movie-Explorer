"use client";

import React, { memo } from "react";
import { Movie, Genre } from "@/types/tmdb";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { MoviesGrid } from "@/components/MoviesCard"; 

interface TrendingProps {
  movies: Movie[];
  genresList: Genre[];
  searchQuery?: string;
}

const MoviesGridVirtualized = dynamic(
  () => import("@/components/MoviesGridVirtualized"),
  { ssr: false }
);

const Trending = ({ movies, genresList, searchQuery }: TrendingProps) => {
  return (
    <div className="bg-[#2b1b14] text-white p-10">
      <div className="flex items-center justify-between ">
        <h1 className="text-3xl font-bold mb-6 text-white">Trending Movies</h1>
        <Link href={"/dashboard?type=trending"}>
          {movies.length < 7 && (
            <p className="text-white cursor-pointer mb-6 flex items-center hover:text-blue-400">
              See More
              <span className="ml-2">
                <MoveRight strokeWidth={2.25} />
              </span>
            </p>
          )}
        </Link>
      </div>
      {movies.length > 7 ? (
        <MoviesGridVirtualized movies={movies} genresList={genresList} />
      ) : (
        <MoviesGrid movies={movies} genresList={genresList} />
      )}
    </div>
  );
};

export default memo(Trending);