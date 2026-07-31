
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import SemanticSearch from "./pages/SemanticSearch";
import OCRResult from "./pages/OCRResult";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AIPage from "./pages/AIPage";

import PrivateRoute from "./components/PrivateRoute";

import "./App.css";

function App() {
  return (
    <Routes>

      {/* Default */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Public Pages */}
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

      {/* Documents */}
      <Route
        path="/documents"
        element={
          <PrivateRoute>
            <Documents />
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

      {/* AI */}
      <Route
        path="/ai"
        element={
          <PrivateRoute>
            <AIPage />
          </PrivateRoute>
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <div
            style={{
              minHeight: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            <h1>404</h1>
            <p>Page Not Found</p>
          </div>
        }
      />

    </Routes>
  );
}

export default App;

