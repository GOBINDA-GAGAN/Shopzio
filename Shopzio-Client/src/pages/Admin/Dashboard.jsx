import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-white animate__animated animate__fadeIn">
      Dashboard
      <Link to="/admin/login">
        <button className="w-[400px] bg-black text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition">
          Login
        </button>
      </Link>
    </div>
  );
};

export default Dashboard;
