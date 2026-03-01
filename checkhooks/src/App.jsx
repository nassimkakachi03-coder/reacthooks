import { useState, useMemo } from "react";
import MovieForm from "./components/MovieForm";
import MovieFilter from "./components/MovieFilter";
import MovieList from "./components/MovieList";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      titre: "Inception",
      description: "Un film de science-fiction sur les rêves et la réalité",
      posterURL: "https://via.placeholder.com/200x300?text=Inception",
      note: 8.8,
    },
    {
      id: 2,
      titre: "The Dark Knight",
      description: "Batman affonte le Joker dans ce thriller sombre",
      posterURL: "https://via.placeholder.com/200x300?text=Dark+Knight",
      note: 9.0,
    },
    {
      id: 3,
      titre: "Interstellar",
      description: "Une mission spatiale pour sauver l'humanité",
      posterURL: "https://via.placeholder.com/200x300?text=Interstellar",
      note: 8.6,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  // Filtrer les films en fonction des critères
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesTitle = movie.titre
        .toLowerCase()
        .includes(titleFilter.toLowerCase());

      const minRating = ratingFilter ? parseFloat(ratingFilter) : 0;
      const matchesRating = movie.note >= minRating;

      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, ratingFilter]);

  const handleAddMovie = (newMovie) => {
    setMovies((prevMovies) => [...prevMovies, newMovie]);
  };

  const handleDeleteMovie = (id) => {
    setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎬 Cinéma Préféré</h1>
        <p>Gérez vos films et séries TV préférés</p>
      </header>

      <main className="app-main">
        <div className="add-movie-section">
          <MovieForm onAddMovie={handleAddMovie} />
        </div>

        <div className="filter-movies-section">
          <MovieFilter
            titleValue={titleFilter}
            ratingValue={ratingFilter}
            onTitleChange={setTitleFilter}
            onRatingChange={setRatingFilter}
          />
        </div>

        <div className="movies-section">
          <h2>
            Résultats ({filteredMovies.length} film
            {filteredMovies.length !== 1 ? "s" : ""})
          </h2>
          <MovieList movies={filteredMovies} onDelete={handleDeleteMovie} />
        </div>
      </main>
    </div>
  );
}

export default App;
