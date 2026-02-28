import React, { useState } from 'react';

interface StarProps {
  top: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
}

const BackgroundStars: React.FC = () => {
  const [stars] = useState<StarProps[]>(() => 
    Array.from({ length: 50 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 5}s`,
    }))
  );

  return (
    <div className="stars-container">
      {stars.map((star, i) => (
        <div
          key={i}
          className="star animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDuration: star.duration,
            animationDelay: star.delay,
            boxShadow: '0 0 5px rgba(255, 255, 255, 0.5)',
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundStars;
