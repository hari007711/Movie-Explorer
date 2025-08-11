import React from "react";
import Image from "next/image";
import { Movie, Genre } from "@/types/tmdb";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MoviesGrid } from "@/components/MoviesCard";
import MoviesGridVirtualized from "./MoviesGridVirtualized";

interface TrendingProps {
  movies: Movie[];
  genresList: Genre[];
  searchQuery?: string;
}

const Results = ({ movies, genresList, searchQuery }: TrendingProps) => {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  const searchParams = useSearchParams();
  console.log(searchParams, "searchParams");

  const genreMap = genresList.reduce(
    (map: { [key: number]: string }, genre: Genre) => {
      map[genre.id] = genre.name;
      return map;
    },
    {}
  );

  console.log(searchQuery, "searchQuery");

  return (
    <div className="bg-[#2b1b14] text-white p-10">
      <div className="flex items-center justify-between ">
        <h1 className="text-3xl font-bold mb-6 text-white">Results</h1>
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

export default Results;
