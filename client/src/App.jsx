import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import HistoryPage from "./pages/HistoryPage";
import CollectionsPage from "./pages/CollectionsPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import CollectionDetail from "./pages/CollectionDetail";
import Layout from "./components/Layout";

export default function App() {
  return (
    <Layout>
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Collections */}
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/collections/:type/:action" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Collection Detail */}
        <Route
          path="/collections/:id"
          element={
            <ProtectedRoute>
              <CollectionDetail />
            </ProtectedRoute>
          }
        />

        {/* History */}
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/history/recent" element={<HistoryPage />} />
      </Routes>
    </Layout>
  );
}
