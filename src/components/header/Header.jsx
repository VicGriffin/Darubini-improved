"use client"

import { useState } from "react"
import logo from "../../assets/logo2.png"
import "./header.css"
import { FaLocationDot } from "react-icons/fa6"
import { FaMailBulk } from "react-icons/fa"
import { IoMdCall } from "react-icons/io"
import { Link } from "react-router-dom"

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <header>
        <div className="contact-header-info">
          <div className="vitu">
            <p>DARUBINI AFRICA</p>
          </div>
          <div className="info-info">
            <Link to="/contact" title="Contact us by phone">
              <h4 aria-label="Call us">
                <IoMdCall />
              </h4>
            </Link>
            <Link to="/contact" title="Send us an email">
              <h4 aria-label="Email us">
                <FaMailBulk />
              </h4>
            </Link>
            <Link to="/contact" title="Our location">
              <h4 aria-label="Find us">
                <FaLocationDot />
              </h4>
            </Link>
          </div>
        </div>

        <div className="header-container">
          <img src={logo || "/placeholder.svg"} alt="Darubini ya Afya Logo" className="logo" />
          <h1>Darubini ya Afya</h1>
          <nav>
            <ul>
              <li>
                <Link to="/home">Home</Link>
              </li>
              <li>
                <Link to="/updates">Updates</Link>
              </li>
              <li>
                <Link to="/enrol">Enroll ↗</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Header
