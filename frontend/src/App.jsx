import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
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
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/search"
        element={
          <PrivateRoute>
            <SemanticSearch />
          </PrivateRoute>
        }
      />

      <Route
        path="/ocr"
        element={
          <PrivateRoute>
            <OCRResult />
          </PrivateRoute>
        }
      />

      {/* AI Page */}
      <Route
        path="/ai"
        element={
          <PrivateRoute>
            <AIPage />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;