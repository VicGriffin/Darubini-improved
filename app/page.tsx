"use client"

// Import styles
import "../src/index.css"
import "../src/components/header/header.css"
import "../src/components/hero/hero.css"
import "../src/components/programs/programs.css"
import "../src/components/about/about.css"
import "../src/components/footer/footer.css"

// Import images
import logo from "../src/assets/logo2.png"
import aboutImage from "../src/assets/about.jpeg"
import wasteImg from "../src/assets/programs/waste.jpeg"
import waterImg from "../src/assets/programs/water.jpeg"
import mentalImg from "../src/assets/programs/mental.jpeg"
import climateImg from "../src/assets/programs/climate.jpeg"
import foodImg from "../src/assets/programs/food.jpeg"
import maternityImg from "../src/assets/programs/maternity.jpeg"
import backImage from "../src/assets/back3.jpeg"

export default function Home() {
  const programs = [
    {
      title: "Waste Management",
      image: wasteImg,
      alt: "waste management",
      description: "Learn about our waste management initiatives and resources.",
    },
    {
      title: "WASH Programs and Resources",
      image: waterImg,
      alt: "wash programs",
      description: "Discover our WASH (Water, Sanitation, and Hygiene) programs and their impact.",
    },
    {
      title: "Mental Health Programs",
      image: mentalImg,
      alt: "mental health programs",
      description: "Explore our mental health programs and available resources.",
    },
    {
      title: "Climate Change and Health",
      image: climateImg,
      alt: "climate change and health",
      description: "Understand the connection between climate change and public health.",
    },
    {
      title: "Nutrition and Wellness",
      image: foodImg,
      alt: "nutrition and wellness",
      description: "Access our resources for nutrition and overall wellness.",
    },
    {
      title: "Maternal Health",
      image: maternityImg,
      alt: "maternal health",
      description: "Support and resources for maternal health and well-being.",
    },
  ]

  return (
    <>
      {/* Header */}
      <header>
        <div className="contact-header-info">
          <div className="vitu">
            <p>DARUBINI AFRICA</p>
          </div>
          <div className="info-info">
            <a href="#contact" title="Contact us by phone">
              <h4 aria-label="Call us">📞</h4>
            </a>
            <a href="#contact" title="Send us an email">
              <h4 aria-label="Email us">📧</h4>
            </a>
            <a href="#contact" title="Our location">
              <h4 aria-label="Find us">📍</h4>
            </a>
          </div>
        </div>

        <div className="header-container">
          <img src={logo.src || logo} alt="Darubini ya Afya Logo" className="logo" />
          <h1>Darubini ya Afya</h1>
          <nav>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#updates">Updates</a>
              </li>
              <li>
                <a href="#enrol">Enroll ↗</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="banner"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 61, 52, 0.6), rgba(0, 61, 52, 0.4)), url(${backImage.src || backImage})`,
        }}
      >
        <div className="banner-content">
          <h2>Welcome to Darubini ya Afya</h2>
          <p>Your Resource for Public Health Programs and Information</p>
          <div className="button-hero">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Get Started</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <img src={aboutImage.src || aboutImage} alt="About Darubini ya Afya" className="about-image" />
        <div className="about-info">
          <h2>About Us</h2>
          <p>
            At Darubini ya Afya, we are committed to improving the health and well-being of communities across Kenya.
            Our name, which translates to "telescope of Health," reflects our dedication to being a source of knowledge,
            support, and solutions for a healthier population. We believe that everyone deserves access to quality
            healthcare and a healthy environment. Our organization is driven by a passion for making a positive impact
            on people's lives. We strive to empower individuals and communities to take charge of their health through
            education, prevention, and early intervention.
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="programs-section">
        <h2>Our Programs</h2>
        <div id="programs">
          {programs.map((program, index) => (
            <div key={index} className="program">
              <img src={program.image.src || program.image} alt={program.alt} />
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              <a href="#learn-more">Learn More ↗</a>
            </div>
          ))}
        </div>
      </section>

      {/* Online Programs Section */}
      <section id="updates" className="classes">
        <h2>Our Online Programs</h2>
      </section>

      {/* Footer */}
      <footer>
        <p>
          At Darubini ya Afya, we enhance community health in Kenya through education, prevention, and accessible,
          quality healthcare.
        </p>
        <p className="footer-para"></p>
      </footer>
    </>
  )
}
