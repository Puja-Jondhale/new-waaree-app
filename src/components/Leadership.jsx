import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { FaArrowRight } from "react-icons/fa";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

import "./Leadership.css";
const boardDirectors = [
  {
    image: "/hitesh_doshi.avif",
    name: "Mr. Hitesh Chimanlal Doshi",
    role: "Chairman & Managing Director, Waaree Group",
  },
  {
    image: "/hitesh_mehta.avif",
    name: "Hitesh Pranjivan Mehta",
    role: "Wholetime Director",
  },
  {
    image: "/viren_doshi.avif",
    name: "Viren Chimanlal Doshi",
    role: "Wholetime Director",
  },
  {
    image: "/jignesh_rothod.avif",
    name: "Jignesh Rathod",
    role: "Wholetime Director and CEO",
  },
  {
    image: "/rajendra_mohan_malla.avif",
    name: "Rajender Mohan Malla",
    role: "Independent Director",
  },
  {
    image: "/richa_manoj_goyal.avif",
    name: "Richa Manoj Goyal",
    role: "Independent Director",
  },
  {
    image: "/rajindar_singh_loona.avif",
    name: "Rajinder Singh Loona",
    role: "Independent Director",
  },
  {
    image: "/mahesh_chabaria.avif",
    name: "Mr. Mahesh Chhabria",
    role: "Independent Director",
  },
];

const keyManagers = [
  {
    image: "/abhishek_pareek.avif",
    name: "Abhishek Pareek",
    role: "Chief Financial Officer",
  },
  {
    image: "/rajesh_gaur.avif",
    name: "Rajesh Gaur",
    role: "Company Secretary & Compliance Officer",
  },
];

const seniorManagers = [
  {
    image: "/sunil_rathi.avif",
    name: "Sunil Rathi",
    role: "Director, Sales",
  },
  {
    image: "/pawan.avif",
    name: "Pawan Agarwal",
    role: "CEO - WFEPL",
  },
  {
    image: "/anuj_sharma.avif",
    name: "Anuj Sharma",
    role: "CEO - WCESPL",
  },
  {
    image: "/aniruddha.avif",
    name: "Aniruddha Khekale",
    role: "Group Chief HR Officer",
  },
  {
    image: "/sanjeev.avif",
    name: "Sanjeev Pushkarna",
    role: "Chief Procurement Officer",
  },
  {
    image: "/manoj_sinsinwar.avif",
    name: "Manoj Sinsinwar",
    role: "Chief Legal Officer",
  },
  {
    image: "/avadhut_parab.avif",
    name: "Avadhut Parab",
    role: "Senior Management",
  },
  {
    image: "/ankit_doshi.avif",
    name: "Ankit Doshi",
    role: "Senior Management",
  },
  {
    image: "/nitin.avif",
    name: "Nitin Kapadnis",
    role: "President – Inverters",
  },
  {
    image: "/pankaj_vassal.avif",
    name: "Pankaj Vassal",
    role: "President – Retail Sales",
  },
  {
    image: "/sandesh.avif",
    name: "Sandesh Shetty",
    role: "President – Domestic KAM Sales",
  },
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
function Leadership() {
     const [activeTab, setActiveTab] = useState("board");

  const getData = () => {
    if (activeTab === "board") return boardDirectors;
    if (activeTab === "key") return keyManagers;
    return seniorManagers;
  };
  return (
    <>
      {/* Banner */}

      <section className="leadership-banner">
        <img
          src="/leadership.jpg"
          alt="Leadership Banner"
        />
      </section>

      {/* Hero Section */}

      <section className="leadership-hero">

        <div className="leadership-ring ring-1"></div>
        <div className="leadership-ring ring-2"></div>

        <div className="leadership-container">

          <div className="leadership-breadcrumb">
            <span>Home</span>
            <span className="dot"></span>
            <span className="active">Leadership</span>
          </div>

          <h1>
            Purpose-fueled, Excellence-
            <br />
            guided
          </h1>

          <h4>
            Meet the leaders shaping Waaree Energies's
            sustainable and global energy future
          </h4>

          <div className="leadership-description">

            <p>
              At Waaree, leadership isn’t just about
              direction; it’s about purpose.
            </p>

            <p>
              Our visionaries lead with heart and foresight,
              inspiring breakthroughs in every partnership
              and every step toward a more sustainable and
              inclusive tomorrow.
            </p>

          </div>

        </div>

      </section>
      <section className="founder-section">

      <div className="founder-overlay"></div>

      <div className="founder-container">

        {/* LEFT CONTENT */}

        <div className="founder-content">

          <div className="quote-icon">
            ❝
          </div>

          <p className="founder-message">
            At Waaree, we are committed to powering the global energy
            transition with cutting-edge renewable solutions. As a
            leading solar manufacturer, we deliver end-to-end clean
            energy systems for a sustainable future.

            Our innovation in next-generation technologies reflects
            our dedication to making renewable energy universally
            accessible. Together, let's create a greener, more
            sustainable world.
          </p>

          <h2>
            The Founder’s Message
          </h2>

          <h3>
            Dr. Hitesh Chimanlal Doshi
          </h3>

          <h4>
            Chairman & Managing Director - WAAREE GROUP
          </h4>

        </div>

        {/* RIGHT IMAGE */}

        <div className="founder-image">

          <img
            src="/hitesh.avif"
            alt="Dr. Hitesh Doshi"
          />

        </div>

      </div>

    </section>
     <section className="visionaries">

      <h2>Meet our Visionaries</h2>

      <p>
        Know the leaders guiding and shaping Waaree Energy's
        growth and future of green energy
      </p>

      <div className="visionary-tabs">

        <button
          className={activeTab === "board" ? "active" : ""}
          onClick={() => setActiveTab("board")}
        >
          Board of Directors
        </button>

        <button
          className={activeTab === "key" ? "active" : ""}
          onClick={() => setActiveTab("key")}
        >
          Key Management Person
        </button>

        <button
          className={activeTab === "senior" ? "active" : ""}
          onClick={() => setActiveTab("senior")}
        >
          Senior Management Person
        </button>

      </div>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={40}
        slidesPerView={3}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        }}
      >
        {getData().map((person, index) => (
          <SwiperSlide key={index}>

            <div className="leader-card">

              <div className="leader-image">
                <img
                  src={person.image}
                  alt={person.name}
                />
              </div>

              <div className="leader-info">
                <h3>{person.name}</h3>
                <p>{person.role}</p>

                <span>→</span>
              </div>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>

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
      <div className="circle circle-1"></div>
      <div className="circle circle-2"></div>
      <div className="circle circle-3"></div>

      <div className="accelerate-content">
        <h2 className="accelerate-title">
          Accelerate your transition to clean energy.
        </h2>

        <h3 className="accelerate-subtitle">
          Build a brighter, greener world, together.
        </h3>

        <div className="accelerate-buttons">
          <button className="green-btn">
            <span className="btn-icon">
              <FaArrowRight />
            </span>
            Join Our Team
          </button>

          <button className="green-btn">
            <span className="btn-icon">
              <FaArrowRight />
            </span>
            Partner With Us
          </button>

          <button className="green-btn">
            <span className="btn-icon">
              <FaArrowRight />
            </span>
            Contact Us
          </button>
        </div>

        <div className="city-image">
          <img src="/accelerate-city.png" alt="Clean Energy" />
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

export default Leadership;