import React, { useState } from 'react';
import './hero.css';
import { useNavigate } from 'react-router-dom';

function Hero() {   
  const navigate = useNavigate();
  const [isHovering, setIsHovering] = useState(false);

  const getStarted = () => {
    navigate('/'); 
  };

  return (
    <>
      <section id="home" className="banner">
        {/* Animated accent elements */}
        <div className="banner-accent banner-accent-1"></div>
        <div className="banner-accent banner-accent-2"></div>
        <div className="banner-accent banner-accent-3"></div>

        <div className="banner-content">
          <h2>Welcome to Darubini ya Afya</h2>
          <p>Your Resource for Public Health Programs and Information</p>
          <div className="button-hero">
            <button 
              className="cta-button"
              onClick={getStarted}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              Explore Programs
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="scroll-indicator">
            <span>Scroll to explore</span>
            <div className="scroll-arrow">↓</div>
          </div>
        </div>            
      </section>
    </>
  );
}

export default Hero;
