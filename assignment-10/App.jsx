import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./component/Navbar.jsx";
import MovieCard from "./component/movieCard.jsx";
import MovieDetails from "./component/MovieDetails.jsx";

import "./App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

  // Search Movies
  const searchMovies = async (e, pageNumber = 1) => {
    if (e) e.preventDefault();

    if (!API_KEY) {
      setError("API Key missing! Please check Environment Variables.");
      return;
    }

    if (!search.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");
    setSelectedMovie(null);
    setShowFavorites(false);

    try {
      const response = await axios.get(
        "https://www.omdbapi.com/",
        {
          params: {
            apikey: API_KEY,
            s: search.trim(),
            page: pageNumber,
            type: "movie"
          }
        }
      );

      if (response.data.Response === "True") {
        setMovies(response.data.Search);
        setTotalResults(Number(response.data.totalResults));
        setPage(pageNumber);
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(response.data.Error);
      }

    } catch (err) {
      console.error("Movie Search Error:", err);

      setError(
        err.response?.data?.Error ||
        err.message ||
        "Unable to connect to OMDb API"
      );

      setMovies([]);
      setTotalResults(0);

    } finally {
      setLoading(false);
    }
  };

  // Get Movie Details
  const getMovieDetails = async (id) => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        "https://www.omdbapi.com/",
        {
          params: {
            apikey: API_KEY,
            i: id,
            plot: "full"
          }
        }
      );

      if (response.data.Response === "True") {
        setSelectedMovie(response.data);
      } else {
        setError(response.data.Error);
      }

    } catch (err) {
      console.error("Movie Details Error:", err);

      setError(
        err.response?.data?.Error ||
        err.message ||
        "Unable to load movie details."
      );

    } finally {
      setLoading(false);
    }
  };

  // Add or Remove Favorites
  const toggleFavorite = (movie) => {
    const exists = favorites.some(
      (item) => item.imdbID === movie.imdbID
    );

    const updatedFavorites = exists
      ? favorites.filter(
          (item) => item.imdbID !== movie.imdbID
        )
      : [...favorites, movie];

    setFavorites(updatedFavorites);
  };

  // Save Favorites
  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  // Display Movies
  const displayedMovies = showFavorites
    ? favorites
    : movies;

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="app">

      {/* Navbar */}
      <Navbar
        favoritesCount={favorites.length}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />

      <main className="container">

        {/* Heading */}
        <section className="hero">
          <h1>Discover Your Favorite Movies 🎬</h1>
          <p>Search movies and explore their details</p>
        </section>

        {/* Search */}
        <form
          className="search-form"
          onSubmit={(e) => searchMovies(e, 1)}
        >
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            Search
          </button>
        </form>

        {/* Filter Buttons */}
        <div className="filter-buttons">

          <button
            type="button"
            onClick={() => {
              setShowFavorites(false);
              setError("");
            }}
          >
            All Movies
          </button>

          <button
            type="button"
            onClick={() => {
              setShowFavorites(true);
              setError("");
              setSelectedMovie(null);
            }}
          >
            ❤️ Favorites
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <h2 className="message">
            Loading Movies...
          </h2>
        )}

        {/* Error */}
        {!loading && error && (
          <h3 className="error">{error}</h3>
        )}

        {/* Movie Cards */}
        {!loading && !error && (
          <>
            <section className="movie-grid">

              {displayedMovies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onDetails={() =>
                    getMovieDetails(movie.imdbID)
                  }
                  isFavorite={favorites.some(
                    (item) =>
                      item.imdbID === movie.imdbID
                  )}
                  onFavorite={() =>
                    toggleFavorite(movie)
                  }
                />
              ))}

            </section>

            {displayedMovies.length === 0 && (
              <h3 className="message">
                {showFavorites
                  ? "No Favorite Movies Yet"
                  : "Search for a movie to get started"}
              </h3>
            )}
          </>
        )}

        {/* Pagination */}
        {!showFavorites && movies.length > 0 && (
          <div className="pagination">

            <button
              type="button"
              disabled={page === 1 || loading}
              onClick={() =>
                searchMovies(null, page - 1)
              }
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() =>
                searchMovies(null, page + 1)
              }
            >
              Next
            </button>

          </div>
        )}

      </main>

      {/* Movie Details */}
      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

    </div>
  );
}

export default App;
