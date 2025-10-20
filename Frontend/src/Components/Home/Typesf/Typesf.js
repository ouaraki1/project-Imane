import React from 'react';
import {Link} from 'react-router-dom';


// --- Assets Placeholders (Replace with your actual paths) ---
const KIOSK_IMAGE_URL = './Assets/types/borne_tactile.png'; 
const TOTEM_IMAGE_URL = './Assets/types/totem2.png';

const InteractiveDisplays = () => {
    return (
        // Main container
        <div className=" bg-[#EEF0F0] p-4 sm:p-10 lg:p-16">
            
            {/* Horizontal Container for the two cards */}
            <div className="flex flex-col lg:flex-row gap-10 max-w-7xl mx-auto">

                {/* --- 1. Borne Tactile (Interactive Kiosk) Card --- */}
                <div data-aos="zoom-in" className="flex-1 bg-[#EEF0F0]  rounded-xl overflow-hidden transform hover:scale-[1.01] transition duration-300">
                    <div className="flex flex-col md:flex-row min-h-[350px]">
                        
                        {/* 1. IMAGE BLOCK - Changed to md:w-1/2 (50% of card width) and reduced p-4 */}
                        <div className="md:w-1/2 relative bg-[#0F2A48]/80 flex items-center justify-center p-4"> 
                            {/* Abstract Shape Background */}
                            
                            {/* Kiosk Image - object-contain keeps aspect ratio, but fills space better with reduced padding */}
                            <div className="relative z-10 w-full h-full">
                                <img
                                    src={KIOSK_IMAGE_URL}
                                    alt="Borne Tactile (Interactive Kiosk)"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </div>

                        {/* 2. Content Block - Reduced to md:w-1/2 (50% of card width) */}
                        <div className="md:w-1/2 p-8 flex flex-col justify-between">
                            <div>
                                <div className="w-20 h-1 bg-[#f77f00] rounded-full mb-4" />
                                <h3 className="text-2xl font-extrabold text-[#0F2A48] mb-2 leading-tight">
                                    BORNE TACTILE :
                                    <span className="block text-[#f77f00] text-xl font-semibold"> L'interaction au bout des doigts</span>
                                </h3>
                                <p className="text-base text-gray-700 italic mt-4">
                                    Simplifiez l'accès à l'information et aux services. Nos bornes transforment l'attente en **engagement interactif** et intuitif.
                                </p>
                            </div>
                            <Link to="ContactForm" className="mt-8 self-start px-6 py-3 bg-[#f77f00] text-white font-bold uppercase rounded-md shadow-lg hover:bg-[#d96c00] transition duration-300">
                                        Demander un Devis
                                    </Link>
                        </div>
                    </div>
                </div>

                {/* --- 2. Totem (Digital Totem) Card --- */}
                <div data-aos="zoom-in" className="flex-1 bg-[#EEF0F0]  rounded-xl overflow-hidden transform hover:scale-[1.01] transition duration-300">
                    <div className="flex flex-col md:flex-row-reverse min-h-[350px]"> 
                        
                        {/* 1. IMAGE BLOCK - Changed to md:w-1/2 (50% of card width) and reduced p-4 */}
                        <div className="md:w-1/2 relative bg-[#0F2A48]/80 flex items-center justify-center p-4">
                            {/* Abstract Shape Background */}
                            
                            {/* Totem Image - object-contain keeps aspect ratio, but fills space better with reduced padding */}
                            <div className="relative z-10 w-full h-full">
                                <img
                                    src={TOTEM_IMAGE_URL}
                                    alt="Totem Numérique (Digital Totem)"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </div>

                        {/* 2. Content Block - Reduced to md:w-1/2 (50% of card width) */}
                        <div className="md:w-1/2 p-8 flex flex-col justify-between">
                            <div>
                                <div className="w-20 h-1 bg-[#f77f00] rounded-full mb-4" />
                                <h3 className="text-2xl font-extrabold text-[#0F2A48] mb-2 leading-tight">
                                    TOTEM :
                                    <span className="block text-[#f77f00] text-xl font-semibold"> Visibilité maximale, impact immédiat</span>
                                </h3>
                                <p className="text-base text-gray-700 italic mt-4">
                                    Le support d'affichage par excellence pour **capter le regard** et guider vos clients dans les espaces publics ou commerciaux.
                                </p>
                            </div>
                            <Link to="ContactForm" className="mt-8 self-start px-6 py-3 bg-[#f77f00] text-white font-bold uppercase rounded-md shadow-lg hover:bg-[#d96c00] transition duration-300">
            Demander un Devis
        </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InteractiveDisplays;