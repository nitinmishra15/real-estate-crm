
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  UserCircle,
  ChevronDown,
  LogOut,
  UserRound
} from "lucide-react";

function Navbar() {
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const pageTitle = location.pathname.includes("/leads")
    ? "Leads"
    : "Dashboard";

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <header className="navbar">

      <h2>{pageTitle}</h2>

      <div className="navbar-profile">

        {/* Admin Profile Button */}
        <button
          type="button"
          className="admin-profile"
          onClick={() => setShowProfile(!showProfile)}
        >
          <UserCircle size={32} />

          <div>
            <strong>Krish Kapoor</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={18} />
        </button>

        {/* Admin Profile Dropdown */}
        {showProfile && (
          <div className="profile-dropdown">

            <div className="profile-info">
              <h3>Krish Kapoor</h3>
              <p>Administrator</p>
            </div>

            <div className="profile-details">

              <h4>
                <UserRound size={17} />
                Profile Information
              </h4>

              <div className="profile-detail-item">
                <span>Name</span>
                <strong>Krish Kapoor</strong>
              </div>

              <div className="profile-detail-item">
                <span>Role</span>
                <strong>Administrator</strong>
              </div>

              <div className="profile-detail-item">
                <span>Email</span>
                <strong>krish123@gmail.com</strong>
              </div>

              <div className="profile-detail-item">
                <span>Account Type</span>
                <strong>Admin</strong>
              </div>

            </div>

            {/* Logout Button */}
            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>
        )}

      </div>

    </header>
  );
}

export default Navbar;
