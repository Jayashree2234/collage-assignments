function MovieDetails({ movie, onClose }) {
  return (
    <div className="movie-details">
      <button onClick={onClose}>❌ Close</button>

      <h2>{movie.Title}</h2>

      <img
        src={movie.Poster !== "N/A" ? movie.Poster : ""}
        alt={movie.Title}
        width="180"
      />

      <p><b>Year:</b> {movie.Year}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Director:</b> {movie.Director}</p>
      <p><b>Actors:</b> {movie.Actors}</p>
      <p><b>IMDb Rating:</b> {movie.imdbRating}</p>
      <p><b>Plot:</b> {movie.Plot}</p>
    </div>
  );
}

export default MovieDetails;
