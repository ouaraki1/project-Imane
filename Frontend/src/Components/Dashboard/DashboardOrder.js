import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const DARK_NAVY = "#0F2A48";

const DashboardOrder = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/commandes").then((res) => {
      setOrders(res.data);
    });
  }, []);

  useEffect(() => {
    axios.get("http://localhost:5000/api/contacts").then((res) => {
      setContacts(res.data);
    });
  }, []);

  const handleDeleteCommande = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette commande ?")) return;
    await axios.delete(`http://localhost:5000/api/commandes/${id}`);
    setOrders((prev) => prev.filter((o) => o._id !== id));
  };

  const handleDeleteContact = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce contact ?")) return;
    await axios.delete(`http://localhost:5000/api/contacts/${id}`);
    setContacts((prev) => prev.filter((c) => c._id !== id));
  };

  const toggleOrderStatus = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:5000/api/commandes/${id}/status`);
      setOrders((prev) =>
        prev.map((o) => (o._id === id ? res.data : o))
      );
    } catch (err) {
      console.error("Erreur lors du changement de statut commande:", err);
    }
  };

  const toggleContactStatus = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:5000/api/contacts/${id}/status`);
      setContacts((prev) =>
        prev.map((c) => (c._id === id ? res.data : c))
      );
    } catch (err) {
      console.error("Erreur lors du changement de statut contact:", err);
    }
  };



  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#EEF0F0] p-8 space-y-12">
      <div className="flex justify-end gap-4">
        <button
          onClick={() => navigate("/dashboardHome")}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-lg transition transform hover:scale-105 hover:bg-blue-700"
        >
          Dashboard Home
        </button>

        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold shadow-lg transition transform hover:scale-105 hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-6" style={{ color: DARK_NAVY }}>
          Liste des Commandes
        </h2>

        <table className="w-full bg-white shadow-lg rounded-xl overflow-hidden">
          <thead style={{ backgroundColor: DARK_NAVY, color: "white" }}>
            <tr>
              <th className="py-3 px-4 text-left">Client</th>
              <th className="py-3 px-4 text-left">Produit</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Téléphone</th>
              <th className="py-3 px-4 text-left">But</th>
              <th className="py-3 px-4 text-left">Message</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-4">{o.client}</td>
                <td className="py-3 px-4">{o.product}</td>
                <td className="py-3 px-4">{o.Email}</td>
                <td className="py-3 px-4">{o.Telephone}</td>
                <td className="py-3 px-4">{o.But}</td>
                <td className="py-3 px-4">{o.Message}</td>
                <td className="py-3 px-4 flex gap-2">
                  <button
                    onClick={() => toggleOrderStatus(o._id)}
                    className={`px-3 py-1 rounded-lg font-semibold ${o.status === "done"
                      ? "bg-green-500 text-white"
                      : "bg-yellow-500 text-black"
                      }`}
                  >
                    {o.status === "done" ? "Done" : "Pending"}
                  </button>
                  <button
                    onClick={() => handleDeleteCommande(o._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded-lg font-semibold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-6" style={{ color: DARK_NAVY }}>
          Liste des Contacts
        </h2>

        <table className="w-full bg-white shadow-lg rounded-xl overflow-hidden">
          <thead style={{ backgroundColor: DARK_NAVY, color: "white" }}>
            <tr>
              <th className="py-3 px-4 text-left">Nom</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Téléphone</th>
              <th className="py-3 px-4 text-left">Sujet</th>
              <th className="py-3 px-4 text-left">Message</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c) => (
              <tr key={c._id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-4">{c.nom}</td>
                <td className="py-3 px-4">{c.email}</td>
                <td className="py-3 px-4">{c.telephone}</td>
                <td className="py-3 px-4">{c.sujet}</td>
                <td className="py-3 px-4">{c.message}</td>
                <td className="py-3 px-4 flex gap-2">
                  <button
                    onClick={() => toggleContactStatus(c._id)}
                    className={`px-3 py-1 rounded-lg font-semibold ${c.status === "done"
                      ? "bg-green-500 text-white"
                      : "bg-yellow-500 text-black"
                      }`}
                  >
                    {c.status === "done" ? "Done" : "Pending"}
                  </button>
                  <button
                    onClick={() => handleDeleteContact(c._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded-lg font-semibold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardOrder;
