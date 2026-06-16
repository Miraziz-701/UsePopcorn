import React, { createContext, useEffect, useState } from "react";
import Header from "./components/Header";
import MoviesList from "./components/MoviesList";
import SavedMovies from "./components/SavedMovies";
import Detail from "./components/Detail";
import styles from "./App.module.css";

export const movieContext = createContext()

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(false);
  const [film, setFilm] = useState(null);
  const [savedMovies, setSavedMovies] = useState([]);

  useEffect(() => {
    try {
      setLoading(true);
      fetch(`https://www.omdbapi.com/?apikey=12cba454&s=${query}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.Error) {
            setError("Film topilmadi");
          } else {
            setError(false);
          }
          setMovies(data?.Search);
          setLoading(false);
        });
    } catch (err) {
      console.log(err);
      setError("Something went wrong");
    }
  }, [query]);

  return (
    <movieContext.Provider value={{movies, loading, query, setQuery, setFilm, film, setSavedMovies, savedMovies}}>
      <div className={styles.container}>
        <Header />

        <main>
          <div className={styles.box}>
            {!error ? (
              <MoviesList />
            ) : (
              <div>{error}</div>
            )}
            {film ? (
              <Detail />
            ) : (
              <SavedMovies />
            )}
          </div>
        </main>
      </div>
    </movieContext.Provider>
  );
}

export default App;
