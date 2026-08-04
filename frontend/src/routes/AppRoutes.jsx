import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";

import Dashboard from "../pages/Dashboard";
import Chat from "../pages/Chat";

import UploadDocument from "../pages/UploadDocument";
import MyDocuments from "../pages/MyDocuments";
import DocumentPreview from "../pages/DocumentPreview";
import DocumentDetails from "../pages/DocumentDetails";

// Pages from the other branch
import About from "../pages/About";
import Help from "../pages/Help";
import Privacy from "../pages/Privacy";
import Settings from "../pages/Settings";
import Profile from "../pages/Profile";
import History from "../pages/History";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      {/* =========================
          Public Pages
      ========================== */}

      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route path="/about" element={<About />} />
      <Route path="/help" element={<Help />} />
      <Route path="/privacy" element={<Privacy />} />

      {/* =========================
          Protected Pages
      ========================== */}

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

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        }
      />

      {/* =========================
          PODIS Document Routes
      ========================== */}

      <Route
        path="/upload"
        element={
          <ProtectedRoute>
            <UploadDocument />
          </ProtectedRoute>
        }
      />

      <Route
        path="/documents"
        element={
          <ProtectedRoute>
            <MyDocuments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/preview"
        element={
          <ProtectedRoute>
            <DocumentPreview />
          </ProtectedRoute>
        }
      />

      <Route
        path="/details/:id"
        element={
          <ProtectedRoute>
            <DocumentDetails />
          </ProtectedRoute>
        }
      />

      {/* =========================
          404
      ========================== */}

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default AppRoutes;