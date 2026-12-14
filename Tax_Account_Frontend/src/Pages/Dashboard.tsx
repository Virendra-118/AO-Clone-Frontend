
import { useState } from "react";
import { useParams } from "react-router-dom";

import TaxReturnsDashboard from "../Components/Dashboard/TaxReturnsDashboard";
import Navbar from "../Components/Dashboard/Navbar";
import Sidebar from "../Components/Dashboard/Sidebar";
import Clients from "./Clients";

import { getLoggedInUser } from "../Services/AuthService";

import "../styles/Dashboard.css";

const Dashboard = () => {

  const [activeItem, setActiveItem] = useState("Dashboard");
  const [activeApp, setActiveApp] = useState("Dashboard");

  const { businessId } = useParams();

  // Get logged-in user details
  const user = getLoggedInUser();

  const userName = user?.fullName || "User";
  const role = user?.role || "Client";

  const isAdmin = role === "Admin";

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
          role={role}
        />

        <main className="dashboard-content">

          {businessId ? (

            <TaxReturnsDashboard />

          ) : isAdmin && (
            activeApp === "Tax & Account" ||
            activeItem === "Clients"
          ) ? (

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
