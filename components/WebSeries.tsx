import React from "react";
import Image from "next/image";
import { getPopularTVSeries, getSeriesGenres } from "@/lib/tmdb";
import { Movie, Genre } from "@/types/tmdb";
import { MoveRight } from "lucide-react";

const WebSeries = async () => {
  const [popularTVSeries, genresList] = await Promise.all([
    getPopularTVSeries(),
    getSeriesGenres(),
  ]);

  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  const genreMap = genresList.reduce(
    (map: { [key: number]: string }, genre: Genre) => {
      map[genre.id] = genre.name;
      return map;
    },
    {}
  );

  console.log(popularTVSeries, "trendingMovies");

  return (
    <div className=" bg-[#2b1b14] text-white ">
      <div className="flex items-center justify-between ">
        <h1 className="text-3xl font-bold mb-6 text-white">Web Series</h1>
        <p className="text-white cursor-pointer mb-6 flex items-center hover:text-blue-400">
          See More
          <span className="ml-2">
            <MoveRight  strokeWidth={2.25} />
          </span>
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {popularTVSeries.slice(0, 5).map((movie: Movie) => (
          <div key={movie.id} className="bg-black rounded-lg overflow-hidden">
            <div className="relative h-120">
              {movie.poster_path ? (
                <Image
                  src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                  alt={movie.name}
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
                {movie.name}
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
              <div className="flex gap-2 mb-2">
                {movie.genre_ids.slice(0, 2).map((genreId) => (
                  <span
                    key={genreId}
                    className="text-sm text-gray-300 bg-gray-700 px-2 py-1 rounded-full"
                  >
                    {genreMap[genreId]}
                  </span>
                ))}
                {movie.genre_ids.length > 2 && (
                  <span className="text-sm text-gray-300 bg-gray-700 px-2 py-1 rounded-full">
                    +{movie.genre_ids.length - 2}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold">
                <span role="img" aria-label="star">
                  ⭐
                </span>
                {movie.vote_average.toFixed(1)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WebSeries;
