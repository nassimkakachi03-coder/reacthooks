import { useState } from "react";

function MovieForm({ onAddMovie }) {
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    posterURL: "",
    note: "",
    trailerURL: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Nettoyer les erreurs du champ modifié
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.titre.trim()) {
      newErrors.titre = "Le titre est requis";
    }
    if (!formData.description.trim()) {
      newErrors.description = "La description est requise";
    }
    if (!formData.posterURL.trim()) {
      newErrors.posterURL = "L'URL du poster est requise";
    }
    if (!formData.trailerURL.trim()) {
      newErrors.trailerURL = "L'URL de la bande-annonce est requise";
    }
    if (!formData.note || formData.note < 0 || formData.note > 10) {
      newErrors.note = "La note doit être entre 0 et 10";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onAddMovie({
      id: Date.now(),
      titre: formData.titre,
      description: formData.description,
      posterURL: formData.posterURL,
      note: parseFloat(formData.note),
      trailerURL: formData.trailerURL,
    });

    // Réinitialiser le formulaire
    setFormData({
      titre: "",
      description: "",
      posterURL: "",
      note: "",
      trailerURL: "",
    });
    setErrors({});
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h3>Ajouter un nouveau film</h3>

      <div className="form-group">
        <label htmlFor="titre">Titre:</label>
        <input
          id="titre"
          type="text"
          name="titre"
          value={formData.titre}
          onChange={handleChange}
          placeholder="Entrez le titre du film"
          className="form-input"
        />
        {errors.titre && <span className="error-message">{errors.titre}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Entrez la description du film"
          className="form-input form-textarea"
          rows="3"
        />
        {errors.description && (
          <span className="error-message">{errors.description}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="posterURL">URL du Poster:</label>
        <input
          id="posterURL"
          type="text"
          name="posterURL"
          value={formData.posterURL}
          onChange={handleChange}
          placeholder="https://example.com/poster.jpg"
          className="form-input"
        />
        {errors.posterURL && (
          <span className="error-message">{errors.posterURL}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="trailerURL">URL de la Bande-annonce:</label>
        <input
          id="trailerURL"
          type="text"
          name="trailerURL"
          value={formData.trailerURL}
          onChange={handleChange}
          placeholder="https://www.youtube.com/embed/..."
          className="form-input"
        />
        {errors.trailerURL && (
          <span className="error-message">{errors.trailerURL}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="note">Note (0-10):</label>
        <input
          id="note"
          type="number"
          name="note"
          min="0"
          max="10"
          step="0.1"
          value={formData.note}
          onChange={handleChange}
          placeholder="Entrez la note"
          className="form-input"
        />
        {errors.note && <span className="error-message">{errors.note}</span>}
      </div>

      <button type="submit" className="submit-btn">
        Ajouter le film
      </button>
    </form>
  );
}

export default MovieForm;
