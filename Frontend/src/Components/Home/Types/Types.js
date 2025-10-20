import React from 'react';
import {Link} from 'react-router-dom';


const Types = () => {
  const CHAIR_IMAGE_URL = './Assets/Backgrounds/bd.png'; 

  return (
    <>
    <div data-aos="zoom-in"  className=" bg-[#EEF0F0] flex items-center justify-center ">
      {/* Conteneur de la carte/section: utilise une disposition flex pour l'alignement */}
      <div className=" bg-[#EEF0F0] flex flex-col lg:flex-row overflow-hidden rounded-lg">
        {/* Bloc Gauche - Image: Fond vert foncé (simulé par emerald-800) avec le carré de la chaise */}
        <div className="relative flex-1 p-8 md:p-12 bg-[#0F2A48]/80 flex items-center justify-center">
          {/* Bloc de couleur (vert plus clair, simule la forme rectangulaire derrière la chaise) */}
          <div className="absolute top-0 left-0 w-3/4 h-full bg-[#0F2A48]/70 opacity-80 z-0 transform -translate-x-1/4 -translate-y-1/4 rounded-br-full" />
          {/* Image de la chaise - positionnée pour correspondre au design */}
          <div className="relative z-10 w-full h-96">
            <img
              src={CHAIR_IMAGE_URL}
              alt="Chaise personnalisée jaune moutarde"
              className="w-full h-full object-cover shadow-2xl"
            />
          </div>
        </div>

        {/* Bloc Droit - Contenu Textuel: Fond beige (gray-50) */}
        <div className="flex-1  p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
            
            {/* Forme abstraite (cercle noir partiel) */}
            <div className=" mr-4 w-20 h-1 border-4 border-black rounded-full opacity-50 transform translate-x-1/2 -translate-y-1/2" />
          
            <h1 className="text-xl md:text-xl lg:text-3xl font-extrabold text-[#0F2A48] leading-tight mb-4">
                ÉCRANS GÉANTS :
                <span className="block text-[#f77f00] "> AMPLIFIEZ VOTRE IMPACT VISUEL</span>
            </h1>

            {/* Texte descriptif "lorem ipsum" */}
            <p className="text-sm text-gray-700 max-w-md italic mt-6">
Ne regardez plus, vivez l'image. Ils ne sont pas juste grands ; ils redéfinissent l'immersion pour l'affichage professionnel, le commerce ou le spectacle.
              </p>
              <Link to="ContactForm" className="mt-8 self-start px-6 py-3 bg-[#f77f00] text-white font-bold uppercase rounded-md shadow-lg hover:bg-[#d96c00] transition duration-300">
            Demander un Devis
        </Link>
        </div>

      </div>
      
    </div>
    </>
  );
};

export default Types;