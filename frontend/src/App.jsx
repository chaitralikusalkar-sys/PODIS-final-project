import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <Navbar />
      <AppRoutes />

      <footer className="footer">
        © 2026 PODIS | Private Offline Document Intelligence System
      </footer>
    </>
  );
}

export default App;