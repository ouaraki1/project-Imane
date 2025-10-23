
import React, { useState, useEffect } from 'react';
import { MdOutlineWbSunny } from "react-icons/md";
import { CiRuler } from "react-icons/ci";
import { FaWeightScale } from "react-icons/fa6";
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import Nav from '../Home/Nav/Nav'

const PRIMARY_ORANGE = '#F77F00';
const DARK_NAVY = '#0F2A48';
const LIGHT_GRAY_BG = '#EEF0F0';
const BORDER_COLOR = '#c0c3c7ff';

const Detail = () => {
  const location = useLocation();
  const productFromState = location.state?.product;
  const [product, setProduct] = useState(productFromState || null);
  const [mainImage, setMainImage] = useState(productFromState?.images?.[0] || "");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productFromState) {
        const id = location.pathname.split("/").pop();
        try {
          const res = await axios.get(`http://localhost:5000/api/products/${id}`);
          setProduct(res.data);
          setMainImage(res.data.images?.[0] || "");
        } catch (err) {
          console.error("Erreur fetching product:", err);
        }
      }
    };
    fetchProduct();
  }, [location, productFromState]);

  if (!product) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <>

      <Nav />
      <div className="max-w-7xl mx-auto p-4 md:p-10" style={{ backgroundColor: LIGHT_GRAY_BG }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 p-8 rounded-xl shadow-2xl bg-gray-100">

          <div className="space-y-4">
            <div
              className="overflow-hidden rounded-lg border-2 shadow-lg cursor-pointer"
              style={{ borderColor: PRIMARY_ORANGE }}
              onClick={() => setIsPopupOpen(true)}
            >
              <img
                src={mainImage || '/Assets/Application/entreprise.jpg'}
                alt='image_principal'
                className="w-full h-auto object-cover aspect-video"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {product.images?.map((img, idx) => (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-md cursor-pointer border-2 ${mainImage === img ? 'border-orange-500' : 'border-transparent'} transition duration-200`}
                  onClick={() => setMainImage(img)}
                >
                  <img
                    src={img}
                    alt={`image_secondaire_${idx}`}
                    className="w-full h-20 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-6">
            <div className="pb-4 border-b" style={{ borderColor: BORDER_COLOR }}>
              <span className="text-sm uppercase font-semibold tracking-wider px-3 py-1 rounded-full text-white" style={{ backgroundColor: DARK_NAVY }}>
                {product.type || "Équipement"}
              </span>
              <h1 className="text-4xl font-extrabold mt-3 tracking-tight" style={{ color: DARK_NAVY }}>
                {product.name}
              </h1>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-bold" style={{ color: PRIMARY_ORANGE }}>Description</h2>
              <p
                className="text-gray-600 leading-relaxed text-base break-words overflow-hidden"
                style={{ wordBreak: "break-word", whiteSpace: "pre-wrap" }}
              >
                {product.description_principal || "Aucune description principale disponible."}
              </p>

            </div>

            <div className="pt-4 border-t space-y-3" style={{ borderColor: BORDER_COLOR }}>
              <h2 className="text-xl font-bold" style={{ color: PRIMARY_ORANGE }}>Spécifications Clés</h2>
              <div className="space-y-2">
                {product.luminoste && (
                  <div className="flex justify-between items-center text-gray-700 p-2 rounded-lg" style={{ backgroundColor: LIGHT_GRAY_BG }}>
                    <div className="flex items-center space-x-2">
                      <MdOutlineWbSunny className="text-lg" style={{ color: DARK_NAVY }} />
                      <span className="font-medium">Luminosité</span>
                    </div>
                    <span className="font-semibold" style={{ color: DARK_NAVY }}>{product.luminoste} cd/m²</span>
                  </div>
                )}

                {product.taille && (
                  <div className="flex justify-between items-center text-gray-700 p-2 rounded-lg" style={{ backgroundColor: LIGHT_GRAY_BG }}>
                    <div className="flex items-center space-x-2">
                      <CiRuler className="text-lg" style={{ color: DARK_NAVY }} />
                      <span className="font-medium">Dimensions</span>
                    </div>
                    <span className="font-semibold" style={{ color: DARK_NAVY }}>{product.taille} cm</span>
                  </div>
                )}

                {product.poids && (
                  <div className="flex justify-between items-center text-gray-700 p-2 rounded-lg" style={{ backgroundColor: LIGHT_GRAY_BG }}>
                    <div className="flex items-center space-x-2">
                      <FaWeightScale className="text-lg" style={{ color: DARK_NAVY }} />
                      <span className="font-medium">Poids</span>
                    </div>
                    <span className="font-semibold" style={{ color: DARK_NAVY }}>{product.poids} kg</span>
                  </div>
                )}
              </div>
            </div>

            <Link
              to="/Devis"
              state={{ productName: product.name }}
              className="mt-6 w-full py-3 font-bold text-lg uppercase tracking-wider rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.005]"
              style={{
                backgroundColor: PRIMARY_ORANGE,
                color: 'white',
                boxShadow: `0 10px 15px -3px rgba(247, 127, 0, 0.4)`,
                textAlign: "center"
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#d96c00'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = PRIMARY_ORANGE}
            >
              Demande de Devis
            </Link>
          </div>
        </div>

        {isPopupOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
            onClick={() => setIsPopupOpen(false)}
          >
            <div
              className="relative max-w-5xl w-[90%] bg-white rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-2 right-2 bg-gray-800 text-white px-3 py-1 rounded-full text-sm hover:bg-red-600 transition"
                onClick={() => setIsPopupOpen(false)}
              >
                ✕
              </button>
              <img
                src={mainImage}
                alt="Zoomed"
                className="w-full h-auto object-contain max-h-[90vh] mx-auto"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Detail;



