import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ user }) => {
  const location = useLocation();
  const role = user?.role;

  return (
    <div className="sidebar">
      <h2 className="logo">TeamsLite</h2>

      <ul className="menu">
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/" className="menu-link">
            Dashboard
          </Link>
        </li>

        <li className={location.pathname === "/tasks" ? "active" : ""}>
          <Link to="/tasks" className="menu-link">
            Tasks
          </Link>
        </li>

        {role === "admin" && (
          <li className={location.pathname === "/teams" ? "active" : ""}>
            <Link to="/teams" className="menu-link">
              Teams
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
