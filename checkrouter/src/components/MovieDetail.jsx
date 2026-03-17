import { useParams, Link } from "react-router";

function MovieDetail({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return (
    <div className="movie-detail" style={{textAlign: "center", padding: "2rem"}}>
      <h2>Film non trouvé</h2>
      <Link to="/" className="back-link">Retour à l'accueil</Link>
    </div>
  );

  return (
    <div className="movie-detail-container" style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem", padding: "2rem", backgroundColor: "#1e1e1e", borderRadius: "8px", margin: "2rem auto", maxWidth: "800px"}}>
      <h1 style={{color: "#fff", marginBottom: "0"}}>{movie.titre}</h1>
      <p style={{maxWidth: "600px", textAlign: "center", fontSize: "1.1rem", color: "#ccc", margin: "0"}}>{movie.description}</p>
      
      <div className="trailer" style={{borderRadius: "8px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.5)", width: "100%", maxWidth: "560px", marginTop: "1rem"}}>
        <iframe
          width="100%"
          height="315"
          src={movie.trailerURL}
          title={"Bande-annonce for " + movie.titre}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      
      <Link to="/" className="back-link" style={{marginTop: "2rem", padding: "0.8rem 1.5rem", backgroundColor: "#007bff", color: "white", textDecoration: "none", borderRadius: "4px", fontWeight: "bold", transition: "background-color 0.2s"}}>
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default MovieDetail;
