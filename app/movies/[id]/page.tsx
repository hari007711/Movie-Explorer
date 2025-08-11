import React from "react";
import Image from "next/image";
import {
  getMovieDetails,
  getMovieCredits,
  getSimilarMovies,
  getRecommendedMovies,
} from "@/lib/tmdb";
import AboutHeader from "@/components/header/AboutHeader";
import { Button } from "@/components/ui/button";
import SimilarMovies from "@/components/SimilarMovies";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const MovieDetailPage = async ({ params }: { params: { id: string } }) => {
  const { id } = params;
  const [movieDetails, movieCredits, similarMovies, recommendedMovies] =
    await Promise.all([
      getMovieDetails(id),
      getMovieCredits(id),
      getSimilarMovies(id),
      getRecommendedMovies(id),
    ]);
  if (!movieDetails) {
    return (
      <div className="p-8 text-white bg-black min-h-screen">
        <h1 className="text-2xl font-bold">Movie not found.</h1>
        <p>Please check the movie ID and try again.</p>
      </div>
    );
  }
  console.log(recommendedMovies, "recommendedMovies");
  

  const getYear = (dateString: string) => {
    return dateString.split("-")[0];
  };

  console.log(movieDetails, "movieDetails");

  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  console.log(similarMovies, "similarMovies");

  return (
    <div className="p-8 bg-[#2b1b14] text-white min-h-screen">
      <AboutHeader />
      <div className="pt-15 md:flex-row gap-8">
        <div className="pb-5 flex justify-end">
          <Link href="/dashboard">
            <Button className="bg-orange-600 hover:bg-orange-700 text-black font-semibold rounded-md cursor-pointer">
              <ArrowLeft />
              Back
            </Button>
          </Link>
        </div>
        <div className="relative w-full h-156 mb-5">
          {movieDetails.poster_path && (
            <Image
              src={`${IMAGE_BASE_URL}${movieDetails.poster_path}`}
              alt={movieDetails.title}
              fill
              className="object-cover rounded-md"
              priority
            />
          )}
        </div>

        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{movieDetails.title}</h1>
          <p className="text-lg mb-4 italic">{movieDetails.tagline}</p>
          {/* <p className="text-md font-semibold">
            {getYear(movieDetails.release_date)}
          </p>
          <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold text-yellow-400">
            {movieDetails.vote_average.toFixed(1)}/10
          </div> */}
          <div className="flex items-center gap-4 text-[#a98a75] mb-4">
            <ul className="list-disc list-inside">
              <li className="text-lg font-semibold">
                {getYear(movieDetails.release_date)}
              </li>
            </ul>
            {/* <span className="text-xl font-bold text-white">|</span> */}
            <ul className="list-disc list-inside">
              <li className="text-lg font-semibold ">
                {movieDetails.vote_average.toFixed(1)}/10
              </li>
            </ul>
          </div>
          <p className="text-lg mb-4">{movieDetails.overview}</p>
          <div className="flex mb-10">
            <Button className=" bg-orange-600 hover:bg-orange-700 text-black font-semibold py-2 px-4 rounded-md cursor-pointer mr-5">
              Play
            </Button>
            <Button className=" bg-[#262626] hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-md cursor-pointer border-1">
              Add to My List
            </Button>
          </div>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-2">Cast</h2>
            <div className="flex flex-wrap gap-4 mt-2">
              {movieCredits?.cast?.slice(0, 16)?.map((actor: any) => (
                <div key={actor.id} className="text-center w-24">
                  {actor.profile_path ? (
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mb-2">
                      <Image
                        src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                        alt={actor.name}
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  ) : (
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mb-2">
                      <Image
                        src={"/13.png"}
                        alt={actor.name}
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  )}
                  <p className="font-medium text-sm">{actor.name}</p>
                  <p className="text-xs text-gray-400">{actor.character}</p>
                </div>
              ))}
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-6 text-white">More Like This</h1>
          <SimilarMovies movies={similarMovies.slice(0, 5)} />
          <h1 className="text-3xl font-bold mb-6 text-white">
            Recommended Movies
          </h1>
          <SimilarMovies movies={recommendedMovies.slice(0, 5)} />
          {/* <p className="text-md font-semibold">
            Release Date: {movieDetails.release_date}
          </p> */}
          {/* <p className="text-md font-semibold mt-2">
            Rating: {movieDetails.vote_average.toFixed(1)}
          </p> */}
          {/* <p className="text-md font-semibold mt-2">
            Duration: {movieDetails.runtime} minutes
          </p> */}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
