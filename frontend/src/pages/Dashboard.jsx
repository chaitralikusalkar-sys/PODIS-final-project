import { useEffect, useState } from "react";

import WelcomeSection from "../components/dashboard/WelcomeSection";
import OverviewCards from "../components/dashboard/OverviewCards";
import ProjectStatistics from "../components/dashboard/ProjectStatistics";
import QuickAccess from "../components/dashboard/QuickAccess";

import FullScreenLoader from "../components/common/FullScreenLoader";


function Dashboard() {

    const [loading, setLoading] = useState(true);


    useEffect(() => {

        // Simulate dashboard loading
        const timer = setTimeout(() => {

            setLoading(false);

        }, 1500);


        return () => clearTimeout(timer);

    }, []);



    if (loading) {

        return <FullScreenLoader />;

    }



    return (

        <div className="dashboard-page">

            <WelcomeSection />

            <OverviewCards />

            <ProjectStatistics />

            <QuickAccess />

        </div>

    );

}


export default Dashboard;