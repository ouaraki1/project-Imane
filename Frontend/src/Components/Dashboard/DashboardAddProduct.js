

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";

const DashboardAddProduct = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    type: "",
    taille: "",
    luminoste: "",
    poids: "",
    stock: "",
    descriptionGeneral: "",
    descriptionSecondaire: "",
    images: [], 
  });

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      navigate("/login");
    } else {
      setToken(storedToken);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);

    const compressedFiles = await Promise.all(
      files.map(file =>
        imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 1024 })
      )
    );

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...compressedFiles]
    }));
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert("Vous devez être connecté");

    setLoading(true);

    const data = new FormData();
    data.append("name", formData.nom);
    data.append("type", formData.type);
    data.append("taille", formData.taille);
    data.append("poids", formData.poids);
    data.append("stock", formData.stock);
    data.append("luminoste", formData.luminoste);
    data.append("description_principal", formData.descriptionGeneral);
    data.append("description_secondaire", formData.descriptionSecondaire);
    formData.images.forEach(img => data.append("images", img));

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const result = await res.json();
      if (res.ok) {
        alert("Produit ajouté avec succès !");
        setFormData({
          nom: "",
          type: "",
          taille: "",
          luminoste: "",
          poids: "",
          stock: "",
          descriptionGeneral: "",
          descriptionSecondaire: "",
          images: [],
        });
      } else {
        alert(result.message || "Erreur lors de l'ajout du produit");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur réseau");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#EEF0F0]">
      <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl text-[#0F2A48] font-bold">Ajouter Un Produit !</h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/DashboardProduit")}
              className="bg-blue-500 text-white font-semibold px-4 py-2 rounded hover:bg-blue-600 transition-colors"
            >
              Produits
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white font-semibold px-4 py-2 rounded hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            placeholder="Nom complet"
            className="flex-1 bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#499CD0]"
          />

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="flex-1 bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#499CD0]"
          >
            <option value="">-- Sélectionner Type --</option>
            <option value="borne">Borne</option>
            <option value="tomete">Tomete</option>
            <option value="greate">Greate</option>
          </select>

          <input
            type="text"
            name="taille"
            value={formData.taille}
            onChange={handleChange}
            placeholder="Taille"
            className="flex-1 bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3"
          />

          <input
            type="text"
            name="luminoste"
            value={formData.luminoste}
            onChange={handleChange}
            placeholder="Luminosité"
            className="flex-1 bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3"
          />

          <input
            type="text"
            name="poids"
            value={formData.poids}
            onChange={handleChange}
            placeholder="Poids"
            className="flex-1 bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3"
          />

          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Stock"
            className="flex-1 bg-[#eef0f0] border border-[#499CD0] rounded-full px-4 py-3"
          />

          <textarea
            name="descriptionGeneral"
            value={formData.descriptionGeneral}
            onChange={handleChange}
            placeholder="Description général..."
            className="w-full border bg-[#eef0f0] border-[#499CD0] rounded-xl px-4 py-3"
          />

          <textarea
            name="descriptionSecondaire"
            value={formData.descriptionSecondaire}
            onChange={handleChange}
            placeholder="Description secondaire..."
            className="w-full border bg-[#eef0f0] border-[#499CD0] rounded-xl px-4 py-3"
          />

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">Images du Produit</label>
            <input
              type="file"
              name="images"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="w-full border border-[#499CD0] rounded-xl px-4 py-2 bg-[#eef0f0]"
            />

            <div className="flex gap-2 mt-2 flex-wrap">
              {formData.images.map((img, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="w-20 h-20 object-cover rounded"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`bg-[#0F2A48] text-white font-semibold px-8 py-3 rounded-full hover:text-[#0F2A48] hover:bg-gray-400 transition-colors ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {loading ? "Chargement..." : "Ajouter"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DashboardAddProduct;
