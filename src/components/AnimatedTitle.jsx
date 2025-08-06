import React, { useEffect, useState } from 'react';
import './animatedTitle.css';

const getRandomColor = () => {
  const colors = ['#e74c3c', '#8e44ad', '#3498db', '#16a085', '#f39c12', '#e67e22', '#1abc9c'];
  return colors[Math.floor(Math.random() * colors.length)];
};

const AnimatedTitle = ({ text = 'Welcome to BookLibrary' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [colors, setColors] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % text.length);
      setColors(prev => {
        const newColors = [...prev];
        newColors[(activeIndex + 1) % text.length] = getRandomColor();
        return newColors;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeIndex, text.length]);

let globalCharIndex = 0;

return (
  <h1 className="animated-title">
    {text.split(' ').map((word, wordIndex) => (
      <span key={wordIndex} className="word-wrapper">
        {word.split('').map((char, i) => {
          const currentIndex = globalCharIndex++;
          const isActive = currentIndex === activeIndex;
          return (
            <span
              key={currentIndex}
              className={`letter ${isActive ? 'bounce' : ''}`}
              style={{ color: isActive ? colors[currentIndex] || getRandomColor() : 'black' }}
            >
              {char}
            </span>
          );
        })}
        {/* Add space after word */}
        <span className="letter space">&nbsp;</span>
      </span>
    ))}
  </h1>
);

};

export default AnimatedTitle;
// The AnimatedTitle component displays a title with animated bouncing letters.