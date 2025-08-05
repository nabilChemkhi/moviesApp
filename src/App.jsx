// src/App.jsx
import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

const initialMovies = [
  {
    title: "Inception",
    description: "A mind-bending thriller by Christopher Nolan.",
    posterURL: "https://m.media-amazon.com/images/I/51s1q-KXyML._AC_SY679_.jpg",
    rating: 5,
  },
  {
    title: "Stranger Things",
    description: "Mystery thriller TV show from Netflix.",
    posterURL: "https://upload.wikimedia.org/wikipedia/en/3/38/Stranger_Things_season_4.jpg",
    rating: 4,
  },
];

export default function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // New movie form state
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newPoster, setNewPoster] = useState("");
  const [newRating, setNewRating] = useState(1);

  // Filter movies based on title and rating
  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      m.rating >= ratingFilter
  );

  // Handle add new movie submit
  const handleAddMovie = (e) => {
    e.preventDefault();

    if (!newTitle || !newDesc || !newPoster) {
      alert("Please fill all fields.");
      return;
    }

    const newMovie = {
      title: newTitle,
      description: newDesc,
      posterURL: newPoster,
      rating: newRating,
    };

    setMovies([...movies, newMovie]);

    // Reset form
    setNewTitle("");
    setNewDesc("");
    setNewPoster("");
    setNewRating(1);
  };

  return (
    <div style={styles.container}>
      <h1>?? Movie App with React Hooks</h1>

      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
      />

      <MovieList movies={filteredMovies} />

      <h2>Add a New Movie</h2>
      <form onSubmit={handleAddMovie} style={styles.form}>
        <input
          type="text"
          placeholder="Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Description"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Poster URL"
          value={newPoster}
          onChange={(e) => setNewPoster(e.target.value)}
          style={styles.input}
        />
        <select
          value={newRating}
          onChange={(e) => setNewRating(Number(e.target.value))}
          style={styles.select}
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <option key={num} value={num}>
              {num} Star{num > 1 ? "s" : ""}
            </option>
          ))}
        </select>
        <button type="submit" style={styles.button}>
          Add Movie
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "2rem",
    maxWidth: "900px",
    margin: "auto",
    backgroundColor: "#f7f7f7",
    borderRadius: "10px",
  },
  form: {
    marginTop: "2rem",
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    justifyContent: "center",
  },
  input: {
    padding: "0.5rem",
    fontSize: "1rem",
    width: "200px",
  },
  select: {
    padding: "0.5rem",
    fontSize: "1rem",
  },
  button: {
    padding: "0.5rem 1.5rem",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
};
