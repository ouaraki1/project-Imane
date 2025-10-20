    import React, { useState } from 'react';
    import { motion } from 'framer-motion';
    import './Applications.css'; // You'll need this for basic styling

    // --- Card Data and Configuration ---

    // This controls the visual spacing between cards when they are pushed away from the center.
    const CARD_SPACING = 250; 

    // Sample data for your carousel items
    const cardData = [
    { id: 1, title: "Entreprises & Vitrines", src: "./Assets/Application/entreprise.jpg", color: '#F0F8FF' },
    { id: 2, title: "Centres commerciaux", src: "./Assets/Application/centre_commerciale.jpg", color: '#FF5733' },
    { id: 3, title: "Evenements et concerts", src: "./Assets/Application/concert.jpg", color: '#DAF7A6' },
    { id: 4, title: "Hotels et Restaurant", src: "./Assets/Application/restau.jpg", color: '#581845' },
    { id: 5, title: "paneaux publicitaire", src: "./Assets/Application/pub.jpg", color: '#FFC300' },
    ];

    // --- The Component ---

    const Services = () => {
    // State to track which card is currently centered. We start with the middle card (index 2).
    const [activeIndex, setActiveIndex] = useState(2); 

    // Function to calculate the position and scale for a given card index
    const getCardStyle = (index) => {
        // Difference between the current card and the active (centered) card
        const diff = index - activeIndex;

        // The scale of the card. The further away it is, the smaller it gets.
        const scale = 1 - Math.abs(diff) * 0.2; 
        
        // The translation (movement on the X-axis).
        // The active card (diff=0) has x=0. Others are pushed by multiples of CARD_SPACING.
        const x = diff * CARD_SPACING; 

        // zIndex ensures the center card is visually on top of the others.
        const zIndex = cardData.length - Math.abs(diff);

        return { x, scale, zIndex };
    };

    return (
      <>
        <h2 data-aos="zoom-in"  className="text-4xl font-extrabold text-center text-gray-800 mb-2">Applications</h2>
        <p data-aos="zoom-in" className="text-center text-gray-600 ">Des écrans pour chaque lieu, chaque moment, chaque vision.</p>
      <div data-aos="zoom-in" className="carousel-container">
        <div className="carousel-track">
          {cardData.map((card, index) => {
            const { x, scale, zIndex } = getCardStyle(index);

            return (
              <motion.div
                key={card.id}
                className="carousel-card"
                onClick={() => setActiveIndex(index)}
                
                // Frame Motion's animation properties:
                animate={{ x, scale, zIndex }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                style={{ backgroundColor: card.color }}
              >
                {/* 1. Image component to take up the whole card.
                  2. Text component positioned absolutely over the image.
                */}
                <img src={card.src} alt={card.title} className="card-image" />
                
                {/* Text is placed as an overlay */}
                <p className="card-title-overlay">{card.title}</p> 

              </motion.div>
            );
          })}
        </div>
      </div>
      </>
    );
    };
export default Services;




