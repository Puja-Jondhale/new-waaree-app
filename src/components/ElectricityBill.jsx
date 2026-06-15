import React from "react";
import "./ElectricityBill.css";
import { ArrowRight } from "lucide-react";

const ElectricityBill = () => {
  return (
    <section className="electricity-section">

      {/* BACKGROUND LINES */}

      <div className="curve-line line-one"></div>
      <div className="curve-line line-two"></div>

      {/* CARD */}

      <div className="electricity-card">

        {/* IMAGE */}

        <img
          src="/calculator.jpg"
          alt="calculator"
          className="electricity-image"
        />

        {/* DARK OVERLAY */}

        <div className="overlay"></div>

        {/* CONTENT */}

        <div className="electricity-content">

          <h2>
            Higher electricity bill?
            <br />
            Know your saving
            <br />
            potential
          </h2>

          <button className="saving-btn">

            <span>
              <ArrowRight size={18} />
            </span>

            Calculate Your Savings

          </button>

        </div>

      </div>

    </section>
  );
};

export default ElectricityBill;