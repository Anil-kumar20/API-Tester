import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

// CONTEXT PROVIDERS
import { ThemeProvider } from "./context/ThemeContext";
import { EnvProvider } from "./context/EnvContext";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";

// ❗❗ YOU FORGOT THIS IMPORT
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <EnvProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </EnvProvider>
  </ThemeProvider>
);
