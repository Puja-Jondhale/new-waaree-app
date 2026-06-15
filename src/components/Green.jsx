import React from "react";
import "./Green.css";

const Green = () => {
  return (
    <section className="green-page">
      <div className="green-overlay"></div>

      <div className="green-content">
        <h1>Let’s go green</h1>

        <form className="green-form">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />

          <input type="text" placeholder="Contact Number" />
          <input type="text" placeholder="Pincode" />

          <select>
            <option>Enquiry About</option>
            <option>Solar Panels</option>
            <option>Solar Rooftop</option>
            <option>Solar Solutions</option>
          </select>

          <input type="text" placeholder="Details of Enquiry" />
        </form>

        <div className="privacy-section">
          <input type="checkbox" id="agree" />
          <label htmlFor="agree">
            I confirm that I have read and agree to the
            <span> Privacy Policy</span>
          </label>
        </div>

        <button className="callback-btn">
          <span>➜</span>
          Request A Call Back
        </button>
      </div>
    </section>
  );
};

export default Green;