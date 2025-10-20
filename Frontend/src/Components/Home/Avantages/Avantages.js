import React from 'react';
import { FaShippingFast, FaTachometerAlt, FaStar, FaDollarSign } from 'react-icons/fa';

const Avantages = () => {
  const avantages = [
    {
      name: 'Qualité Supérieure',
      description: 'Matériaux et performances d\'exception.',
      icon: <FaStar className="text-4xl text-[#0F2A48]" />,
    },
    {
      name: 'Installation Rapide',
      description: 'Mise en place efficace de vos équipements.',
      icon: <FaTachometerAlt className="text-4xl text-[#0F2A48]" />,
    },
    {
      name: 'Livraison Nationale',
      description: 'Partout au Maroc, livraison rapide et sécurisée.',
      icon: <FaShippingFast className="text-4xl text-[#0F2A48]" />,
    },
    {
      name: 'Prix Compétitifs',
      description: 'Le meilleur rapport qualité-prix sur le marché.',
      icon: <FaDollarSign className="text-4xl text-[#0F2A48]" />,
    },
  ];

  return (
    <div data-aos="zoom-in" className=" py-5 ">
      <div className="container px-16">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-2">Pourquoi nous choisir ?</h2>
        <p className="text-center text-gray-600 mb-12">Nos engagements pour vous offrir le meilleur service.</p>

        <div data-aos="zoom-in" className="flex flex-col  lg:flex-row justify-between items-start lg:items-center gap-8">
          {avantages.map((avantage, index) => (
            <div 
              key={index} 
              className="w-full lg:w-1/4 p-4 flex flex-col items-center text-center"
            >
              <div className="mb-4">{avantage.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{avantage.name}</h3>
              <p className="text-gray-600 text-sm">{avantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    
  );
};

export default Avantages;
