
import React from "react";
import { Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back, Admin!</p>
      </div>

      <div className="navbar-profile">
        <Bell size={21} />
        <div className="admin-profile">
          <UserCircle size={30} />
          <div>
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
