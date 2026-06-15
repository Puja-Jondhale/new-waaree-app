import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import {
  FaArrowRight,
  FaAward,
  FaClipboardCheck,
  FaIndustry,
  FaCertificate,
} from "react-icons/fa";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

import "./AwardsCertificate.css";

const AwardsCertificate = () => {
  const stats = [
    {
      icon: "/icon11.svg",
      number: "60+",
      title: "Awards Since",
      subtitle: "Inception",
    },
    {
      icon: "/icon12.avif",
      number: "10+",
      title: "International",
      subtitle: "Recognitions",
    },
    {
      icon: "/icon13.svg",
      number: "15+",
      title: "Innovation Awards",
      subtitle: "",
    },
    {
      icon: "/icon14.avif",
      number: "30+",
      title: "Sustainability Honors",
      subtitle: "",
    },
  ];
  const awards = [
  {
    image: "/A1.avif",
    title: "APVIA Awards 2025",
    desc: "Received two prestigious recognitions at the APVIA Awards 2025.",
  },
  {
    image: "/A2.avif",
    title: "Entrepreneur of the Year",
    desc: "Dr. Hitesh Doshi honoured as Entrepreneur of the Year.",
  },
  {
    image: "/A3.avif",
    title: "RETC PV Module Index",
    desc: "Only Indian company featured for 2 consecutive years.",
  },
  {
    image: "/A4.avif",
    title: "Entrepreneur 2024",
    desc: "Received Entrepreneur of the Year 2024 award.",
  },
  {
    image: "/A5.avif",
    title: "Global Solar Leaders",
    desc: "Award received at SNEC 2024.",
  },
  {
    image: "/A6.avif",
    title: "EcoVadis Gold Medal",
    desc: "Recognized with Gold Sustainability Rating.",
  },
  {
    image: "/A7.avif",
    title: "Best Company",
    desc: "Awarded by President of India.",
  },
  {
    image: "/A8.avif",
    title: "National Excellence",
    desc: "National Excellence in Solar PV Module.",
  },
  {
    image: "/A9.avif",
    title: "Solar EPC Company",
    desc: "Recognising excellence in renewable energy.",
  },
  {
    image: "/A10.avif",
    title: "Reliance Metro",
    desc: "Solar Rooftop Power Plant Award.",
  },
  {
    image: "/A11.avif",
    title: "Largest Solar Manufacturer",
    desc: "Awarded by MNRE during REINVEST.",
  },
  {
    image: "/A12.avif",
    title: "Solar Module Company",
    desc: "Company of the Year Award.",
  },
  {
    image: "/A13.avif",
    title: "Renex 2023",
    desc: "Leadership in renewable energy.",
  },
  {
    image: "/A14.avif",
    title: "Economic Times",
    desc: "Best Brand Award.",
  },
  {
    image: "/A15.avif",
    title: "IIT Bombay",
    desc: "Collaboration recognition award.",
  },
  {
    image: "/A16.avif",
    title: "Bloomberg NEF",
    desc: "Tier 1 Module Supplier.",
  },
  {
    image: "/A17.avif",
    title: "EPD Certified",
    desc: "India's first EPD certified solar panels.",
  },
  {
    image: "/A18.avif",
    title: "PV Tech",
    desc: "A Bankability Rating recognition.",
  },
  {
    image: "/A19.avif",
    title: "CARE Ratings",
    desc: "Credit Rating upgraded to A+.",
  },
  {
    image: "/A20.avif",
    title: "D&B Infra Award",
    desc: "Renewable Energy Solar Rooftop Award.",
  },
  {
    image: "/A21.avif",
    title: "KIWA PVEL",
    desc: "Top Performer Award.",
  },
  {
    image: "/A22.avif",
    title: "CII Platinum Award",
    desc: "Kaizen Competition Winner.",
  },
  {
    image: "/A23.avif",
    title: "Terawatt PV Top 10",
    desc: "Only Indian Manufacturer in Top 10.",
  },
];
const recognitions = [
  "/r1.avif",
  "/r2.avif",
  "/r3.avif",
  "/r4.avif",
  "/r5.avif",
  "/r6.avif",
  "/r7.avif",
  "/r8.avif",
];
 const certifications = [
    {
      icon: <FaAward />,
      title: "Module Certifications",
    },
    {
      icon: <FaClipboardCheck />,
      title: "Performance Certificates",
    },
    {
      icon: <FaIndustry />,
      title: "Plant Certifications",
    },
    {
      icon: <FaCertificate />,
      title: "Quality and EHS",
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
  return (
    <div className="awards-page">
      {/* Hero Banner */}

      <section className="awards-banner">
        <img src="/award.jpg" alt="Awards Banner" />
      </section>

      {/* Main Content */}

      <section className="awards-content">
        <div className="curve curve1"></div>
        <div className="curve curve2"></div>
        <div className="curve curve3"></div>

        <div className="breadcrumb">
          Home
          <span className="dot">•</span>
          <span className="active">Awards & Certifications</span>
        </div>

        <h1>
          Setting New Benchmarks.
          <br />
          Earning Global Acclaim.
        </h1>

        <p>
          Each recognition solidifies our pledge to quality,
          innovation, & leadership.
        </p>

        <div className="stats-grid">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <img src={item.icon} alt="" />

              <div className="stat-info">
                <h2>{item.number}</h2>

                <h4>{item.title}</h4>

                {item.subtitle && <h4>{item.subtitle}</h4>}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="awards-slider-section">
      <div className="container">

        <h2 className="awards-heading">
          Our Awards
        </h2>

        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".award-next",
            prevEl: ".award-prev",
          }}
          slidesPerView={4}
          slidesPerGroup={1}
          spaceBetween={30}
          loop={false}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
        >
          {awards.map((award, index) => (
            <SwiperSlide key={index}>
              <div className="award-card">

                <div className="award-image">
                  <img src={award.image} alt={award.title} />
                </div>

                <div className="award-content">
                  <h3>{award.title}</h3>

                  <p>{award.desc}</p>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="award-navigation">

          <button className="award-prev">
            ←
          </button>

          <button className="award-next">
            →
          </button>

        </div>

      </div>
    </section>
     <section className="recognitions-section">

      {/* Background Circles */}
      <div className="recognition-circle circle1"></div>
      <div className="recognition-circle circle2"></div>
      <div className="recognition-circle circle3"></div>

      <div className="recognitions-container">

        <h2 className="recognition-heading">
          Our Recognitions
        </h2>

        <p className="recognition-text">
          Known across the industry for quality, bankability, and
          innovation, WAAREE continues to set new standards in clean
          energy. Every recognition reinforces our role as a trusted
          name in solar technology.
        </p>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".recognition-prev",
            nextEl: ".recognition-next",
          }}
          slidesPerView={5}
          slidesPerGroup={1}
          spaceBetween={40}
          loop={false}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            576: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 5,
            },
          }}
        >
          {recognitions.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="recognition-card">
                <img src={image} alt="Recognition" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="recognition-navigation">

          <button className="recognition-prev">
            ←
          </button>

          <button className="recognition-next">
            →
          </button>

        </div>

      </div>
    </section>
    <section className="certifications-section">
      <div className="certifications-wrapper">

        {/* Left Image */}

        <div className="cert-left">
          <img
            src="/certification.jpg"
            alt="Certification"
          />
        </div>

        {/* Right Content */}

        <div className="cert-right">

          <h2 className="cert-heading">
            Our Certifications
          </h2>

          <div className="cert-list">
            {certifications.map((item, index) => (
              <div className="cert-card" key={index}>

                <div className="cert-icon">
                  {item.icon}
                </div>

                <div className="cert-title">
                  {item.title}
                </div>

                <button className="view-btn">
                  <FaArrowRight />
                  View All
                </button>

              </div>
            ))}
          </div>

          <button className="download-btn">
            <FaArrowRight />
            View Download Center
          </button>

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
      <div className="acc-circle acc-circle-1"></div>
      <div className="acc-circle acc-circle-2"></div>
      <div className="acc-circle acc-circle-3"></div>

      <div className="accelerate-content">

        <h2 className="accelerate-title">
          Accelerate your shift to clean energy.
        </h2>

        <h3 className="accelerate-subtitle">
          Build a brighter, greener world together.
        </h3>

        <button className="accelerate-btn">
          <span className="btn-icon">
            <FaArrowRight />
          </span>

          Contact Sales Team
        </button>

      </div>

      <div className="accelerate-bottom-image">
        <img
          src="/accelerate-line-art.png"
          alt="Clean Energy"
        />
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
    </div>
  );
};

export default AwardsCertificate;