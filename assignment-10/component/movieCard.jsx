function MovieCard({ movie, onDetails, isFavorite, onFavorite }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster"
        }
        alt={movie.Title}
        className="movie-poster"
      />

      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>Year: {movie.Year}</p>

        <div className="movie-buttons">
          <button onClick={onDetails}>
            View Details
          </button>

          <button onClick={onFavorite}>
            {isFavorite ? "Remove Favorite" : "Add Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
