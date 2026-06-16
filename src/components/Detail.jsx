import React, { useContext, useEffect, useState } from "react";
import styles from "./Detail.module.css"
import { Rating } from "react-simple-star-rating";
import { movieContext } from "../App";

function Detail() {
  const { film, setFilm, setSavedMovies } = useContext(movieContext);

  const [filmData, setFilmData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    try {
      setLoading(true);
      fetch(`https://www.omdbapi.com/?i=${film}&apikey=12cba454`)
        .then((res) => res.json())
        .then((data) => {
          setFilmData(data);
          setLoading(false);
          console.log(data)
        });
    } catch (err) {
      console.log(err);
    }
  }, [film]);

  function handleWatched() {
    setSavedMovies((data) => [...data, {...filmData, myRate: rating}]);
    setFilm(null);  

  }

  function handleRating(value) {
    setRating(value);
    console.log("Rating:", value);
  }

  // const secondExample = {
  //   size: 50,
  //   count: 10,
  //   color: "black",
  //   activeColor: "red",
  //   value: 7.5,
  //   a11y: true,
  //   isHalf: true,
  //   emptyIcon: <i className="far fa-star" />,
  //   halfIcon: <i className="fa fa-star-half-alt" />,
  //   filledIcon: <i className="fa fa-star" />,
  //   onChange: (newValue) => {
  //     console.log(`Example 2: new value is ${newValue}`);
  //   },
  // };

  return (
    <div className={styles.detail}>
      <button className={styles.backBtn} onClick={() => setFilm(null)}>
        ← Back
      </button>

      {loading ? (
        <p className={styles.loading}>Loading...</p>
      ) : (
        filmData && (
          <div className={styles.card}>
            <img
              className={styles.poster}
              src={filmData.Poster !== "N/A" ? filmData.Poster : ""}
              alt={filmData.Title}
            />

            <h2 className={styles.title}>{filmData.Title}</h2>

            <p className={styles.text}>Plot: {filmData.Plot}</p>

            <div className={styles.actions}>
              <Rating
                initialValue={rating}
                iconsCount={10}
                onClick={handleRating}
                allowHover={false}
              />
            </div>

            <p className={styles.text}>Genre: {filmData.Genre}</p>
            <p className={styles.text}>Released: {filmData.Released}</p>

            {rating > 0 && (
              <button className={styles.btn} onClick={handleWatched}>
                Watched
              </button>
            )}
          </div>
        )
      )}
    </div>
  );
}

export default Detail;
