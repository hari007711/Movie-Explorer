// import React, { Suspense, lazy } from "react";
// import { getPopularMovies, getGenres } from "@/lib/tmdb";
// import { Genre, Movie } from "@/types/tmdb";
// import Image from "next/image";
// import { MoveRight } from "lucide-react";
// import Link from "next/link";
// // import MoviesCard from "./MoviesCard";
// import dynamic from "next/dynamic";

// interface TrendingProps {
//   movies: Movie[];
//   genresList: Genre[];
// }

// const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// const Popular = ({ movies, genresList }: TrendingProps) => {
//   const MoviesCard = dynamic(() => import("./MoviesCard"));

//   const genreMap = genresList.reduce(
//     (map: { [key: number]: string }, genre: Genre) => {
//       map[genre.id] = genre.name;
//       return map;
//     },
//     {}
//   );

//   return (
//     <div className="py-8 bg-[#2b1b14] text-white p-10">
//       <div className="flex items-center justify-between ">
//         <h1 className="text-3xl font-bold mb-6">Popular Movies</h1>
//         <Link href={"/dashboard?type=popular"}>
//           {movies.length < 7 && (
//             <p className="text-white cursor-pointer mb-6 flex items-center hover:text-blue-400">
//               See More
//               <span className="ml-2">
//                 <MoveRight strokeWidth={2.25} />
//               </span>
//             </p>
//           )}
//         </Link>
//       </div>
//       {/* <MoviesCard movies={movies} genresList={genresList} /> */}
//       <Suspense fallback={<div>Loading Movies...</div>}>
//         <MoviesCard movies={movies} genresList={genresList} />
//       </Suspense>

//     </div>
//   );
// };

// export default Popular;

import React, { Suspense } from "react";
import { getPopularMovies, getGenres } from "@/lib/tmdb";
import { Genre, Movie } from "@/types/tmdb";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

interface TrendingProps {
  movies: Movie[];
  genresList: Genre[];
}

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MoviesCard = dynamic(() => import("./MoviesCard"), {
  loading: () => <div>Loading Movies...</div>,
  ssr: false,
});

const Popular = ({ movies, genresList }: TrendingProps) => {
  const genreMap = genresList.reduce(
    (map: { [key: number]: string }, genre: Genre) => {
      map[genre.id] = genre.name;
      return map;
    },
    {}
  );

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

      <MoviesCard movies={movies} genresList={genresList} />
    </div>
  );
};

export default Popular;
