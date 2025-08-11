"use client";

import React, { useMemo, memo } from "react";
import Image from "next/image";
import { Movie, Genre } from "@/types/tmdb";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import MoviesCard from "@/components/MoviesCard";

interface TrendingProps {
  movies: Movie[];
  genresList: Genre[];
  searchQuery?: string;
}

const Trending = ({ movies, genresList, searchQuery }: TrendingProps) => {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  const genreMap = useMemo(() => {
    return genresList.reduce((map: { [key: number]: string }, genre: Genre) => {
      map[genre.id] = genre.name;
      return map;
    }, {});
  }, [genresList]);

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
      <MoviesCard movies={movies} genresList={genresList} />
    </div>
  );
};

export default memo(Trending);
