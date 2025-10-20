import React from 'react';
import { Link } from "react-router-dom";
import { BsFillTelephoneFill } from "react-icons/bs";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail } from "react-icons/md";

const Contact = () => {
  // Your Google Maps embed URL from the iframe code you provided
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1669.4840643961368!2d-6.869829434989772!3d33.986814294079906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2sma!4v1760176528559!5m2!1sfr!2sma";
  
  return (
    <>
        <div className='flex flex-col items-center py-16 px-4 relative overflow-hidden'> 
      <iframe
        src={mapEmbedUrl}
        className="absolute inset-0 w-full h-full" // Use inset-0, w-full, h-full to cover the container
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        // Adjust the map height if you need more vertical space, 
        // but 'py-16' on the parent div handles this for the content
        referrerPolicy="no-referrer-when-downgrade"
        title="Our Location Map"
      ></iframe>
      
      {/* 2. Overlay - Sits on top of the map (z-20 implicitly higher than map) */}
      {/* Increased opacity slightly for better text readability */}
      <div className="absolute inset-0 bg-white/50"></div> 
      
      {/* 3. Contact Content - Sits on top of the overlay (z-10 ensures it's readable) */}
      <div className='relative z-10 flex flex-col md:flex-row justify-between items-center w-full max-w-4xl'>
        <div className='text-center md:text-left mb-8 md:mb-0'>
          <h3 className='text-3xl font-bold text-[#3D4F65] '>Votre Vision, Notre Expertise:</h3>
          <p className='text-gray-800 mt-2 font-medium'>Contactez-nous dès aujourd'hui pour toute question ou demande de devis</p>
          <Link 
            to="/ContactForm" 
            className="mt-6 px-8 py-3 bg-[#0F2A48] text-white font-semibold rounded-full border border-gray-800 over:text-[#0F2A48] hover:bg-gray-400  hover:transition-colors duration-300 transform hover:scale-105 inline-block">
            Contactez-nous
          </Link>
        </div>
        
        {/* Section des informations à droite */}
        <div className='flex flex-col space-y-4 items-start'>
          <div className='flex items-center space-x-4'>
            <div className='p-3 rounded-full bg-gray-200 border border-[#3D4F65]'>
              <BsFillTelephoneFill className='text-[#3D4F65] text-xl' />
            </div>
            {/* Changed text color to ensure readability against the light overlay */}
            <p className='text-gray-800 font-semibold'>0537216507</p>
          </div>
          <div className='flex items-center space-x-4'>
            <div className='p-3 rounded-full bg-gray-200 border border-[#3D4F65]'>
              <MdEmail className='text-[#3D4F65] text-xl' />
            </div>
            <p className='text-gray-800 font-semibold'>Contact@elysium.com</p>
          </div>
          <div className='flex items-center space-x-4'>
            <div className='p-3 rounded-full bg-gray-200 border border-[#3D4F65]'>
              <IoLogoWhatsapp className='text-[#3D4F65] text-xl' />
            </div>
            <p className='text-gray-800 font-semibold'>+2126-12216507</p>
          </div>
          
        </div>
      </div>
    </div>
    </>

  );
};

export default Contact;