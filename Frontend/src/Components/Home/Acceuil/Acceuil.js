import React from 'react'
import './Acceuil.css' // No longer needed
import 'tailwindcss/tailwind.css' // Assuming you have Tailwind set up
function Acceuil() {
  return (
    <>

      <div 
        className='relative  h-[60vh] md:h-[43vw] overflow-hidden m-2' 
        data-aos="zoom-in"
      >
        {/* The Image (Background) */}
        <img 
          alt='bg' 
          src='./Assets/Backgrounds/bbg.png' 
          className='w-full h-full object-cover rounded-2xl mx-auto'
        />

        {/* The Gradient Overlay */}
        <div 
          className='absolute inset-0 
                     bg-gradient-to-r 
                     from-black via-black/70 to-black/10 
                     rounded-2xl'
        ></div>

        {/* The Title Content */}
        <div 
          className='absolute top-1/2 -translate-y-1/2 
                     ml-5 sm:ml-8 md:ml-10
                     text-[#c6c4b1] 
                     font-bold 
                     z-10' // Increased z-index for the text 
        >
          <h1 className='text-3xl sm:text-4xl md:text-[2.9vw] mb-2'>
            Location Et Vente Des Écrans Led
          </h1>
          <h3 className='text-lg sm:text-xl md:text-[1.6vw]'>
            Brillez Plus Fort ! Voyez Plus Loin ....
          </h3>
        </div>
      </div>
    </>
  )
}

export default Acceuil;