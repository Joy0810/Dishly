import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import TiltedCard from './TiltedCard'; // <-- Import your new component

const AnimatedRecipeCard = ({ recipe }) => {
  return (
    // Each card is now a plain element so the parent grid controls layout
    <div style={{ width: '100%' }}>
      <RouterLink to={`/recipe/${recipe.id}`} style={{ textDecoration: 'none' }}>
        <TiltedCard
          imageSrc={recipe.image}
          altText={recipe.title}
          captionText={recipe.title}
          containerHeight="300px"
          containerWidth="100%"
          imageHeight="300px"
          imageWidth="100%"
          scaleOnHover={1.05}
          rotateAmplitude={8}
          showMobileWarning={false}
          showTooltip={true}
        />
      </RouterLink>
    </div>
  );
};

export default AnimatedRecipeCard;