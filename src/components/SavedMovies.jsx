import React, { useContext } from "react";
import styles from "./SavedMovies.module.css";
import { movieContext } from "../App";

function SavedMovies() {
  const { savedMovies } = useContext(movieContext);
  let sumR = 0;
  let sumV = 0;
  savedMovies.forEach((movie) => {
    if (!movie.imdbRating != "N/A" || !movie.Runtime != "N/A") {
      sumR += Number(movie.imdbRating)
      sumV += parseInt(movie.Runtime);
    }
  });
  return (
    <div className={styles.saved}>
      <div className={styles.saved__top}>
        <h2>Movies you watched</h2>
        <p>
          <span>{savedMovies.length} movies</span>
          <span>
            {savedMovies.length == 0 ? 0 : sumR / savedMovies.length} ⭐
          </span>
          <span>{sumR} ⭐⭐</span>
          <span>{sumV} min</span>
        </p>
      </div>

      <ul className={styles.list}>
        {savedMovies.length > 0 ? (
          savedMovies.map((el) => (
            <li className={styles.item} key={el.imdbID}>
              <span className={styles.title}>{el.Title}</span>
              <span className={styles.rating}>{el.imdbRating} ⭐</span>
              <span className={styles.rating}>
                My rate: {el.myRate}
              </span>
            </li>
          ))
        ) : (
          <p className={styles.empty}>Sizda ko‘rilgan kino mavjud emas.</p>
        )}
      </ul>
    </div>
  );
}

export default SavedMovies;
