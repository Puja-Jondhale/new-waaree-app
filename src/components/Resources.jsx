import React from "react";
import "./Resources.css";

const resources = [
  {
    image: "/R1.png",
    category: "Blog",
    title:
      "Solar Subsidy in Uttar Pradesh: Eligibility, Benefits & How to Apply",
    date: "24 May, 2026",
  },
  {
    image: "/R2.png",
    category: "Press Release",
    title:
      "Waaree Solar Panels Named Among the World's Most Reliable...",
    date: "27 May, 2026",
  },
  {
    image: "/R3.webp",
    category: "Whitepaper",
    title:
      "Heterojunction Technology: The Technological Way Ahead for Sol...",
    date: "30 Jul, 2025",
  },
  {
    image: "/R4.png",
    category: "Event",
    title:
      "CII: Fourth Edition of CII Smart Metering Conference 2026",
    date: "06 May, 2026",
  },
];

function Resources() {
  return (
    <section className="resources">
      <div className="resources-container">
        <div className="resources-top">
          <h2>Resources</h2>

          <div className="resources-actions">
            <select>
              <option>All Resources</option>
              <option>Blog</option>
              <option>Whitepaper</option>
              <option>Press Release</option>
              <option>Event</option>
            </select>

            <button className="view-btn">
              <span>➜</span>
              View All Resources
            </button>
          </div>
        </div>

        <div className="resources-grid">
          {resources.map((item, index) => (
            <div className="resource-card" key={index}>
              <img src={item.image} alt="" />

              <h4>{item.category}</h4>

              <h3>{item.title}</h3>

              <p>{item.date}</p>

              <button className="read-btn">
                <span>➜</span>
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resources;