import { Link } from "react-router";

function MovieCard({ movie, onDelete }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card" style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column" }}>
      <img src={movie.posterURL} alt={movie.titre} className="movie-poster" />
      <div className="movie-content">
        <h3 className="movie-title">{movie.titre}</h3>
        <p className="movie-description">{movie.description}</p>
        <div className="movie-footer">
          <span className="movie-rating">⭐ {movie.note}/10</span>
          <button
            className="delete-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete(movie.id);
            }}
            title="Supprimer ce film"
          >
            ✕
          </button>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
