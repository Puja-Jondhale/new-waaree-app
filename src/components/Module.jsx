import React from "react";
import "./Module.css";
import {
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const Module = () => {
  return (
    <section className="module-section">

      {/* CURVE BACKGROUND */}
      <div className="circle-one"></div>
      <div className="circle-two"></div>

      {/* SIDE IMAGES */}
      <img
        src="/solar-1.webp"
        alt="solar"
        className="module-img img-1"
      />

      <img
        src="/solar-2.webp"
        alt="solar"
        className="module-img img-2"
      />

      <img
        src="/solar-3.webp"
        alt="solar"
        className="module-img img-3"
      />

      <img
        src="/solar-4.webp"
        alt="solar"
        className="module-img img-4"
      />

      {/* CONTENT */}
      <div className="module-content">

        <h3>
          Waaree Energies Ltd., India’s largest PV module &
          solar cell manufacturer, leads in renewable
          transformation with cutting-edge technology &
          comprehensive solutions.
        </h3>

        {/* MODULE CARDS */}
        <div className="module-cards-wrapper">

          {/* LEFT ARROW */}
          <button className="module-arrow">
            <ArrowLeft size={22} />
          </button>

          {/* CARD 1 */}
          <div className="module-card">

            <img src="/c1.png" alt="icon" />

            <h3>Solar Modules</h3>

          </div>

          {/* CARD 2 */}
          <div className="module-card">

            <img src="/c2.png" alt="icon" />

            <h3>Inverters</h3>

          </div>

          {/* CARD 3 */}
          <div className="module-card">

            <img src="/c3.png" alt="icon" />

            <h3>Turnkey EPC</h3>

          </div>

          {/* CARD 4 */}
          <div className="module-card">

            <img src="/c4.png" alt="icon" />

            <h3>
              Green
              <br />
              Hydrogen
            </h3>

          </div>

          {/* RIGHT ARROW */}
          <button className="module-arrow">
            <ArrowRight size={22} />
          </button>

        </div>

        {/* BUTTON */}
        <button className="know-btn">

          <span className="btn-icon">
            <ArrowRight size={18} />
          </span>

          Know More

        </button>

      </div>

    </section>
  );
};

export default Module;