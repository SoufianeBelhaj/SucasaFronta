import React, { useState } from "react";
import "../styles/app.css";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Rechercher un lieu..."
      value={query}
      onChange={handleChange}
      className="search-input"
    />
  );
}

export default SearchBar;
