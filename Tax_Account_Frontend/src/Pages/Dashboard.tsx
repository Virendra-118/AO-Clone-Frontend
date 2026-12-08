import { useState } from "react";

import Navbar from "../Components/Dashboard/Navbar";
import Sidebar from "../Components/Dashboard/Sidebar";
import Clients from "./Clients";

import "../styles/Dashboard.css";

const Dashboard = () => {

    const [activeItem, setActiveItem] = useState("Dashboard");

    const [activeApp, setActiveApp] = useState("Dashboard");

    const userName = "Virendra Singh";

    return (
        <div className="dashboard-layout">

            <Navbar
                userName={userName}
                onAppChange={setActiveApp}
            />

            <div className="dashboard-body">

                <Sidebar
                    activeItem={activeItem}
                    onNavigate={setActiveItem}
                />

                <main className="dashboard-content">

                    {activeApp === "Tax & Account" ? (
                        <Clients />
                    ) : activeItem === "Clients" ? (
                        <Clients />
                    ) : (
                        <>
                            <div className="breadcrumb">Home</div>
                            <h2>Welcome, {userName}</h2>
                        </>
                    )}

                </main>

            </div>

        </div>
    );
};

export default Dashboard;
