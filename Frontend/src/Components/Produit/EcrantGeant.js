

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const PRIMARY_ORANGE = "#F77F00";
const DARK_NAVY = "#0F2A48";

const EcrantGeant = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/type/greate");
        setProducts(res.data);
      } catch (err) {
        console.error("Erreur lors du chargement des produits:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-600 text-lg">
        Chargement des produits...
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500 text-lg">
        Aucun produit trouvé pour le type <span className="font-bold">greate</span>.
      </div>
    );
  }

  return (
    <div className="flex justify-center p-4 sm:p-8 bg-[#EEF0F0]">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="w-full bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 border border-gray-100"
            style={{ color: DARK_NAVY }}
          >
            <div className="relative h-52 w-full bg-gray-100">
              <img
                src={
                  product.images && product.images.length > 0
                    ? product.images[0]
                    : "https://placehold.co/400x300/cccccc/333333?text=Image+Non+Trouvée"
                }
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span
                className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full text-white shadow-lg"
                style={{ backgroundColor: DARK_NAVY }}
              >
                {product.type}
              </span>
            </div>

            <div className="p-5 flex flex-col items-start">
              <h3
                className="text-xl font-extrabold mb-2 text-transparent bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(to right, ${DARK_NAVY}, #3c5d80)`,
                }}
              >
                {product.name}
              </h3>

              <p className="text-gray-600 mb-5 text-sm line-clamp-2">
                {product.description_principal || "Aucune description disponible."}
              </p>

              <Link
                to="/Devis"
                state={{ productName: product.name }}
                className="w-full py-3 text-white font-bold uppercase rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.01] hover:shadow-xl text-center"
                style={{
                  backgroundColor: PRIMARY_ORANGE,
                  boxShadow: `0 10px 15px -3px rgba(247, 127, 0, 0.4)`,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#d96c00")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = PRIMARY_ORANGE)
                }
              >
                Demande de Devis
              </Link>

              <Link
                to={`/Detail/${product._id}`}
                className="mt-3 text-xs font-medium hover:text-gray-900 transition duration-200 self-center flex items-center"
                style={{ color: DARK_NAVY }}
              >
                Découvrir les fonctionnalités
                <svg xmlns="http://www.w3.org/2000/svg" className="inline-block h-4 w-4 ml-1 transform translate-y-[2px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EcrantGeant;
