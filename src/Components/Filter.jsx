import { useState } from "react";

function Filter({ dispatch }) {
  // état local pour les filtres
  const [localFilters, setLocalFilters] = useState({
    genre: "",
    language: "",
    rating: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const applyFilters = () => {
    dispatch({
      type: "SET_FILTERS",
      payload: localFilters
    });
  };

  return (
    <div>
      <select name="genre" value={localFilters.genre} onChange={handleChange}>
        <option value="">All</option>
        <option value="Drama">Drama</option>
        <option value="Comedy">Comedy</option>
        <option value="Thriller">Thriller</option>
        <option value="Science-Fiction">Sci-Fi</option>
        <option value="Action">Action</option>
        <option value="Crime">Crime</option>
      </select>

      <select name="language" value={localFilters.language} onChange={handleChange}>
        <option value="">All</option>
        <option value="English">English</option>
        <option value="Spanish">Spanish</option>
        <option value="French">French</option>
        <option value="German">German</option>
      </select>

      <input
        type="number"
        name="rating"
        min="0"
        max="10"
        value={localFilters.rating}
        onChange={handleChange}
        placeholder="Minimum Rating"
      />

      <button onClick={applyFilters}>Apply Filters</button>
    </div>
  );
}

export default Filter;
