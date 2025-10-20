

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PRIMARY_ORANGE = "#F77F00";
const DARK_NAVY = "#0F2A48";

const DashboardHome = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#EEF0F0] space-y-12">
      <h1 className="text-4xl font-extrabold" style={{ color: DARK_NAVY }}>
        Tableau de bord - Manager
      </h1>

      <div className="flex space-x-6">
        <button
          onClick={() => navigate("/DashboardOrder")}
          className="px-8 py-4 rounded-xl text-white font-semibold shadow-lg transition transform hover:scale-105"
          style={{
            backgroundColor: PRIMARY_ORANGE,
            boxShadow: `0 10px 15px -3px rgba(247,127,0,0.4)`,
          }}
        >
          Gérer les Commandes
        </button>

        <button
          onClick={() => navigate("/DashboardProduit")}
          className="px-8 py-4 rounded-xl text-white font-semibold shadow-lg transition transform hover:scale-105"
          style={{
            backgroundColor: DARK_NAVY,
            boxShadow: `0 10px 15px -3px rgba(15,42,72,0.4)`,
          }}
        >
          Gérer les Produits
        </button>
      </div>

      <button
        onClick={handleLogout}
        className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold shadow-lg transition transform hover:scale-105 hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
};

export default DashboardHome;
