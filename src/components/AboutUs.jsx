import React, { useState, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
  ArrowRight,
  Award,
  Globe2,
  BadgeCheck,
  Leaf,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

import "./AboutUs.css";
    
    const legacyData = [
   {
    year: "1989",
    image: "/l1.avif",
    text: "An entrepreneurial spirit fuels the birth of a company rooted in precision instruments.",
    title: "Entered instrument trading",
    description: "Began trading in pressure, temperature, and velocity."
  },
  {
    year: "1990",
    image: "/l2.avif",
    text: "A bold new chapter opens, paving the way for a future powered by sustainable innovation.",
    title: "Waaree Instruments founded",
    description: "Commenced manufacturing of precision measuring instruments."
  },
  {
    year: "2007",
    image: "/l3.avif",
    text: "The start of an ambitious journey into solar, with a pioneering 30 MW manufacturing line.",
    title: "Forayed into the solar industry",
    description: "Ventured into the solar business with a manufacturing facility."
  },
  {
    year: "2011",
    image: "/l4.avif",
    text: "A strategic shift to the Engineering, Procurement, and Construction (EPC) business begins.",
    title: "Launched the EPC business",
    description: "Expanded operations and delivering turnkey solar projects."
  },
  {
    year: "2014",
    image: "/l5.avif",
    text: "A new joint venture with NEEPCO forges a path toward India's energy goals.",
    title: "JV with NEEPCO",
    description: "Formed a JV with NEEPCO for implementing power projects."
  },
  {
    year: "2017",
    image: "/l6.avif",
    text: "Launched a Franchise Channel Partner Model.",
    title: "Launched a Franchise Channel Partner Model",
    description: "Acquired the remaining 40% stake in Waaneep Solar."
  },
  {
    year: "2018-2019",
    image: "/l7.avif",
    text: "International EPC 49.5 MWp solar power project in Vietnam.",
    title: "Began global expansion",
    description: "The Waaree network empowers a growing solar community."
  },
  {
    year: "2019-2021",
    image: "/l8.avif",
    text: "Manufacturing capacity expands to 2 GW.",
    title: "Scaled-up operations",
    description: "Increased solar module capacity to include more partners."
  },
  {
    year: "2022-2024",
    image: "/l9.avif",
    text: "Achieved a global capacity of 13.3 GW and listed on NSE & BSE.",
    title: "Achieved significant capacity growth",
    description: "Major expansion in capacity and backward integration."
  },
  {
    year: "2024-2025",
    image: "/l10.avif",
    text: "Begun Trial & Commercial production of solar cells.",
    title: "Commenced trial production and won PLIs",
    description: "Trial and commercial production began, and PLIs were won."
  },
  {
    year: "2025",
    image: "/l11.avif",
    text: "Strategic investment in Transformers and Smart Meters Business.",
  },
  {
    year: "2025-2026",
    image: "/l12.avif",
    text: "Achieved significant capacity growth and inaugurated Gujarat facilities.",
  },
];

const valuesData = [
  {
    title: "Customer First",
    icon: "/customer.avif",
    points: [
      "We go beyond expectations",
      "Your journey is our own",
      "A partnership for life",
    ],
  },
  {
    title: "Integrity",
    icon: "/integrity.avif",
    points: [
      "Built on trust with you",
      "Our purpose is our word",
      "Honoring an ethos of good",
    ],
  },
  {
    title: "Safety",
    icon: "/safety.avif",
    points: [
      "A safe, reliable future",
      "Secure & lasting solutions",
      "The highest quality matters",
    ],
  },
];
const companies = [
  {
    image: "/G1.avif",
    title: "Waaree RTL",
    description:
      "A leading EPC firm delivering large-scale renewable energy projects globally.",
  },
  {
    image: "/G2.avif",
    title: "Indosolar",
    description:
      "Delivering high-quality PV modules for residential, commercial, and utility-scale applications.",
  },
  {
    image: "/G3.avif",
    title: "Waaree Solar Americas",
    description:
      "Bringing 3.2 GW solar manufacturing to the U.S., delivering high-performance modules.",
  },
  {
    image: "/G4.avif",
    title: "Waaree CES",
    description:
      "End to End Green Hydrogen Solutions for sustainable energy transition.",
  },
  {
    image: "/G5.avif",
    title: "Waaree Tech",
    description:
      "An energy storage innovator building innovative and sustainable energy storage solutions.",
  },
];
const logos = [
  "/logos/greenko.png",
  "/logos/hecate.png",
  "/logos/hero.png",
  "/logos/jindal.png",
  "/logos/lt.png",
  "/logos/mondelez.png",
];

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


function AboutUs() {
  const [active, setActive] = useState(0);
  const [activeCard, setActiveCard] = useState(null);
  const swiperRef = useRef(null);

  const nextSlide = () => {
    if (active < legacyData.length - 1) {
      setActive(active + 1);
    }
  };

  const prevSlide = () => {
    if (active > 0) {
      setActive(active - 1);
    }
  };


  return (
    <>
    {/* HERO IMAGE */}

      <section className ="about-banner">
        <img src="/about.webp" alt="about banner" />
      </section>

      {/* HERO CONTENT */}

      <section className="about-hero">

        <div className="ring ring-one"></div>
        <div className="ring ring-two"></div>

        <div className="breadcrumb">
          <span>Home</span>
          <span className="dot"></span>
          <span className="active">About us</span>
        </div>

        <h1>
          Leading the global energy
          <br />
          transition
        </h1>

        <p>
          Partner with Waaree Energies to accelerate your transition
          to clean energy, powered by expertise and backed by
          world-class execution.
        </p>

        <button className="journey-btn">
          <span className="btn-icon">
            <ArrowRight size={18} />
          </span>

          Explore Our Journey
        </button>

        <div className="achievement-grid">

          <div className="achievement-card">

            <Award size={58} />

            <div>
              <h3>60+</h3>
              <p>
                Awards Since
                <br />
                Inception
              </p>
            </div>

          </div>

          <div className="achievement-card">

            <Globe2 size={58} />

            <div>
              <h3>10+</h3>
              <p>
                International
                <br />
                Recognitions
              </p>
            </div>

          </div>

          <div className="achievement-card">

            <BadgeCheck size={58} />

            <div>
              <h3>15+</h3>
              <p>
                Innovation
                <br />
                Awards
              </p>
            </div>

          </div>

          <div className="achievement-card">

            <Leaf size={58} />

            <div>
              <h3>30+</h3>
              <p>
                Sustainability
                <br />
                Honors
              </p>
            </div>

          </div>

        </div>

      </section>
     

     <section className="about-section">

      <div className="about-container">

        {/* Left Image */}

        <div className="about-image">
          <img src="/aboutUs.webp" alt="About Us" />
        </div>

        {/* Right Content */}

        <div className="about-content">

          <h1>About Us</h1>

          <p>
            Waaree Energies is a leading global energy transition company,
            committed to delivering innovative, high-quality solar and
            sustainable energy solutions.
          </p>

          <p>
            Established in 1990 and headquartered in Mumbai, we operate across
            20+ countries with an integrated portfolio that spans solar
            modules, EPC, inverters, energy storage systems, and green
            hydrogen.
          </p>

          <p>
            With state-of-the-art manufacturing facilities in India and the
            U.S., and 10,000+ successful project executions, we combine proven
            expertise with world-class execution. Backed by robust R&D,
            industry-first innovations, and a deep commitment to sustainability,
            Waaree continues to power a cleaner, greener, and more resilient
            future.
          </p>

        </div>

      </div>

    </section>
        <section className="legacy-section">
      <div className="legacy-container">

        <h2>Our Legacy</h2>

        <p className="legacy-description">
          Waaree Energies’ journey began in 1990 with a bold vision—to lead India’s clean energy 
          transformation. Over the years, we’ve evolved into a global powerhouse in solar energy,
           known for our innovation, reliability, and scalable solutions. With a presence across 
           multiple countries, we continue to empower industries and communities through sustainable
            energy, shaping a greener, more resilient future.
        </p>

        <div className="legacy-top">

          <div className="legacy-nav">

            <button onClick={prevSlide}>
              <ChevronLeft />
            </button>

            <button onClick={nextSlide}>
              <ChevronRight />
            </button>

          </div>

          <div className="legacy-image">
            <img
              src={legacyData[active].image}
              alt={legacyData[active].year}
            />
          </div>

          <div className="legacy-text">
            <h3>{legacyData[active].text}</h3>
          </div>

        </div>

        <div className="timeline">

          <div className="timeline-line"></div>

          {legacyData.map((item, index) => (

            <div
              key={index}
              className="timeline-item"
              onClick={() => setActive(index)}
            >

              <h4
                className={
                  active === index
                    ? "active-year"
                    : ""
                }
              >
                {item.year}
              </h4>

              <div
                className={`timeline-dot ${
                  active === index
                    ? "active-dot"
                    : ""
                }`}
              ></div>

              <div
                className={`timeline-content ${
                  active === index
                    ? "show-content"
                    : ""
                }`}
              >
                <h5>{item.title}</h5>
                <p>{item.description}</p>
              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
    <section className="vision-section">

      <div className="vision-container">

        <h2 className="vision-heading">
          Our Vision & Mission
        </h2>

        <div className="vision-content">

          {/* LEFT IMAGE */}

          <div className="vision-image">

            <img
              src="/visionmission.avif"
              alt="Vision Mission"
            />

          </div>

          {/* RIGHT SIDE */}

          <div className="vision-right">

            {/* VISION */}

            <div className="vision-card">

              <div className="vision-card-top">

                <img
                  src="/vision.avif"
                  alt="Vision"
                />

                <h3>Vision</h3>

              </div>

              <p>
                Our vision is to make sustainable energy
                accessible and affordable across emerging
                markets by delivering high-quality Renewable
                Solutions that reduce carbon emissions and
                enhance lives through a cleaner, brighter
                future.
              </p>

            </div>

            {/* MISSION */}

            <div className="vision-card">

              <div className="vision-card-top">

                <img
                  src="/mission.avif"
                  alt="Mission"
                />

                <h3>Mission</h3>

              </div>

              <p>
                Driven by our commitment to stakeholders,
                we continuously enhance the quality of our
                products and services to deliver lasting
                value and impact.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
        <section className="values-section">

          <div className="values-container">

            {/* LEFT */}

            <div className="values-left">

              <h2>Our Values</h2>

              <p>
                At WAAREE, integrity, innovation, and sustainability
                drive quality, progress, and our vision for a cleaner
                future.
              </p>

            </div>

            {/* RIGHT */}

            <div className="values-right">

              {valuesData.map((item, index) => (

                <div
                  key={index}
                  className={`value-card ${
                    activeCard === index ? "active-card" : ""
                  }`}
                  onMouseEnter={() => setActiveCard(index)}
                  onMouseLeave={() => setActiveCard(null)}
                >

                  {activeCard === index ? (
                    <div className="active-content">

                      <h3>{item.title}</h3>

                      <ul>
                        {item.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>

                    </div>
                  ) : (
                    <>
                      <img src={item.icon} alt={item.title} />

                      <h3>{item.title}</h3>
                    </>
                  )}
                </div>

              ))}

            </div>

          </div>

        </section>
        <section className="group-companies">
      <div className="group-left">
        <h2>
          Our Group
          <br />
          Companies
        </h2>

        <p>
          Our group companies deliver innovative solutions for solar energy,
          energy storage, and water management, advancing sustainability and
          global impact.
        </p>
      </div>

      <div className="group-right">
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {companies.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="company-card">
                <img src={item.image} alt={item.title} />

                <div className="company-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="slider-buttons">
          <button
            className="slider-btn"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            ←
          </button>

          <button
            className="slider-btn active"
            onClick={() => swiperRef.current?.slideNext()}
          >
            →
          </button>
        </div>
      </div>
    </section>
     <section className="global-presence">
      <div className="global-container">

        <h2 className="global-title">
          Global Research and Presence
        </h2>

        <p className="global-description">
          As India's leading renewable energy company, Waaree Energies
          operates in over 20+ countries, driving the global energy
          transition. Through its advanced research centre, global
          manufacturing presence, and strategic collaborations,
          Waaree Energies continues to innovate and deliver
          high-performance, sustainable renewable energy solutions
          that power a cleaner, greener future.
        </p>

        <div className="global-image">
          <img
            src="/global_presence.avif"
            alt="Global Research and Presence"
          />
        </div>

      </div>
    </section>
     <section className="csr-section">
      <div className="csr-container">

        {/* LEFT CONTENT */}

        <div className="csr-left">

          <h2>
            Sustainability & CSR
          </h2>

          <p>
            At Waaree, we believe that creating a better world starts with
            our choices today. That's why our sustainability and CSR efforts
            go beyond business. We're focused on uplifting communities,
            supporting inclusive growth, and protecting the environment.
            Whether it's through cleaner energy or meaningful social
            initiatives, we're committed to building a brighter, more
            responsible future for all.
          </p>

          <button className="csr-btn">

            <span className="csr-btn-icon">
              <ArrowRight size={18} />
            </span>

            CSR

          </button>

        </div>

        {/* RIGHT IMAGE */}

        <div className="csr-right">

          <img
            src="/sustainability_csr.avif"
            alt="Sustainability & CSR"
          />

        </div>

      </div>
    </section>
        <section className="manufacturing-section">

      <div className="manufacturing-header">
        <h2>
          Waaree India's Largest Solar Panel Manufacturer
        </h2>
      </div>

      <div className="manufacturing-video-wrapper">

        <div className="manufacturing-video">

          <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="Waaree Manufacturing"
            allowFullScreen
          ></iframe>

        </div>

      </div>

    </section>
    <section className="worldwide-section">

      {/* Top Content */}
      <div className="worldwide-top">

        {/* Left Video */}
        <div className="worldwide-video">
          <video
            src="/waaree-video.mp4"
            controls
            poster="/video-thumbnail.jpg"
          />
        </div>

        {/* Right Content */}
        <div className="worldwide-content">
          <h2>
            Trusted by clients worldwide
            <br />
            and counting
          </h2>

          <p>
            We're grateful to work with a diverse global clientele,
            delivering dependable, high-quality solar solutions tailored
            to unique needs. Our focus on collaboration, quality, and
            long-term impact helps us build lasting partnerships and
            contribute to a more sustainable future, one project at a time.
          </p>

          <button className="worldwide-btn">
            Get In Touch
          </button>
        </div>

      </div>

      {/* Logo Slider */}
      <div className="logo-slider">
        <div className="logo-track">

          {[...logos, ...logos].map((logo, index) => (
            <div className="logo-item" key={index}>
              <img src={logo} alt="company logo" />
            </div>
          ))}

        </div>
      </div>

    </section>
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
    <section className="accelerate-section">

      {/* Background Circles */}
      <div className="circle circle-1"></div>
      <div className="circle circle-2"></div>
      <div className="circle circle-3"></div>

      <div className="accelerate-content">
        <h2>
          Accelerate your shift to clean energy.
        </h2>

        <h3>
          Build a brighter, greener world, together.
        </h3>

        <div className="accelerate-buttons">

          <button className="accelerate-btn">
            <span className="icon-wrap">
              <ArrowRight size={18} />
            </span>
            <span>Join Our Team</span>
          </button>

          <button className="accelerate-btn">
            <span className="icon-wrap">
              <ArrowRight size={18} />
            </span>
            <span>Partner With Us</span>
          </button>

          <button className="accelerate-btn">
            <span className="icon-wrap">
              <ArrowRight size={18} />
            </span>
            <span>Contact Us</span>
          </button>

        </div>

        {/* Bottom Illustration */}
        <div className="energy-illustration">
          <img
            src="/energy-line-art.svg"
            alt="Clean Energy"
          />
        </div>
      </div>

    </section>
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
    </>
 
  );
}
export default AboutUs;
