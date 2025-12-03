import React from 'react';
import { IoMdCall } from "react-icons/io";
import { MdOutlineMail } from 'react-icons/md';
import './contact.css';

function Contact() {
  return (
    <section id='contact'>
      <h2>Contact Us</h2>
      <div className="available">
        <h3>Available Every Day of the Week</h3>
        <p>Working hours are 8 a.m. to 5 p.m. every day</p>
      </div>

      <div className="container1">
        <div className="row">
          <div className="contact-info">
            <div className="contact-info-item">
              <div className="contact-info-icon">
                {/* <FaAddressBook /> */}
              </div>
              <div className="contact-info-content">
                <h4>Address</h4>
                <p>
                  00100 Nairobi Kenya,
                  <br /> Tom Mboya Street,
                  <br /> 00344
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
              <IoMdCall/>
              </div>
              <div className="contact-info-content">
                <h4>Phone</h4>
                <p>+254</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MdOutlineMail />
              </div>
              <div className="contact-info-content">
                <h4>Email</h4>
                <p>@gmail.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                {/* <FaInstagram /> */}
              </div>
              <div className="contact-info-content">
                <h4>Instagram</h4>
                <p>@254</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p>If you have any questions or need more information, please contact us.</p>
      <form id='contact-form'>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="message">Message:</label>
        <textarea id="message" name="message" required />

        <button type="submit">Submit</button>
      </form>
      <h3>Our Location</h3>
      <div className="contact-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8170711365874!2d36.82251487477744!3d-1.2836340987041666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1129d3e9e4a7%3A0xd7a2234ccaf4740e!2sTom%20Mboya%20St%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1717828864273!5m2!1sen!2ske"
          width="650"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}

export default Contact;
