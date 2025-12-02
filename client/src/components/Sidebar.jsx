import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Sidebar() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const linkClass = ({ isActive }) =>
    `list-group-item list-group-item-action border-0 py-2 ps-4 ${
      isActive
        ? "active fw-semibold bg-primary text-white"
        : isDark
        ? "bg-white text-dark"   // KEEP NORMAL WHITE LINKS IN DARK MODE
        : "text-dark"
    }`;

  // Section Header
  const sectionHeaderClass = `fw-semibold px-3 py-2 rounded-top ${
    isDark ? "bg-secondary text-light" : "bg-light text-dark"
  }`;

  return (
    <div
      className={`d-flex flex-column border-end ${
        isDark ? "bg-dark text-light" : "bg-white text-dark"
      }`}
      style={{
        width : "240px",
        height : "calc(100vh - 56px)",
        position: "fixed",
        top : "56px",
        left : 0,
        overflowY: "auto",
      }}
    >
      <h5 className="fw-bold px-4 pt-3 mb-3">Collections</h5>

      <div className="px-3">

        {/* USER APIs */}
        <div className="list-group mb-3 shadow-sm rounded">
          <div className={sectionHeaderClass}>
            <i className="bi bi-people-fill me-2"></i> User APIs
          </div>

          <NavLink to="/collections/user/list" className={linkClass}>
            List Users
          </NavLink>
          <NavLink to="/collections/user/create" className={linkClass}>
            Create User
          </NavLink>
        </div>

        {/* ORDER APIs */}
        <div className="list-group mb-3 shadow-sm rounded">
          <div className={sectionHeaderClass}>
            <i className="bi bi-bag-check-fill me-2"></i> Order APIs
          </div>

          <NavLink to="/collections/order/list" className={linkClass}>
            List Orders
          </NavLink>
        </div>

        {/* AUTH APIs */}
        <div className="list-group mb-3 shadow-sm rounded">
          <div className={sectionHeaderClass}>
            <i className="bi bi-shield-lock-fill me-2"></i> Auth APIs
          </div>

          <NavLink to="/collections/auth/login" className={linkClass}>
            Login
          </NavLink>
          <NavLink to="/collections/auth/register" className={linkClass}>
            Register
          </NavLink>
        </div>

        {/* HISTORY */}
        <div className="list-group shadow-sm rounded">
          <div className={sectionHeaderClass}>
            <i className="bi bi-clock-history me-2"></i> History
          </div>

          <NavLink to="/history" className={linkClass}>
            All History
          </NavLink>
          <NavLink to="/history/recent" className={linkClass}>
            Last 10 requests
          </NavLink>
        </div>

      </div>
    </div>
  );
}
