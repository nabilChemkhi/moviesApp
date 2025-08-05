// src/components/Filter.jsx
import React from "react";

export default function Filter({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) {
  return (
    <div style={styles.filterContainer}>
      <input
        type="text"
        placeholder="Search by title"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        style={styles.input}
      />
      <select
        value={ratingFilter}
        onChange={(e) => setRatingFilter(Number(e.target.value))}
        style={styles.select}
      >
        <option value={0}>All Ratings</option>
        <option value={1}>1 star & up</option>
        <option value={2}>2 stars & up</option>
        <option value={3}>3 stars & up</option>
        <option value={4}>4 stars & up</option>
        <option value={5}>5 stars only</option>
      </select>
    </div>
  );
}

const styles = {
  filterContainer: {
    marginBottom: "1rem",
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
  },
  input: {
    padding: "0.5rem",
    width: "200px",
    fontSize: "1rem",
  },
  select: {
    padding: "0.5rem",
    fontSize: "1rem",
  },
};
