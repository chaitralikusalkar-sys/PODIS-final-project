import DashboardCard from "./DashboardCard";

import UploadBox from "./UploadBox";

import StatsCard from "./StatsCard";

import "../css/Dashboard.css";

function Dashboard() {

    return (

        <div className="dashboard">

            <div className="dashboard-title">

                <h2>

                    Welcome to PODIS AI

                </h2>

                <p>

                    Upload your PDF and use AI-powered document tools.

                </p>

            </div>

            <UploadBox />

            <StatsCard />

            <div className="dashboard-grid">

                <DashboardCard

                    icon="📄"

                    title="Document Analysis"

                    description="Analyze uploaded PDF documents."

                    color="#2563eb"

                />

                <DashboardCard

                    icon="🔍"

                    title="Semantic Search"

                    description="Find relevant information using AI."

                    color="#0ea5e9"

                />

                <DashboardCard

                    icon="🤖"

                    title="AI Assistant"

                    description="Ask questions about your document."

                    color="#8b5cf6"

                />

                <DashboardCard

                    icon="📚"

                    title="Citation Support"

                    description="View sources used by AI."

                    color="#10b981"

                />

                <DashboardCard

                    icon="📝"

                    title="Generate Summary"

                    description="Generate AI summary of uploaded document."

                    color="#f97316"

                />

            </div>

        </div>

    );

}

export default Dashboard;