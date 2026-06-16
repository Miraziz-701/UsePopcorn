import React, { useContext } from "react";
import styles from "./MoviesList.module.css"
import MoviesItem from "./MoviesItem";
import { movieContext } from "../App";

function MoviesList() {
  const { movies, loading, film, setFilm } = useContext(movieContext);
  if (loading) return <div>Loading...</div>

  return (
    <ul className={styles.movie__wrapper}>
      {movies &&
        movies.map((el) => (

          <MoviesItem el={el} key={el.imdbID} />
        ))}
    </ul>
  );
}

export default MoviesList;
