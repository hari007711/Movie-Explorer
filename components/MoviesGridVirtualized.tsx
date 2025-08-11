import { FixedSizeGrid } from "react-window";
import { SingleMovieCard } from "./MoviesCard";
import { Movie, Genre } from "@/types/tmdb";
import React from "react";

interface MoviesGridVirtualizedProps {
  movies: Movie[];
  genresList: Genre[];
}

const columnCount = 5;
const itemWidth = 345;
const itemHeight = 550;

const gap = 20;
const adjustedItemWidth = itemWidth + gap;
const adjustedItemHeight = itemHeight + gap;


const Cell = ({ columnIndex, rowIndex, style, data }: any) => {
  const { movies, genresList } = data;
  const index = rowIndex * columnCount + columnIndex;
  const movie = movies?.[index];

  if (!movie) {
    return null;
  }

  return (
    <div style={{ ...style, width: itemWidth, height: itemHeight, marginRight: gap, marginBottom: gap }}>
      <SingleMovieCard movie={movie} genresList={genresList} />
    </div>
  );
};

const MoviesGridVirtualized = ({
  movies,
  genresList,
}: MoviesGridVirtualizedProps) => {
  const rowCount = Math.ceil(movies.length / columnCount);

  return (
    <FixedSizeGrid
      columnCount={columnCount}
      columnWidth={adjustedItemWidth} 
      rowCount={rowCount}
      rowHeight={adjustedItemHeight} 
      height={1000}
      width={1850}
      itemData={{ movies, genresList }}
      className="grid-container"
    >
      {Cell}
    </FixedSizeGrid>
  );
};

export default MoviesGridVirtualized;