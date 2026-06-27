import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen  mx-auto bg-black text-white font-sans">
      <Navbar />

      <main className="min-h-[calc(100vh-80px)] w-full container mx-auto">
        <Outlet />
      </main>
      <Footer/>
    </div>
  );
};

export default MainLayout;