import React, { Suspense } from "react";
import { Genre, Movie } from "@/types/tmdb";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
// import { MoviesGrid } from "./MoviesCard";

interface TrendingProps {
  movies: Movie[];
  genresList: Genre[];
}

const MoviesGrid = dynamic(
  () => import("./MoviesCard").then((mod) => mod.MoviesGrid), // This targets the named export
  {
    ssr: false,
  }
);


const Popular = ({ movies, genresList }: TrendingProps) => {
  return (
    <div className="py-8 bg-[#2b1b14] text-white p-10">
      <div className="flex items-center justify-between ">
        <h1 className="text-3xl font-bold mb-6">Popular Movies</h1>
        <Link href={"/dashboard?type=popular"}>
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
      <Suspense fallback={<div>Loading Movies...</div>}>
        <MoviesGrid movies={movies} genresList={genresList} />
      </Suspense>
    </div>
  );
};

export default Popular;
