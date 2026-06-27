import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Outlet />
    </div>
  );
};

export default AuthLayout;