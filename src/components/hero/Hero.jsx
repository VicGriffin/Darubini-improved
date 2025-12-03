import React from 'react';
import './hero.css';
import { useNavigate } from 'react-router-dom';

function Hero() {   
  const navigate = useNavigate();

  const getStarted = () => {
    navigate('/'); 
  };

  return (
    <>
      <section id="home" className="banner">
        <div className="banner-content">
          <h2>Welcome to Darubini ya Afya</h2>
          <p>Your Resource for Public Health Programs and Information</p>
          <div className="button-hero">
            {/* <button onClick={getStarted}>Get Started</button> */}
          </div>            
        </div>
      </section>
    </>
  );
}

export default Hero;
