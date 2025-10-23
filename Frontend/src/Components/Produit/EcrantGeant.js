
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Nav from "../Home/Nav/Nav";

const PRIMARY_ORANGE = "#F77F00";
const DARK_NAVY = "#0F2A48";
const LIGHT_GRAY_BG = "#EEF0F0";

const TometePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/type/tomete");
        setProducts(res.data);
      } catch (error) {
        console.error("Erreur fetching tomete products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Nav />

      <div className="min-h-screen" style={{ backgroundColor: LIGHT_GRAY_BG }}>
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[70vh]">
            <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600 font-medium">Chargement des produits...</p>
          </div>
        ) : products.length === 0 ? (

          <div className="flex flex-col items-center justify-center h-[70vh]">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="No products"
              className="w-24 h-24 opacity-70 mb-4"
            />
            <p className="text-gray-600 text-lg">Aucun produit disponible pour le moment...</p>
          </div>
        ) : (
          <div className="flex justify-center p-4 sm:p-8">
            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <div
                  key={product._id}
                  className="w-full bg-white rounded-2xl overflow-hidden shadow-xl transition-all duration-500 transform hover:-translate-y-1 hover:shadow-2xl border border-gray-100 opacity-0 animate-fadeIn"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="relative h-56 w-full bg-gray-100">
                    <img
                      src={
                        product.images?.[0] ||
                        "https://placehold.co/400x300/cccccc/333333?text=No+Image"
                      }
                      alt={product.name}
                      className="w-full h-full object-cover transition-opacity duration-500"
                    />
                    <span
                      className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full text-white tracking-wider shadow-md"
                      style={{ backgroundColor: DARK_NAVY }}
                    >
                      {product.type || "Tomete"}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col items-start">
                    <h3
                      className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2 w-full text-transparent bg-clip-text"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${DARK_NAVY}, #3c5d80)`,
                      }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="text-gray-600 mb-5 text-sm break-words"
                      style={{
                        wordBreak: "break-word",
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {product.description_secondaire ||
                        "Description courte du produit."}
                    </p>

                    <Link
                      to="/Devis"
                      state={{ productName: product.name }}
                      className="w-full py-3 text-white font-bold uppercase rounded-xl shadow-md transition-all duration-300 transform hover:scale-[1.01]"
                      style={{
                        backgroundColor: PRIMARY_ORANGE,
                        boxShadow:
                          "0 10px 15px -3px rgba(247, 127, 0, 0.4), 0 4px 6px -2px rgba(247, 127, 0, 0.1)",
                        textAlign: "center",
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
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="inline-block h-4 w-4 ml-1 transform translate-y-[2px]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease forwards;
        }
      `}</style>
    </>
  );
};

export default TometePage;
