import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function MainNavigation() {
  return (
    <div className="font-poppins min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 mt-20 w-11/12 mx-auto">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}