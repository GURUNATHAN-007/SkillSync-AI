import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaBell, FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/jobs?search=${search}`);
  };

  return (
    <header className="pro-navbar">
      <form className="pro-search" onSubmit={handleSearch}>
        <FaSearch />
        <input
          placeholder="Search jobs, companies, skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      <div className="pro-nav-right">
        <div className="pro-bell" onClick={() => setOpen(!open)}>
          <FaBell />
          <span>4</span>

          {open && (
            <div className="pro-notifications">
              <h4>Notifications</h4>
              <p>New job match found</p>
              <p>Resume score improved</p>
              <p>Interview scheduled tomorrow</p>
              <p>Complete your AWS roadmap</p>
            </div>
          )}
        </div>

        <button className="pro-theme" onClick={toggleTheme}>
          {theme === "dark" ? <FaMoon /> : <FaSun />}
        </button>

        <div className="pro-user">
          <div>GU</div>
          <section>
            <h4>Guru</h4>
            <p>Full Stack Developer</p>
          </section>
        </div>
      </div>
    </header>
  );
}
