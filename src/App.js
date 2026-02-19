import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieRow from "./components/MovieRow";
import { fetchMovies } from "./omdb";
import "./styles.css";

function App() {
  const [featuredMovie, setFeaturedMovie] = useState(null);

  useEffect(() => {
    const getFeaturedMovie = async () => {
      const movies = await fetchMovies("Avengers");
      setFeaturedMovie(movies[Math.floor(Math.random() * movies.length)]);
    };
    getFeaturedMovie();
  }, []);

  return (
    <div>
      <Navbar />
      {featuredMovie && <Hero movie={featuredMovie} />}
      <MovieRow title="Action Movies" searchTerm="Avengers" />
      <MovieRow title="Comedy Movies" searchTerm="Home Alone" />
      <MovieRow title="Drama Movies" searchTerm="Forrest Gump" />
    </div>
  );
}

export default App;
