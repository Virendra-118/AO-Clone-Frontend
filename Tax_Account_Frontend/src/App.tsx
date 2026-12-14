
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";

import Dashboard from "./Pages/Dashboard";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import SA100MainForm from "./Pages/SA100MainForm";

import { getLoggedInUser } from "./Services/AuthService";

// Protected Route Component
interface ProtectedRouteProps {
  allowedRoles?: string[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {

  const user = getLoggedInUser();

  // Check login status
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Check user role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

const App = () => {
  return (
    <FluentProvider theme={webLightTheme}>

      <BrowserRouter>

        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Registration />} />

          {/* Admin and Client Routes */}
          <Route element={<ProtectedRoute />}>

            <Route path="/dashboard" element={<Dashboard />} />

            <Route
              path="/dashboard/:businessId"
              element={<Dashboard />}
            />

          </Route>

          {/* Admin Only Routes */}
          <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>

            <Route
              path="/SA100"
              element={<SA100MainForm />}
            />

          </Route>

        </Routes>

      </BrowserRouter>

    </FluentProvider>
  );
};

export default App;
