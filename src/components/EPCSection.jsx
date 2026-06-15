import React from "react";
import "./EPCSection.css";
import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const EPCSection = () => {
  return (
    <section className="epc-section">

      {/* ROUND LINES */}

      <div className="circle-line line-1"></div>
      <div className="circle-line line-2"></div>

      {/* TITLE */}

      <h2 className="epc-title">
        Solutions for every stage of energy transition
      </h2>

      {/* IMAGE AREA */}

      <div className="epc-image-wrapper">

        {/* SIDE BLUR IMAGES */}

        <img
          src="/EPC.webp"
          alt="solar"
          className="blur-img left-img"
        />

        <img
          src="/EPC.webp"
          alt="solar"
          className="blur-img right-img"
        />

        {/* MAIN IMAGE */}

        <div className="main-circle">

          <img
            src="/EPC.webp"
            alt="epc"
          />

        </div>

      </div>

      {/* CONTENT */}

      <div className="epc-content">

        <h3>
          Engineering, Procurement, &
          Construction Services (EPC)
        </h3>

        <p>
          Execute large-scale solar projects
          confidently with our precise,
          high-performance, & reliable EPC
          services.
        </p>

      </div>

      {/* ARROW BUTTONS */}

      <div className="epc-arrows">

        <button>
          <ArrowLeft size={34} />
        </button>

        <button>
          <ArrowRight size={34} />
        </button>

      </div>

    </section>
  );
};

export default EPCSection;