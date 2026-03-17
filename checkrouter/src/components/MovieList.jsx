import MovieCard from "./MovieCard";

function MovieList({ movies, onDelete }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <p>Aucun film trouvé.</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default MovieList;
