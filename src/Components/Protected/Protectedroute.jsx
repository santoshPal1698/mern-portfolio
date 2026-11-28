import React from "react";
import { Navigate, useLocation,Outlet } from "react-router-dom";
import { isLoggedIn } from "../../services/AuthService";


const ProtectedRoute = () => {
  
  const location = useLocation();
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet/>;
};

export default ProtectedRoute;