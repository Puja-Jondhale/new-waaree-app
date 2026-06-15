import React from "react";
import "./Hero.css";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="hero-left">
          <h2>
            Accelerating Global
            <br />
            Energy Transition
          </h2>

          <p>
            Cleaner, brighter future, one Renewable Energy solution at a time.
          </p>

          <button className="hero-btn">
            <span className="hero-arrow">
              <ArrowRight size={20} />
            </span>
            Explore More
          </button>
        </div>

        <div className="hero-right">
          <div className="circle-ring ring1"></div>
          <div className="circle-ring ring2"></div>
          <img
            src="/earth.webp"
            alt="hero"
            className="hero-img"
          />
        </div>

      </div>

      {/* STATS SECTION */}

      <div className="hero-stats">

        <div className="hero-stat-item">
          <img src="/icon-1.svg" alt="Solar Module" />

          <div className="stat-content">
            <h3>22.3 GW</h3>
            <p>
              Solar Module Manufacturing
              capacity globally
            </p>
          </div>
        </div>

        <div className="hero-stat-item">
          <img src="/icon-2.svg" alt="Solar Cell" />

          <div className="stat-content">
            <h3>5.4 GW</h3>
            <p>
              Solar Cell Manufacturing
            </p>
          </div>
        </div>

        <div className="hero-stat-item">
          <img src="/icon-3.svg" alt="Countries" />

          <div className="stat-content">
            <h3>24+</h3>
            <p>
              Countries modules supplied
            </p>
          </div>
        </div>

        <div className="hero-stat-item">
          <img src="/icon-4.svg" alt="Innovation" />

          <div className="stat-content">
            <h3>35+</h3>
            <p>
              Years of innovation leadership
            </p>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;