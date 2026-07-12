import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="jobs-search-wrap">
      <FaSearch className="jobs-search-icon" />

      <input
        type="text"
        placeholder="Search by role, company, skill..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
