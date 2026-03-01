function MovieCard({ movie, onDelete }) {
  return (
    <div className="movie-card">
      <img src={movie.posterURL} alt={movie.titre} className="movie-poster" />
      <div className="movie-content">
        <h3 className="movie-title">{movie.titre}</h3>
        <p className="movie-description">{movie.description}</p>
        <div className="movie-footer">
          <span className="movie-rating">⭐ {movie.note}/10</span>
          <button
            className="delete-btn"
            onClick={() => onDelete(movie.id)}
            title="Supprimer ce film"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
