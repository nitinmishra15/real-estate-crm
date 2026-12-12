
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, UserCircle, ChevronDown, LogOut } from "lucide-react";

function Navbar() {
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const pageTitle =
    location.pathname === "/leads"
      ? "Leads"
      : "Dashboard";

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <header className="navbar">

      <div>
        <h2>{pageTitle}</h2>
        <p>Welcome back, Admin!</p>
      </div>

      <div className="navbar-profile">

        <button
          className="notification-button"
          title="Notifications"
          onClick={() => alert("No new notifications")}
        >
          <Bell size={21} />
        </button>

        <div
          className="admin-profile"
          onClick={() => setShowProfile(!showProfile)}
          style={{ cursor: "pointer" }}
        >
          <UserCircle size={30} />

          <div>
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={16} />
        </div>

        {showProfile && (
          <div className="profile-dropdown">

            <div className="profile-info">
              <strong>Admin</strong>
              <span>Administrator</span>
            </div>

            <button onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>

          </div>
        )}

      </div>

    </header>
  );
}

export default Navbar;
