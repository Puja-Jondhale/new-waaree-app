import React, { useState } from "react";
import "./ProductApplication.css";
import {
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const productData = {
  title: "By Product",

  description:
    "Explore the full spectrum of solar power generation with WAAREE. From concept to commissioning, our end-to-end solutions empower you to build any type of solar plant efficiently, reliably, and viably.",

  cards: [
    {
      type: "big",
      image: "/p1.webp",
      title: "Ground Mounted Solar",
      text:
        "Large-scale, efficient solar power that maximises space utilisation",
    },

    {
      type: "small",
      image: "/p2.webp",
      title: "Rooftop Solar",
      text:
        "Make idle roof areas a smart source of clean and renewable energy.",
    },

    {
      type: "small",
      image: "/p3.webp",
      title: "Floating Solar",
      text:
        "Turn unused water bodies into a source of clean, renewable energy.",
    },
  ],
};

const applicationData = {
  title: "By Application",

  description:
    "Explore the full spectrum of solar power generation with WAAREE. From concept to commissioning, our end-to-end solutions empower you to build any type of solar plant efficiently, reliably, and viably.",

  cards: [
    {
      type: "big",
      image: "/a1.webp",
      title: "Residential Solar",
      text:
        "Empower homes with sustainable and affordable solar solutions.",
    },

    {
      type: "small",
      image: "/a2.webp",
      title: "Commercial Solar",
      text:
        "Smart solar systems designed for modern commercial infrastructure.",
    },

    {
      type: "small",
      image: "/a3.webp",
      title: "Industrial Solar",
      text:
        "Reliable solar energy systems built for industrial operations.",
    },
  ],
};

const ProductApplication = () => {
  const [activeTab, setActiveTab] =
    useState("product");

  const currentData =
    activeTab === "product"
      ? productData
      : applicationData;

  return (
    <section className="product-application">

      {/* TOP TITLE */}

      <div className="top-section">

        <h2>
          Smart energy solutions for every need,
          every scale
        </h2>

        {/* TABS */}

        <div className="tabs-wrapper">

          <div
            className={`tab ${
              activeTab === "product"
                ? "active-tab"
                : ""
            }`}
            onClick={() =>
              setActiveTab("product")
            }
          >
            By Product
          </div>

          <div className="center-image">

            <div className="circle-border"></div>

            <img
              src="/product.webp"
              alt="solar"
            />

          </div>

          <div
            className={`tab ${
              activeTab === "application"
                ? "active-tab"
                : ""
            }`}
            onClick={() =>
              setActiveTab("application")
            }
          >
            By Application
          </div>

        </div>

      </div>

      {/* MAIN SECTION */}

      <div className="main-layout">

        {/* LEFT SIDE */}

        <div className="left-content">

          <h3>{currentData.title}</h3>

          <p>{currentData.description}</p>

          <div className="left-buttons">

              {activeTab === "application" && (
                <button className="green-btn">
                  <span>
                    <ArrowRight size={20} />
                  </span>
                  View All Solutions
                </button>
              )}

              <button className="green-btn second-btn">
                <span>
                  <ArrowRight size={20} />
                </span>
                Get In Touch
              </button>
           
            </div>

          <div className="slider-buttons">

            <button>
              <ArrowLeft size={32} />
            </button>

            <button>
              <ArrowRight size={32} />
            </button>

          </div>

        </div>

        {/* RIGHT CARDS */}

        <div className="cards-layout">

          {/* BIG CARD */}

          <div className="big-card">

            <div className="big-image">

              <img
                src={currentData.cards[0].image}
                alt=""
              />

            </div>

            <div className="big-content">

              <h3>
                {currentData.cards[0].title}
              </h3>

              <p>
                {currentData.cards[0].text}
              </p>

              <button className="know-btn">

                <span>
                  <ArrowRight size={18} />
                </span>

                Know More

              </button>

            </div>

          </div>

          {/* SMALL CARDS */}

          <div className="small-card">

            <div className="small-image">

              <img
                src={currentData.cards[1].image}
                alt=""
              />

            </div>

            <div className="small-content">

              <h4>
                {currentData.cards[1].title}
              </h4>

              <p>
                {currentData.cards[1].text}
              </p>

              <button className="know-btn">

                <span>
                  <ArrowRight size={18} />
                </span>

                Know More

              </button>

            </div>

          </div>

          <div className="small-card">

            <div className="small-image">

              <img
                src={currentData.cards[2].image}
                alt=""
              />

            </div>

            <div className="small-content">

              <h4>
                {currentData.cards[2].title}
              </h4>

              <p>
                {currentData.cards[2].text}
              </p>

              <button className="know-btn">

                <span>
                  <ArrowRight size={18} />
                </span>

                Know More

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ProductApplication;