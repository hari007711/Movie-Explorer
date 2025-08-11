import React from "react";
import Image from "next/image";
import { getSimilarMovies } from "@/lib/tmdb";
import { Movie, Genre } from "@/types/tmdb";
import { MoveRight } from "lucide-react";
import Link from "next/link";

interface SimilarProps {
  movies: Movie[];
}

const SimilarMovies = ({ movies }: SimilarProps) => {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  console.log(movies, "ddddd");

  return (
    <div className=" bg-[#2b1b14] text-white mb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {movies.map((movie: Movie) => (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <div key={movie.id} className="bg-black rounded-lg overflow-hidden">
              <div className="relative h-120">
                {movie.poster_path ? (
                  <Image
                    src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full bg-gray-700">
                    No Image Available
                  </div>
                )}
              </div>
              <div className="p-4">
                <h2 className="text-xl font-semibold truncate mb-2">
                  {movie.title}
                </h2>
                <div className="flex mb-2">
                  {movie.adult ? (
                    <div className="text-gray-400">A 18+</div>
                  ) : (
                    <div className="text-gray-400">UA 13+</div>
                  )}
                  <div className="text-gray-400 ml-5">
                    {movie.original_language.toUpperCase()}
                  </div>
                </div>

                <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold">
                  <span role="img" aria-label="star">
                    ⭐
                  </span>
                  {movie.vote_average.toFixed(1)}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SimilarMovies;
