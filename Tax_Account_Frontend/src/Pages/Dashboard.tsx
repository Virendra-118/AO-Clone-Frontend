import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import TaxReturnsDashboard from "../Components/Dashboard/TaxReturnsDashboard";
import Navbar from "../Components/Dashboard/Navbar";
import Sidebar from "../Components/Dashboard/Sidebar";
import Clients from "./Clients";

import { getLoggedInUser } from "../Services/AuthService";

import "../styles/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { businessId } = useParams<{
    businessId: string;
  }>();

  // ================= ROUTE CHECKING =================

  const currentPath = location.pathname.toLowerCase();

  const isTaxAccountPage =
    currentPath === "/dashboard/taxandaccount";

  const isBusinessClientsPage =
    currentPath === "/dashboard/businessclients";

  // Prevent static route names from being treated as Business IDs
  const selectedBusinessId =
    isTaxAccountPage || isBusinessClientsPage
      ? undefined
      : businessId;

  // ================= LOGGED-IN USER =================

  const user = getLoggedInUser();

  const userName = user?.fullName || "User";
  const role = user?.role || "Client";

  const isAdmin = role === "Admin";

  // ================= SIDEBAR ACTIVE ITEM =================

  const activeItem = isBusinessClientsPage
    ? "Clients"
    : "Dashboard";

  // ================= NAVBAR NAVIGATION =================

  const handleAppChange = (app: string) => {
    if (
      app === "Tax & Account" ||
      app === "Tax & Accounts"
    ) {
      navigate("/Dashboard/TaxandAccount");
    } else if (app === "Dashboard") {
      navigate("/Dashboard");
    }
  };

  // ================= SIDEBAR NAVIGATION =================

  const handleSidebarNavigate = (item: string) => {
    if (item === "Dashboard") {
      navigate("/Dashboard");
    } else if (item === "Clients") {
      navigate("/Dashboard/BusinessClients");
    }
  };

  // ================= MAIN COMPONENT =================

  return (
    <div className="dashboard-layout">

      {/* NAVBAR */}

      <Navbar
        userName={userName}
        onAppChange={handleAppChange}
      />

      <div className="dashboard-body">

        {/* SIDEBAR */}

        <Sidebar
          activeItem={activeItem}
          onNavigate={handleSidebarNavigate}
          role={role}
        />

        {/* MAIN CONTENT */}

        <main className="dashboard-content">

          {selectedBusinessId ? (

            <TaxReturnsDashboard />

          ) : isAdmin &&
            (isTaxAccountPage || isBusinessClientsPage) ? (

            <Clients />

          ) : (

            <>
              <div className="breadcrumb">
                Home
              </div>

              <h2>
                Welcome, {userName}
              </h2>
            </>

          )}

        </main>

      </div>

    </div>
  );
};

export default Dashboard;