import React, { useEffect, useState } from "react";
import { fetchMovies } from "../omdb";  // changed from tmdb
import MovieCard from "./MovieCard";

const MovieRow = ({ title, searchTerm }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchMovies(searchTerm);
      setMovies(data);
    };
    getMovies();
  }, [searchTerm]);

  return (
    <div className="movie-row">
      <h2>{title}</h2>
      <div className="movie-row-cards">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieRow;
