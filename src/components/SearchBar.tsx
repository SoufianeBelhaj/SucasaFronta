import { MapPin } from "lucide-react";
import styles from "./styles/searchBar.module.css";

interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
}

function SearchBar({ query, onQueryChange }: SearchBarProps) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}><MapPin  strokeWidth={1.5} /></span>

      <input
        type="text"
        placeholder="Votre destination"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        className={styles.input}
      />
    </div>
  );
}

export default SearchBar;
