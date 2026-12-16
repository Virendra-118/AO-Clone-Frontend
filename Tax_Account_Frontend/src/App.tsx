import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import {
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components";

import Dashboard from "./Pages/Dashboard";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import SA100MainForm from "./Pages/SA100MainForm";

import { getLoggedInUser } from "./Services/AuthService";
// import Clients from "./Pages/Clients";

// ================= PROTECTED ROUTE =================

interface ProtectedRouteProps {
  allowedRoles?: string[];
}

const ProtectedRoute = ({
  allowedRoles,
}: ProtectedRouteProps) => {
  const user = getLoggedInUser();

  // Check login status
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check user role
  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/Dashboard" replace />;
  }

  return <Outlet />;
};

// ================= APP =================

const App = () => {
  return (
    <FluentProvider theme={webLightTheme}>
      <BrowserRouter>
        <Routes>

          {/* PUBLIC ROUTES */}

          <Route
            path="/"
            element={<Login />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/Register"
            element={<Registration />}
          />

          {/* PROTECTED ROUTES */}

          <Route element={<ProtectedRoute />}>

            {/* MAIN DASHBOARD */}

            <Route
              path="/Dashboard"
              element={<Dashboard />}
            />

            {/* TAX & ACCOUNTS */}

            <Route
              path="/Dashboard/TaxandAccount"
              element={<Dashboard />}
            />

            {/* SELECTED BUSINESS DASHBOARD */}

            <Route
              path="/Dashboard/:businessId"
              element={<Dashboard />}
            />

            <Route
              path="/Dashboard/BusinessClients"
              element={<Dashboard />}
            />

            <Route
              path="/Dashboard/TaxandAccount/:businessId"
              element={<Dashboard />}
            />

          </Route>

          {/* ADMIN ONLY ROUTES */}

          <Route
            element={
              <ProtectedRoute
                allowedRoles={["Admin"]}
              />
            }
          >
            {/* <Route
              path="/SA100"
              element={<SA100MainForm />}
            /> */}

            <Route
              path="/Dashboard/TaxandAccount/:businessId/return/:returnId/sa100"
              element={<SA100MainForm />}
            />
          </Route>

        </Routes>
      </BrowserRouter>
    </FluentProvider>
  );
};

export default App;