import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoadingState } from "./ui/Feedback";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg">
        <LoadingState label="Verifying your session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    const loginPath =
      allowedRoles?.length === 1 && allowedRoles[0] === "volunteer"
        ? "/login-volunteer"
        : "/login-user";
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    const fallbackDashboard =
      role === "volunteer" ? "/volunteer-dashboard" : "/user-dashboard";
    return <Navigate to={fallbackDashboard} replace />;
  }

  return children;
};

export default ProtectedRoute;
