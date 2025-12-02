import React from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../context/ThemeContext";

export default function TopNavbar() {
  const { theme } = useTheme();  // detect dark or light mode

  const LOGO_LIGHT = "/logo-light.png";
  const LOGO_DARK = "/logo-dark.png";

  return (
    <nav className="top-nav d-flex justify-content-between align-items-center px-4 py-2">
      
      {/* LEFT : LOGO */}
      <div className="d-flex align-items-center gap-2">
        <img
          src={theme === "dark" ? LOGO_DARK : LOGO_LIGHT}
          alt="Logo"
          className="nav-logo"
          style={{ height : "34px" }}
        />

        <Link to="/" className="nav-title">
          API Tester
        </Link>
      </div>

      {/* RIGHT : MENU */}
      <div className="d-flex align-items-center gap-4 nav-links">
        <Link to="/collections" className="nav-link">
          Collections
        </Link>

        <Link to="/history" className="nav-link">
          History
        </Link>

        <ThemeToggle />
      </div>
    </nav>
  );
}
