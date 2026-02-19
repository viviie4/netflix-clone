import React from "react";

const Hero = ({ movie }) => {
  if (!movie) return null;

  return (
    <header
      className="hero"
      style={{
        backgroundSize: "cover",
        backgroundImage: `url(${movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"})`,
        backgroundPosition: "center center",
      }}
    >
      <div className="hero-content">
        <h1>{movie.Title}</h1>
        {/* OMDb Search results don't have plot. You can fetch full details if needed */}
      </div>
    </header>
  );
};

export default Hero;
