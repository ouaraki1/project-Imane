import React from 'react';
import { motion, useTransform } from 'framer-motion';

// Configuration constants (Can be passed as props, but kept here for simplicity)
const CARD_SPACING = 250; 
const totalCards = 5; 

const CarouselCard = ({ card, index, scrollXProgress }) => {
  
  // Calculate the step for scroll progress (0 to 1) between cards
  const step = 1 / (totalCards - 1);
  
  // Define the input range for useTransform based on this card's position
  const inputRange = [
    Math.max(0, index * step - step), // Scroll progress when previous card is centered
    index * step,                     // Scroll progress when THIS card is centered
    Math.min(1, index * step + step)  // Scroll progress when next card is centered
  ];

  // Hooks called at the top level of this component (CORRECT)
  
  // Map scroll progress to X-Translation
  const x = useTransform(
    scrollXProgress,
    inputRange,
    [-CARD_SPACING, 0, CARD_SPACING] // Pushed Left, Centered, Pushed Right
  );

  // Map scroll progress to Scale (Size)
  const scale = useTransform(
    scrollXProgress,
    inputRange,
    [1 - 0.2, 1, 1 - 0.2] // Small, Large, Small
  );
  
  // Map scroll progress to zIndex (Depth Stacking)
  const zIndex = useTransform(
    scrollXProgress,
    inputRange,
    [totalCards - 1, totalCards, totalCards - 1] 
  );

  return (
    <motion.div
      key={card.id}
      className="carousel-card"
      // Apply motion values via the style prop
      style={{ 
        x, 
        scale, 
        zIndex, 
        backgroundColor: card.color 
      }}
    >
      <img src={card.src} alt={card.title} className="card-image" />
      <p className="card-title-overlay">{card.title}</p> 
    </motion.div>
  );
};

export default CarouselCard;