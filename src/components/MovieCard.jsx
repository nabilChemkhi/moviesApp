// src/components/MovieCard.jsx
import React from "react";

export default function MovieCard({ title, description, posterURL, rating }) {
  return (
    <div style={styles.card}>
      <img src={posterURL} alt={title} style={styles.poster} />
      <h3>{title}</h3>
      <p>{description}</p>
      <p>? {rating}/5</p>
    </div>
  );
}

const styles = {
  card: {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "1rem",
    margin: "0.5rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  poster: {
    width: "100%",
    height: "auto",
    borderRadius: "8px",
  },
};
