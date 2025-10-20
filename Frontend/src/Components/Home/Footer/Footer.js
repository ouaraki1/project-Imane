import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <>
    <footer className="bg-[#0F2A48] text-white py-6 px-16">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0 md:space-x-8">
        <div data-aos="fade-up"  className="w-full md:w-1/3 text-center md:text-left">
          <img src='/Assets/Logo/ely_logo_light.png' alt='Totem led' className='h-12 mx-auto md:mx-0 mb-4' />
          <p className="text-gray-400 text-sm">
            Spécialiste en Solutions D'écrans LED, Totems et Bornes Tactiles Pour Propulser Votre Communication Visuelle.
          </p>
        </div>

        {/* Section Liens */}
        <div className="w-full md:w-1/3 text-center" data-aos="fade-up">
          <h3 className="text-xl font-bold mb-4">Explorez</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
            <li><Link to="/ProduitList" className="hover:text-white transition-colors">Produits</Link></li>
            <li><Link to="/ContactForm" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="w-full md:w-1/3 text-center md:text-right" data-aos="fade-up"> 
          <h3 className="text-xl font-bold mb-4">Suivez-nous</h3>
          <div className="flex justify-center md:justify-end space-x-4 mb-4 text-2xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <FaLinkedin />
            </a>
          </div>
          <p className="text-gray-400 text-sm">
            <i className="fas fa-envelope"></i> contact@elysium.ma
          </p>
        </div>
      </div>
      
      <div className="border-t border-gray-700 mt-8 pt-6 text-center">
        <p className="text-gray-500 text-sm">&copy; 2025 Elysium. Tous droits réservés.</p>
      </div>
    </footer>
    </>
  );
};

export default Footer;
