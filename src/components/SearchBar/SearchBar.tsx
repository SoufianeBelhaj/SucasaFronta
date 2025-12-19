import "./searchBar.css";

interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
}

function SearchBar({ query, onQueryChange }: SearchBarProps) {

  const handleQueryChange = (e: any) => {
    onQueryChange(e.target.value);
  }

  return (
    <input
      type="text"
      placeholder="Votre destination"
      value={query}
      onChange={handleQueryChange}
      className="search-input"
    />
  );
}

export default SearchBar;
