function MovieCard({ movie, onDetails, isFavorite, onFavorite }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/200x300?text=No+Poster"
        }
        alt={movie.Title}
      />

      <h3>{movie.Title}</h3>
      <p>Year: {movie.Year}</p>

      <button onClick={onDetails}>
        View Details
      </button>

      <button onClick={onFavorite}>
        {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
      </button>
    </div>
  );
}

export default MovieCard;
