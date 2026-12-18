import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Breadcrumb, BreadcrumbButton, BreadcrumbDivider, BreadcrumbItem } from "@fluentui/react-components";
import TaxReturnsDashboard from "../Components/Dashboard/TaxReturnsDashboard";
import Navbar from "../Components/Dashboard/Navbar";
import Sidebar from "../Components/Dashboard/Sidebar";
import Clients from "./Clients";
import { getLoggedInUser } from "../Services/AuthService";
import "../styles/Dashboard.css";

const ROUTES: Record<string, string> = {
  Dashboard: "/Dashboard",
  Clients: "/Dashboard/BusinessClients",
  "Tax & Account": "/Dashboard/TaxandAccount",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { businessId } = useParams<{ businessId: string }>();

  const currentPath = pathname.toLowerCase();
  const isDashboardPage = currentPath === "/dashboard";
  const isTaxAccountPage = currentPath === "/dashboard/taxandaccount";
  const isBusinessClientsPage = currentPath === "/dashboard/businessclients";
  const isClientDetailsPage = Boolean(businessId);

  const user = getLoggedInUser();
  const userName = user?.fullName || "User";
  const role = user?.role || "Client";
  const isAdmin = role === "Admin";

  const activeItem = isBusinessClientsPage ? "Clients" : "Dashboard";

  const handleNavigate = (item: string) => {
    const route = ROUTES[item];

    if (route) navigate(route);
  };

  const handleAppChange = (app: string) => {
    if (app === "Tax & Account" || app === "Tax & Accounts") {
      navigate(ROUTES["Tax & Account"]);
      return;
    }

    handleNavigate(app);
  };

  const getBreadcrumbItems = () => {
    const items = [{ label: "Home", path: ROUTES.Dashboard }];

    if (isBusinessClientsPage) {
      items.push({ label: "Clients", path: ROUTES.Clients });
    } else if (isTaxAccountPage || isClientDetailsPage) {
      items.push({
        label: "Tax & Accounts",
        path: ROUTES["Tax & Account"],
      });

      if (isClientDetailsPage) {
        items.push({
          label: "Tax Returns",
          path: pathname,
        });
      }
    }

    return items;
  };

  const breadcrumbItems = getBreadcrumbItems();

  return (
    <div className="dashboard-layout">
      <Navbar userName={userName} onAppChange={handleAppChange} />

      <div className="dashboard-body">
        <Sidebar
          activeItem={activeItem}
          onNavigate={handleNavigate}
          role={role}
        />

        <main className="dashboard-content">
          <Breadcrumb aria-label="Breadcrumb navigation">
            {breadcrumbItems.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1;

              return (
                <BreadcrumbItem key={`${item.path}-${index}`}>
                  {index > 0 && <BreadcrumbDivider />}
                  <BreadcrumbButton
                    current={isLast}
                    onClick={() => !isLast && navigate(item.path)}
                  >
                    {item.label}
                  </BreadcrumbButton>
                </BreadcrumbItem>
              );
            })}
          </Breadcrumb>

          {isClientDetailsPage ? (
            <TaxReturnsDashboard />
          ) : isAdmin && (isTaxAccountPage || isBusinessClientsPage) ? (
            <Clients />
          ) : isDashboardPage ? (
            <h2>Welcome, {userName}</h2>
          ) : (
            <h2>Welcome, {userName}</h2>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;