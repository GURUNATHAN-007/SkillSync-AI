import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBriefcase,
  FaFileAlt,
  FaRobot,
  FaCode,
  FaRoad,
  FaMicrophone,
  FaCertificate,
  FaBell,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menu = [
    ["Dashboard", "/dashboard", <FaHome />],
    ["Jobs", "/jobs", <FaBriefcase />],
    ["Resume Builder", "/resume-builder", <FaFileAlt />],
    ["ATS Resume", "/ats-resume", <FaFileAlt />],
    ["AI Assistant", "/ai-assistant", <FaRobot />],
    ["Coding", "/coding", <FaCode />],
    ["Roadmap", "/roadmap", <FaRoad />],
    ["Mock Interview", "/mock-interview", <FaMicrophone />],
    ["Certificates", "/certificates", <FaCertificate />],
    ["Notifications", "/notifications", <FaBell />],
    ["Profile", "/profile", <FaUser />],
    ["Settings", "/settings", <FaCog />],
  ];

  return (
    <aside className="pro-sidebar">
      <div className="pro-logo">
        <div className="pro-logo-icon">AI</div>
        <h1>SkillSync AI</h1>
      </div>

      <nav className="pro-menu">
        {menu.map(([name, path, icon]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              isActive ? "pro-link pro-active" : "pro-link"
            }
          >
            <span>{icon}</span>
            <p>{name}</p>
          </NavLink>
        ))}
      </nav>

      <button onClick={logout} className="pro-logout">
        <FaSignOutAlt />
        Logout
      </button>
    </aside>
  );
}
