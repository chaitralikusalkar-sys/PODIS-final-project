import { Routes, Route } from "react-router-dom";

import UploadDocument from "../pages/UploadDocument.jsx";
import MyDocuments from "../pages/MyDocuments.jsx";
import DocumentPreview from "../pages/DocumentPreview.jsx";
import DocumentDetails from "../pages/DocumentDetails.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<UploadDocument />} />
      <Route path="/documents" element={<MyDocuments />} />
      <Route path="/preview" element={<DocumentPreview />} />
      <Route path="/details" element={<DocumentDetails />} />
    </Routes>
  );
}

export default AppRoutes;