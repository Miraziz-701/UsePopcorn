import React, { useContext } from "react";
import styles from "./Header.module.css";
import { movieContext } from "../App";

function Header() {
  const {loading, movies, query, setQuery} = useContext(movieContext);

  return (
    <div className={styles.header}>
      <h1>🎬 UsePopcorn</h1>

      <input
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        type="text"
        placeholder="Search movies..."
      />

      <div className={styles.results}>
        {loading ? "Loading..." : `Results: ${movies?.length || 0}`}
      </div>
    </div>
  );
}

export default Header;
