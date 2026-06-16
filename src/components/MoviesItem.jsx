import React, { useContext } from "react";
import styles from "./MoviesList.module.css";
import { movieContext } from "../App";

function MoviesItem({ el }) {
  const {setFilm} = useContext(movieContext);

  return (
    <li
      onClick={() => setFilm(el.imdbID)}
      className={styles.movie}
      key={el.imdbID}
    >
      <img className={styles.movie__poster} src={el.Poster} alt="" />
      <div className={styles.movie__box}>
        <h3> {el.Title}</h3>
        <p> {el.Year}</p>
      </div>
    </li>
  );
}

export default MoviesItem;
