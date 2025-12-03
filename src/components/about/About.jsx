import React from 'react'
import about from '../../assets/about.jpeg'
import './about.css'

function About() {
  return (
    <>
    <section id="about">
          <img src={about} alt="" class="about-image"/>
            <div className="about-info">
            <h2>About Us</h2>
            <p>At Darubini ya Afya, we are committed to improving the health and well-being of communities across Kenya. Our name, which translates to "telescope of Health," reflects our dedication to being a source of knowledge, support, and solutions for a healthier population.We believe that everyone deserves access to quality healthcare and a healthy environment. Our organization is driven by a passion for making a positive impact on people's lives. We strive to empower individuals and communities to take charge of their health through education, prevention, and early intervention.</p>
            </div>
    </section>
    </>
  )
}

export default About
