import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import SemanticSearch from "./pages/SemanticSearch";
import OCRResult from "./pages/OCRResult";
import Login from "./pages/Login";
import Register from "./pages/Register";

import PrivateRoute from "./components/PrivateRoute";

import "./App.css";

function App() {
  return (
    <Routes>

      {/* Redirect Home to Login */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Authentication */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* Semantic Search */}
      <Route
        path="/search"
        element={
          <PrivateRoute>
            <SemanticSearch />
          </PrivateRoute>
        }
      />

      {/* OCR */}
      <Route
        path="/ocr"
        element={
          <PrivateRoute>
            <OCRResult />
          </PrivateRoute>
        }
      />

    </Routes>
  );
}

export default App;