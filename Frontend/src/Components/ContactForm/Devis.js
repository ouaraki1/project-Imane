import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { FiMail } from "react-icons/fi";
import { BsTelephone } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import Nav from "../Home/Nav/Nav";

const Devis = () => {
  const location = useLocation();
  const { productName } = location.state || {};

  const [form, setForm] = useState({
    client: "",
    Telephone: "",
    Email: "",
    But: "Vente",
    Message: "",
  });

  const [notification, setNotification] = useState(null); 

  useEffect(() => {
    if (productName) {
      setForm((prev) => ({
        ...prev,
        Message: `Je vous contacte à propos du produit : ${productName}`,
        product: productName,
      }));
    }
  }, [productName]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/commandes", form);
      showNotification("✅ Votre demande de devis a été envoyée avec succès !", "success");
      setForm({
        client: "",
        Telephone: "",
        Email: "",
        But: "Vente",
        Message: "",
      });
    } catch (error) {
      console.error(error);
      showNotification("❌ Erreur lors de l'envoi. Veuillez réessayer.", "error");
    }
  };

  return (
    <>
      <Nav />

      <div className="min-h-screen flex items-center justify-center bg-[#EEF0F0] relative">
        {notification && (
          <div
            className={`fixed top-6 right-6 px-6 py-4 rounded-lg shadow-lg text-white z-50 transform transition-all duration-500 ${
              notification.type === "success"
                ? "bg-green-500 animate-slideFadeIn"
                : "bg-red-500 animate-slideFadeIn"
            }`}
          >
            {notification.message}
          </div>
        )}

        <div className="container mx-auto px-12 py-12">
          <h1 className="text-3xl text-[#0F2A48] font-bold mb-6">
            Demande De Devis !
          </h1>

          <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            <form onSubmit={handleSubmit} className="w-full lg:w-1/2 space-y-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <label htmlFor="client" className="block text-gray-700 text-sm font-semibold mb-2">
                    NOM
                  </label>
                  <input
                    type="text"
                    id="client"
                    value={form.client}
                    onChange={handleChange}
                    placeholder="Nom complet"
                    className="w-full bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#499CD0]"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor="Telephone" className="block text-gray-700 text-sm font-semibold mb-2">
                    Téléphone
                  </label>
                  <input
                    type="text"
                    id="Telephone"
                    value={form.Telephone}
                    onChange={handleChange}
                    placeholder="06XXXXXXXX"
                    className="w-full bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#499CD0]"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <label htmlFor="Email" className="block text-gray-700 text-sm font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="Email"
                    value={form.Email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="w-full border bg-[#eef0f0] border-[#499CD0] rounded-full px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#499CD0]"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor="But" className="block text-gray-700 text-sm font-semibold mb-2">
                    But
                  </label>
                  <select
                    id="But"
                    value={form.But}
                    onChange={handleChange}
                    className="w-full border bg-[#eef0f0] border-[#499CD0] rounded-full px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#499CD0]"
                  >
                    <option value="Vente">Vente</option>
                    <option value="Location">Location</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="Message" className="block text-gray-700 text-sm font-semibold mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="Message"
                  value={form.Message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Votre Message"
                  className="w-full bg-[#eef0f0] border border-[#499CD0] rounded-2xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#499CD0]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-[#0F2A48] text-white font-semibold px-8 py-3 rounded-full hover:text-[#0F2A48] hover:bg-gray-400 transition-colors"
              >
                Envoyer
              </button>
            </form>

            <div className="w-full lg:w-1/2 mt-12 lg:mt-0 lg:ml-20">
              <h2 className="text-xl text-[#0F2A48] font-bold mb-4">
                Nous Rejoindre Directement?
              </h2>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <FiMail className="text-[#0F2A48] h-6 w-6" />
                  <a href="mailto:contact@elysium.ma" className="text-gray-800 hover:underline">
                    contact@elysium.ma
                  </a>
                </div>
                <div className="flex items-center space-x-4">
                  <BsTelephone className="text-[#0F2A48] h-6 w-6" />
                  <p className="text-gray-800 hover:underline">05 37 70 01 91</p>
                </div>
                <div className="flex items-center space-x-4">
                  <IoLocationOutline className="text-[#0F2A48] h-6 w-6" />
                  <p className="text-gray-800 hover:underline">
                    31, avenue Al Maghreb Al Arabi, appt n°4 - Océan - Rabat
                  </p>
                </div>

                <div className="relative text-right h-[354px] w-[537px]">
                  <iframe
                    title="map"
                    width="537"
                    height="354"
                    src="https://maps.google.com/maps?q=31%2C%20avenue%20Al%20Maghreb%20Al%20Arabi%2C%20appt%20n%C2%B04%20-%20Oc%C3%A9an%20-%20Rabat&t=&z=12&ie=UTF8&iwloc=&output=embed"
                    frameBorder="0"
                    scrolling="no"
                    className="w-full h-full rounded-xl"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes slideFadeIn {
            0% { opacity: 0; transform: translateY(-20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideFadeIn {
            animation: slideFadeIn 0.5s ease forwards;
          }
        `}</style>
      </div>
    </>
  );
};

export default Devis;
