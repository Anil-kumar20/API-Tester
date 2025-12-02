import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useEnv } from "../context/EnvContext";

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const { envs, activeEnv, setActive } = useEnv();

  return (
    <nav className={`navbar navbar-expand ${theme === "dark" ? "bg-dark navbar-dark" : "bg-light navbar-light"} px-3 shadow-sm`}>
      <div className="container-fluid">

        {/* Branding */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img
            src={theme === "dark" ? "/logo-dark.png" : "/logo-light.png"}
            alt="API Tester Logo"
            style={{
              width : 36,
              height : 36,
              objectFit: "contain",
              borderRadius: "50%",
              transition: "0.3s ease",
            }}
          />

          <span className="fw-bold">API Tester</span>
        </Link>

        {/* Environment dropdown */}
        <li className="nav-item me-3">
          <select
            className="form-select"
            value={activeEnv || ""}
            onChange={(e) => setActive(e.target.value)}
          >
            <option value="">No Environment</option>
            {envs.map(env => (
              <option key={env.name} value={env.name}>
                {env.name}
              </option>
            ))}
          </select>
        </li>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item me-3">
              <Link className="nav-link" to="/collections">Collections</Link>
            </li>

            <li className="nav-item me-3">
              <Link className="nav-link" to="/history">History</Link>
            </li>

            {/* Theme Switch */}
            <li className="nav-item d-flex align-items-center">
              <div className="form-check form-switch m-0">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="themeSwitch"
                  onChange={toggle}
                  checked={theme === 'dark'}
                />
                <label className="form-check-label ms-2" htmlFor="themeSwitch">
                  {theme === 'dark' ? 'Dark' : 'Light'}
                </label>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
