import React from "react";
import { useNavigate } from "react-router";
import apiClient from "../api";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await apiClient.post("/logout");
      console.log("Logout successful");

      if (res) {
        localStorage.removeItem("token");
        navigate("/login");
      }
      
    } catch (error) {
      console.error("Logout failed:", error.response?.data || error.message);
    }
  };
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="text-center">
        <div>
          <h3 className="text-6xl capitalize text-gray-800">
            Welcome to my app
          </h3>
        </div>
        <div className="mt-8">
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
