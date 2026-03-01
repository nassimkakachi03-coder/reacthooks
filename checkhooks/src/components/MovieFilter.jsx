function MovieFilter({
  onTitleChange,
  onRatingChange,
  titleValue,
  ratingValue,
}) {
  return (
    <div className="filter-container">
      <h3>Filtrer les films</h3>
      <div className="filter-inputs">
        <div className="filter-group">
          <label htmlFor="title-filter">Titre:</label>
          <input
            id="title-filter"
            type="text"
            placeholder="Rechercher par titre..."
            value={titleValue}
            onChange={(e) => onTitleChange(e.target.value)}
            className="filter-input"
          />
        </div>
        <div className="filter-group">
          <label htmlFor="rating-filter">Note minimale:</label>
          <input
            id="rating-filter"
            type="number"
            min="0"
            max="10"
            placeholder="0-10"
            value={ratingValue}
            onChange={(e) => onRatingChange(e.target.value)}
            className="filter-input"
          />
        </div>
      </div>
    </div>
  );
}

export default MovieFilter;
