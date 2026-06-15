import React from "react";
import "./PlanetSection.css";
import { ArrowRight } from "lucide-react";

const PlanetSection = () => {
  return (
    <section className="planet-section">

      {/* ROUND LINES */}

      <div className="circle-line line-one"></div>
      <div className="circle-line line-two"></div>

      {/* MAIN CONTENT */}

      <div className="planet-container">

        {/* LEFT IMAGE */}

        <div className="planet-image">

          <img
            src="/planet1.jpg"
            alt="planet"
          />

        </div>

        {/* RIGHT CONTENT */}

        <div className="planet-content">

          <h2>
            Empowering
            <br />
            communities.
            <br />
            Preserving the planet.
          </h2>

          <p>
            WAAREE’S ESG and CSR initiatives
            are creating real-world impact by
            empowering communities,
            preserving resources, and shaping
            a sustainable future.
          </p>

          {/* BUTTONS */}

          <div className="planet-buttons">

            <button className="green-btn">

              <span>
                <ArrowRight size={18} />
              </span>

              Learn About ESG

            </button>

            <button className="green-btn">

              <span>
                <ArrowRight size={18} />
              </span>

              Learn About CSR

            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default PlanetSection;