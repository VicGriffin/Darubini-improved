import { Link } from "react-router-dom"
import waste from "../../assets/programs/waste.jpeg"
import climate from "../../assets/programs/climate.jpeg"
import food from "../../assets/programs/food.jpeg"
import maternity from "../../assets/programs/maternity.jpeg"
import water from "../../assets/programs/water.jpeg"
import mental from "../../assets/programs/mental.jpeg"
import "./programs.css"

function Programs() {
  const programs = [
    {
      title: "Waste Management",
      image: waste,
      alt: "waste management",
      description: "Learn about our waste management initiatives and resources.",
      link: "/waste-management",
    },
    {
      title: "WASH Programs and Resources",
      image: water,
      alt: "wash programs",
      description: "Discover our WASH (Water, Sanitation, and Hygiene) programs and their impact.",
      link: "/wash-programs",
    },
    {
      title: "Mental Health Programs",
      image: mental,
      alt: "mental health programs",
      description: "Explore our mental health programs and available resources.",
      link: "/mental",
    },
    {
      title: "Climate Change and Health",
      image: climate,
      alt: "climate change and health",
      description: "Understand the connection between climate change and public health.",
      link: "/climate",
    },
    {
      title: "Nutrition and Wellness",
      image: food,
      alt: "nutrition and wellness",
      description: "Access our resources for nutrition and overall wellness.",
      link: "/nutrition",
    },
    {
      title: "Maternal Health",
      image: maternity,
      alt: "maternal health",
      description: "Support and resources for maternal health and well-being.",
      link: "/maternal",
    },
  ]

  return (
    <section className="programs-section">
      <h2>Our Programs</h2>
      <div id="programs">
        {programs.map((program, index) => (
          <div key={index} className="program">
            <img src={program.image || "/placeholder.svg"} alt={program.alt} />
            <h3>{program.title}</h3>
            <p>{program.description}</p>
            <Link to={program.link}>Learn More ↗</Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Programs
