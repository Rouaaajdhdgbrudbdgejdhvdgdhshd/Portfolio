import React, { useState, useEffect } from 'react';
import { FaHandPaper } from 'react-icons/fa';
import './home.css';

const Data = () => {
  const [displayText, setDisplayText] = useState('');
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const originalText = "Lezzar Roua ";
  const [iteration, setIteration] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayText(prev => 
        originalText
          .split('')
          .map((char, index) => {
            if (index < iteration) return originalText[index];
            if (char === ' ') return ' ';
            return letters[Math.floor(Math.random() * letters.length)];
          }).join('')
      );

      setIteration(prev => {
        if (prev >= originalText.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1/3;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [iteration]);

  return (
    <div className="home__data">
      <h1 className="home__title">
        {displayText}
        <FaHandPaper className="home__hand" />
      </h1>
      <h3 className="home__subtitle">Welcome in my portfolio</h3>
      <p className="home__description">
        Passionate student & developer, aiming to build a strong career in software development.
      </p>
    </div>
  );
};

export default Data;

