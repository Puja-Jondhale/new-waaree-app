import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
  <div className="footer-top">

    <div className="footer-company">
      <img src="/logo.png" alt="Waaree" className="footer-logo" />

      <div className="footer-info">
        <h3>Registered Address</h3>
        <p>
          602, 6th Floor, Western Edge - I, off
          Western Express Highway, Borivali
          (East), Mumbai - 400066.
        </p>
      </div>

      <div className="footer-info">
        <h3>Corporate Office</h3>
        <p>
          Commerz 2, 11th Floor, Oberoi Garden
          City, International Business Park,
          Yashodham, Goregaon, Mumbai,
          Maharashtra 400063
        </p>

        <p>CIN : L29248MH1990PLC059463</p>
      </div>

      <div className="footer-info">
        <h3>Contact Us</h3>
        <p>Toll Free - 1800-2121-321</p>
        <p>Email - waaree@waaree.com</p>
      </div>
    </div>

    <div className="footer-column">
      <h4>Company</h4>
      <a href="/">Leadership</a>
      <a href="/">Awards & Recognitions</a>
      <a href="/">About Us</a>
      <a href="/">Waaree India Foundation</a>
    </div>

    <div className="footer-column">
      <h4>Group Business</h4>
      <a href="/">Waaree RTL</a>
      <a href="/">Waaree TECH</a>
      <a href="/">Waaree CES</a>
      <a href="/">Waaree Solar Americas</a>
      <a href="/">Indosolar</a>
      <a href="/">Waaree Transpower</a>
    </div>

    <div className="footer-column">
      <h4>Resource</h4>
      <a href="/">Media</a>
      <a href="/">Blogs</a>
      <a href="/">Events</a>
      <a href="/">Case Study</a>
      <a href="/">Download Center</a>
      <a href="/">Saving Calculator</a>
    </div>

    <div className="footer-column">
      <h4>Contact</h4>
      <a href="/">Contact us</a>
      <a href="/">Customer Service</a>
      <a href="/">Terms of use</a>
      <a href="/">Privacy policy</a>
    </div>

    <div className="footer-column">
      <h4>Quick Links</h4>
      <a href="/">Careers</a>
      <a href="/">Store Locator</a>
      <a href="/">Press Release</a>
      <a href="/">Waaree Prime+</a>
      <a href="/">Waaree Expert</a>
      <a href="/">CSR</a>
      <a href="/">ESG</a>
    </div>

  </div>

  <div className="footer-bottom">

    <div className="social-area">
      <span>Follow us on</span>

      <div className="social-icons">
        <FaYoutube />
        <FaInstagram />
        <FaLinkedinIn />
        <FaFacebookF />
        <FaTwitter />
      </div>
    </div>

    <div className="copyright">
      Copyright © 2026 Waaree Energies Ltd.
      All Rights Reserved.
    </div>

  </div>
</footer>
  );
};

export default Footer;