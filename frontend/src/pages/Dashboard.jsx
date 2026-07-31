import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import WelcomeSection from "../components/dashboard/WelcomeSection";
import OverviewCards from "../components/dashboard/OverviewCards";
import ProjectStatistics from "../components/dashboard/ProjectStatistics";
import QuickAccess from "../components/dashboard/QuickAccess";
import SemanticSearch from "./SemanticSearch";

import FullScreenLoader from "../components/common/FullScreenLoader";

import "../styles/Dashboard.css";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <FullScreenLoader />;
  }

  return (
    <div className="dashboard">
      <Navbar />

      <main className="dashboard-content">
        <WelcomeSection />

        <OverviewCards />

        <ProjectStatistics />

        <QuickAccess />

        <SemanticSearch />
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;