import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SemanticSearch from "./SemanticSearch";

import "../styles/Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <Navbar />

      <main className="dashboard-content">

        <SemanticSearch />

      </main>

      <Footer />

    </div>
  );
}

export default Dashboard;