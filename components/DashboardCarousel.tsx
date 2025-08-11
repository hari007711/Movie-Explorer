"use client";

import React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { Movie } from "@/types/tmdb";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "./ui/button";
import Link from "next/link";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const DashboardCarousel = ({ trendingMovies }: { trendingMovies: Movie[] }) => {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  const formatDate = (dateString: string) => {
    if (!dateString) {
      return "";
    }
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };

  console.log(trendingMovies,"ppppppppp");
  

  return (
    <div className="py-8 bg-[#2b1b14] ">
      <div className="pt-15">
        <Carousel
          plugins={[plugin.current]}
          className="w-full max-w-7xl mx-auto"
          onMouseEnter={() => plugin.current.stop()}
          onMouseLeave={() => plugin.current.play()}
        >
          <CarouselContent className="">
            {trendingMovies.map((movie: Movie) => (
              <CarouselItem key={movie.id} className="">
                <div className="bg-gray-900 p-18 rounded-lg flex flex-col md:flex-row items-center md:items-start gap-8 h-150">
                  <div className="relative w-84 h-full flex-shrink-0">
                    {movie.poster_path ? (
                      <Image
                        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                        alt={movie.title}
                        fill
                        className="object-cover rounded-md"
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full bg-gray-700 rounded-md">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-4 text-center md:text-left justify-center h-full ml-15">
                    <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                      {movie.title}
                    </h2>
                    <p className="text-lg text-gray-300 font-semibold">
                      Release Date:{" "}
                      <span className="text-[#8abff7] font-semibold">
                        {formatDate(movie.release_date)}
                      </span>
                    </p>
                    <p className="text-sm text-gray-300 line-clamp-5">
                      {movie.overview}
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold text-yellow-400">
                      <span role="img" aria-label="star">
                        ⭐
                      </span>
                      {movie.vote_average.toFixed(1)}
                    </div>
                    <Link href={`/movies/${movie.id}`}>
                      <Button className="w-30 bg-blue-500 hover:bg-blue-700 text-white font-semibold  rounded-full cursor-pointer ">
                        About Movie
                      </Button>
                    </Link>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-5rem] bg-white text-black h-12 w-12" />
          <CarouselNext className="absolute right-[-5rem] bg-white text-black h-12 w-12" />
        </Carousel>
      </div>
    </div>
  );
};

export default DashboardCarousel;
