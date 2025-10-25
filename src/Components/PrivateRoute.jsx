import React, { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { AuthContext } from "../Context/AuthProvider";
import ClipLoader from "react-spinners/ClipLoader";


const PrivateRoute = () => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

if (loading) return (
  <div style={{ display:"flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
    <ClipLoader loading={loading} size={100} color="#36d7b7" />
  </div>
);

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

export default PrivateRoute;
