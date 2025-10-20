import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DashboardProduit = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [selectedProductImages, setSelectedProductImages] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
    else fetchProducts(token);
  }, [navigate]);

  const fetchProducts = async (token) => {
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProducts(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce produit ?")) return;
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleShowDetails = (images) => {
    setSelectedProductImages(images);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProductImages([]);
  };

  return (
    <div className="min-h-screen bg-[#EEF0F0] p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-[#0F2A48]">Liste des Produits</h2>
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/dashboardHome")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition"
          >
            Dashboard Home
          </button>

          <button
            onClick={() => navigate("/DashboardAddProduct")}
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold shadow-lg hover:bg-green-700 transition"
          >
            Ajouter Produit
          </button>

          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold shadow-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>

      </div>

      <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
        <table className="w-full table-auto border-collapse">
          <thead className="bg-[#0F2A48] text-white">
            <tr>
              <th className="py-3 px-4">Nom</th>
              <th className="py-3 px-4">Taille</th>
              <th className="py-3 px-4">Luminosité</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Poids</th>
              <th className="py-3 px-4">Stock</th>
              <th className="py-3 px-4">Description Principal</th>
              <th className="py-3 px-4">Description Secondaire</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b hover:bg-gray-100 align-top">
                <td className="py-3 px-4">{p.name}</td>
                <td className="py-3 px-4">{p.taille}</td>
                <td className="py-3 px-4">{p.luminoste}</td>
                <td className="py-3 px-4">{p.type}</td>
                <td className="py-3 px-4">{p.poids}</td>
                <td className="py-3 px-4">{p.stock}</td>
                <td className="py-3 px-4">{p.description_principal}</td>
                <td className="py-3 px-4">{p.description_secondaire}</td>
                <td className="py-3 px-4 flex flex-col gap-2">
                  <button
                    onClick={() => navigate(`/dashboard/edit/${p._id}`)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleShowDetails(p.images)}
                    className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl max-w-3xl w-full relative">
            <button
              onClick={handleCloseModal}
              className="absolute top-2 right-2 text-white bg-red-500 rounded-full w-6 h-6 flex items-center justify-center text-sm"
            >
              ×
            </button>
            <h3 className="text-xl font-bold mb-4">Images du Produit</h3>
            <div className="flex gap-2 flex-wrap">
              {selectedProductImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`product-${index}`}
                  className="w-32 h-32 object-cover rounded"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardProduit;
