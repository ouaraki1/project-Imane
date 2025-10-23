import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Nav from "../Home/Nav/Nav"
const PRIMARY_ORANGE = "#F77F00";
const DARK_NAVY = "#0F2A48";

const DashboardLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/dashboardHome");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Nav/>
    <div className="min-h-screen flex items-center justify-center bg-[#EEF0F0]">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl">
        <h2
          className="text-center text-3xl font-extrabold tracking-tight"
          style={{ color: DARK_NAVY }}
        >
          Connexion Espace Manager
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Adresse E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre.email@exemple.com"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {error && <p className="text-red-600 font-semibold">{error}</p>}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-lg font-bold uppercase transition duration-300 transform hover:scale-[1.01] hover:shadow-2xl"
              style={{
                backgroundColor: PRIMARY_ORANGE,
                color: "white",
                boxShadow: `0 10px 15px -3px rgba(247, 127, 0, 0.4), 0 4px 6px -2px rgba(247, 127, 0, 0.1)`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#d96c00")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = PRIMARY_ORANGE)}
            >
              {loading ? "Connexion..." : "Se Connecter"}
            </button>
          </div>
        </form>

        {/* 🔹 Nouveau bouton pour accéder à la page d'accueil */}
        <div className="text-center pt-4">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-xl font-semibold shadow-sm hover:bg-gray-300 transition"
          >
            ← Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default DashboardLogin;
