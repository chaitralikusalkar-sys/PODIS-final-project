import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar/Sidebar";
import Footer from "../components/Footer";

import WelcomeSection from "../components/dashboard/WelcomeSection";
import OverviewCards from "../components/dashboard/OverviewCards";
import ProjectStatistics from "../components/dashboard/ProjectStatistics";
import QuickAccess from "../components/dashboard/QuickAccess";

import FullScreenLoader from "../components/common/FullScreenLoader";

import "../styles/Dashboard.css";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <FullScreenLoader />;
  }

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="dashboard-content">

        <WelcomeSection />

        <OverviewCards />

        <ProjectStatistics />

        <QuickAccess />

        <Footer />

      </main>

    </div>
  );
}

export default Dashboard;