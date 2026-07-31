import { Routes, Route, Navigate } from "react-router-dom";

import UploadDocument from "../pages/UploadDocument.jsx";
import MyDocuments from "../pages/MyDocuments.jsx";
import DocumentPreview from "../pages/DocumentPreview.jsx";
import DocumentDetails from "../pages/DocumentDetails.jsx";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import Dashboard from "../pages/Dashboard";
import Chat from "../pages/Chat";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      {/* Protected Pages */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <Chat />
          </ProtectedRoute>
        }
      />

      {/* PODIS Document Routes */}
      <Route
        path="/upload"
        element={<UploadDocument />}
      />

      <Route
        path="/documents"
        element={<MyDocuments />}
      />

      <Route
        path="/preview"
        element={<DocumentPreview />}
      />

      <Route
        path="/details/:id"
        element={<DocumentDetails />}
      />

      {/* Fallback */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default AppRoutes;