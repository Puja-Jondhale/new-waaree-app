import React from "react";
import "./ManufacturingExcellence.css";

const ManufacturingExcellence = () => {
  return (
    <section className="manufacturing-section">
      <div className="video-container">
        <video
          className="innovation-video"
          autoPlay
          muted
          loop
          playsInline
          controls
        >
          <source
            src="/innovation.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="top-heading">
        <h1>Innovation Focused</h1>
        <h2>Manufacturing Excellence</h2>
      </div>

  {/* manufacturing-container */}
      {/* CONTENT AREA */}

      <div className="manufacturing-container">

        {/* LEFT TEXT */}

        <div className="manufacturing-box">

          <p>
            Innovation is the cornerstone of
            WAAREE’S clean energy leadership,
            driving its pursuit of more
            innovative, efficient technologies
            for a sustainable future.
          </p>

          <p>
            With world-class manufacturing
            facilities and automated
            production lines, WAAREE delivers
            high-performance solar modules,
            inverters & energy storage
            systems.
          </p>

          <p>
            We lead with performance &
            innovation by enhancing light
            intake using High Transmission
            Anti-Reflective Front Glass
            (HTAR) coated glass, an extended
            junction box length for wiring
            flexibility, & white masking
            sheet to reflect light that would
            otherwise be lost.
          </p>

        </div>

        {/* RIGHT TEXT */}

        <div className="manufacturing-box">

          <p>
            Our in-house NABL-accredited labs
            ensure rigorous quality testing &
            product reliability, while
            continuous R&D investment fuels
            breakthroughs in efficiency,
            durability, & smart energy
            integration.
          </p>

          <p>
            From concept to execution,
            Waaree sets the benchmark for
            excellence through advanced
            engineering practices,
            sustainability-driven innovation,
            and precision manufacturing
            processes.
          </p>

          <p>
            Every product undergoes detailed
            inspection and testing to ensure
            maximum performance, long-term
            durability, and seamless
            integration into modern clean
            energy ecosystems.
          </p>

        </div>

      </div>

    </section>
  );
};

export default ManufacturingExcellence;