// src/components/MovieList.jsx
import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  return (
    <div style={styles.list}>
      {movies.length === 0 && <p>No movies found.</p>}
      {movies.map((movie, idx) => (
        <MovieCard key={idx} {...movie} />
      ))}
    </div>
  );
}

const styles = {
  list: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
};
