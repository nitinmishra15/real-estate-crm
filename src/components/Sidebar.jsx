
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  LogOut,
  Building2
} from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <Building2 size={28} />
        <h2>EstateCRM</h2>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink
          to="/leads"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <Users size={19} />
          Leads
        </NavLink>
      </nav>

      <button
        className="logout-button"
        onClick={handleLogout}
      >
        <LogOut size={19} />
        Logout
      </button>

    </aside>
  );
}

export default Sidebar;
