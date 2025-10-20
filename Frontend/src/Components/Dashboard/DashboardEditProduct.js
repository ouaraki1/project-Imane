import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const DashboardEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [newImages, setNewImages] = useState([]); 
  const [imagesToKeep, setImagesToKeep] = useState([]); 

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
    else fetchProduct(token);
  }, [id, navigate]);

  const fetchProduct = async (token) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProduct(data);
      setImagesToKeep(data.images || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setNewImages([...e.target.files]);
  };

  const handleDeleteOldImage = (index) => {
    const confirmDelete = window.confirm("Voulez-vous supprimer cette image ?");
    if (!confirmDelete) return;
    const updated = imagesToKeep.filter((_, i) => i !== index);
    setImagesToKeep(updated);
  };

  const handleDeleteNewImage = (index) => {
    const updated = newImages.filter((_, i) => i !== index);
    setNewImages(updated);
  };

  const handleUpdate = async () => {
    const token = localStorage.getItem("token");
    const data = new FormData();

    Object.keys(product).forEach((key) => {
      if (key !== "images") data.append(key, product[key]);
    });

    if (imagesToKeep.length > 0) {
      imagesToKeep.forEach((img) => {
        data.append("oldImages[]", img);
      });
    }

    if (newImages.length > 0) {
      for (let i = 0; i < newImages.length; i++) {
        data.append("images", newImages[i]);
      }
    }

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });
      if (res.ok) {
        alert("✅ Produit mis à jour avec succès !");
        navigate("/DashboardProduit");
      } else {
        alert("❌ Erreur lors de la mise à jour");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-[#EEF0F0] pt-12 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-[#0F2A48] mb-6">
          Modifier Produit
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={product.name || ""}
            onChange={handleChange}
            placeholder="Nom"
            className="border px-3 py-2 rounded w-full"
          />
          <input
            type="text"
            name="taille"
            value={product.taille || ""}
            onChange={handleChange}
            placeholder="Taille"
            className="border px-3 py-2 rounded w-full"
          />
          <input
            type="text"
            name="luminoste"
            value={product.luminoste || ""}
            onChange={handleChange}
            placeholder="Luminosité"
            className="border px-3 py-2 rounded w-full"
          />
          <select
            name="type"
            value={product.type || ""}
            onChange={handleChange}
            className="border px-3 py-2 rounded w-full"
          >
            <option value="">-- Sélectionner Type --</option>
            <option value="borne">Borne</option>
            <option value="tomete">Tomete</option>
            <option value="greate">Greate</option>
          </select>
          <input
            type="text"
            name="poids"
            value={product.poids || ""}
            onChange={handleChange}
            placeholder="Poids"
            className="border px-3 py-2 rounded w-full"
          />
          <input
            type="number"
            name="stock"
            value={product.stock || ""}
            onChange={handleChange}
            placeholder="Stock"
            className="border px-3 py-2 rounded w-full"
          />
        </div>

        <textarea
          name="description_principal"
          value={product.description_principal || ""}
          onChange={handleChange}
          placeholder="Description Principal"
          className="w-full mt-4 border px-3 py-2 rounded"
        />
        <textarea
          name="description_secondaire"
          value={product.description_secondaire || ""}
          onChange={handleChange}
          placeholder="Description Secondaire"
          className="w-full mt-4 border px-3 py-2 rounded"
        />

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Images existantes</h3>
          <div className="flex flex-wrap gap-2">
            {imagesToKeep.map((img, idx) => (
              <div key={idx} className="relative w-32 h-32">
                <img
                  src={img}
                  alt="current"
                  className="w-full h-full object-cover rounded"
                />
                <button
                  onClick={() => handleDeleteOldImage(idx)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <label className="block mb-2 font-semibold">
            Ajouter de nouvelles images
          </label>
          <input
            type="file"
            multiple
            onChange={handleImageChange}
            className="border px-3 py-2 rounded w-full"
          />
          {newImages.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {newImages.map((img, idx) => (
                <div key={idx} className="relative w-32 h-32">
                  <img
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="w-full h-full object-cover rounded"
                  />
                  <button
                    onClick={() => handleDeleteNewImage(idx)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => navigate("/DashboardProduit")}
            className="px-4 py-2 bg-gray-400 rounded hover:bg-gray-500"
          >
            Annuler
          </button>
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Mettre à jour
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardEditProduct;