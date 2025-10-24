import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-page">
      <h2>Contact Us</h2>

      <div className="contact-container">
        <div className="contact-details">
          <h3>Get in Touch</h3>
          <p>
            <strong>Vagarious Solutions Pvt. Ltd</strong>
          </p>
          <p>2nd Floor, Spline Arcade,<br />
            Ayyappa Society Main Rd,<br />
            Sri Sai Nagar, Madhapur,<br />
            Hyderabad, Telangana - 500081
          </p>
          <p><strong>Email:</strong> info@vagarioussolutions.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="map-container">
          <iframe
            title="Vagarious Solutions Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.342423968585!2d78.38562217385527!3d17.44755870116059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91a89aa50f9b%3A0xa1e15a93445c7f85!2sVagarious%20Solutions%20Pvt.Ltd!5e0!3m2!1sen!2sin!4v1709986629796!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;
