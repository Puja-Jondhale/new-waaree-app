import React from "react";
import { ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";
import "./WaareeFoundation.css";
const trustees = [
  {
    id: 1,
    image: "/hitesh.avif",
    name: "Dr. Hitesh Chimanlal Doshi",
    role: "Chairman",
  },
  {
    id: 2,
    image: "/viren_doshi.avif",
    name: "Mr. Virenkumar Chimanlal Doshi",
    role: "Trustee",
  },
  {
    id: 3,
    image: "/kirit_doshi.avif",
    name: "Mr. Kirit Chimanlal Doshi",
    role: "Trustee",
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

const WaareeFoundation = () => {
    
  return (
    <div className="foundation-page">

      {/* Hero Banner */}
      <section className="foundation-hero">
        <img
          src="/waaree-foundation.jpg"
          alt="Waaree Foundation"
          className="foundation-banner"
        />
      </section>

      {/* Content */}
      <section className="foundation-content">

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <span>Home</span>
          <span className="dot">•</span>
          <span className="active">Waaree Foundation</span>
        </div>

        {/* Heading */}
        <h1>
          Empowering Lives With <br />
          Sustainable Impact
        </h1>

        {/* Subtitle */}
        <p>
          Driving inclusive change via education, health,
          environmental sustainability, and opportunities
        </p>

        {/* Navigation Tabs */}
        <div className="foundation-tabs">
          <button>About Waaree India Foundation</button>
          <button className="active-tab">Mission & Vision</button>
          <button>Chairman's Note</button>
          <button>Board of Trustees</button>
          <button>Contact us</button>
        </div>

      </section>
       <section className="foundation-about-section">
      <div className="foundation-about-container">

        {/* Left Content */}

        <div className="foundation-about-content">
          <h2>About Waaree India Foundation</h2>

          <p>
            Established in 2025, <strong>Waaree India Foundation</strong> is
            the philanthropic arm of Waaree Group. Incorporated as a
            not-for-profit <strong>Section 8 company under the Companies Act,
            2013</strong>, the Foundation works to advance equity, access,
            and opportunity across India's most underserved communities.
          </p>

          <p>
            Rooted in the Waaree Group's commitment to nation-building,
            the Foundation undertakes initiatives that span education,
            healthcare, nutrition, skill development, sustainable
            livelihoods, environment, disaster response, and more.
            We operate with a strong focus on transparency,
            accountability, and measurable impact.
          </p>

          <p>
            Our programs are aligned with
            <strong> Schedule VII of the Companies Act </strong>
            and contribute to the Sustainable Development Goals (SDGs),
            creating long-term value for communities and the planet.
          </p>
        </div>

        {/* Right Images */}

        <div className="foundation-about-images">

          <div className="img-large">
            <img src="/w1.avif" alt="Foundation Work" />
          </div>

          <div className="img-small">
            <img src="/w2.avif" alt="Foundation Activity" />
          </div>

          <div className="img-medium">
            <img src="/w3.avif" alt="Community Service" />
          </div>

        </div>

      </div>
    </section>
    <section className="vision-mission-section">
      <div className="vision-mission-container">

        <h2 className="section-title">
          Our Vision & Mission
        </h2>

        <div className="vision-mission-wrapper">

          {/* Left Image */}

          <div className="vm-left">
            <img
              src="/ourvisionmission.avif"
              alt="Vision Mission"
            />
          </div>

          {/* Right Content */}

          <div className="vm-right">

            {/* Vision Card */}

            <div className="vm-card">

              <div className="vm-heading">

                <img
                  src="/vision1.avif"
                  alt="Vision"
                />

                <h3>Vision</h3>

              </div>

              <p>
                To enable a more just, inclusive, and sustainable India by
                transforming lives through education, health, and opportunity.
              </p>

            </div>

            {/* Mission Card */}

            <div className="vm-card">

              <div className="vm-heading">

                <img
                  src="/mission1.avif"
                  alt="Mission"
                />

                <h3>Mission</h3>

              </div>

              <p>
                To implement high-impact, community-focused initiatives in the
                areas of:
              </p>

              <ul>
                <li>Quality education for all</li>
                <li>Improved access to healthcare and nutrition</li>
                <li>Environmental sustainability</li>
                <li>Skill development and livelihood enhancement</li>
                <li>Disaster relief and rehabilitation support</li>
              </ul>

            </div>

          </div>

        </div>

      </div>
    </section>
    <section className="chairman-section">

      {/* Background Overlay */}
      <div className="chairman-overlay"></div>

      <div className="chairman-container">

        {/* Left Content */}
        <div className="chairman-content">

          <div className="quote-icon">
            ❝
          </div>

          <p className="chairman-message">
            India’s development story must be one of shared progress—where
            opportunity is not the privilege of a few but the right of all.
            Through Waaree India Foundation, we are working to bridge these
            critical gaps by investing in education, well-being, and
            livelihoods of communities that need it most.

            Our responsibility doesn’t end at creating business value. It
            extends to creating social value, empowering people, and
            protecting the environment. I believe that when businesses lead
            with empathy and vision, we not only grow — we uplift.

            We are just getting started. Together, let’s make every step
            count toward a stronger and more inclusive India.
          </p>

          <h2>Chairman’s Note</h2>

          <h3>Dr. Hitesh Chimanlal Doshi</h3>

          <span>Chairman</span>

        </div>

        {/* Right Image */}

        <div className="chairman-image">
          <img
            src="/hitesh.avif"
            alt="Dr. Hitesh Doshi"
          />
        </div>

      </div>

    </section>
      <section className="board-trustees">
      <div className="container">
        <h2 className="board-heading">Board of Trustees</h2>

        <div className="trustees-wrapper">
          {trustees.map((item) => (
            <div className="trustee-card" key={item.id}>
              <div className="image-wrapper">
                <div className="image-bg"></div>

                <img
                  src={item.image}
                  alt={item.name}
                  className="trustee-image"
                />
              </div>

              <div className="trustee-info">
                <h3>{item.name}</h3>

                <p>{item.role}</p>

                <button className="arrow-btn">
                  &#8594;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="work-together-section">
      <div className="container">
        <h2 className="section-title">Let’s Work Together</h2>

        <div className="contact-card">
          <div className="contact-column">
            <h3>Waaree India Foundation</h3>

            <p>
              602, 6th Floor, Western Edge I
              <br />
              Western Express Highway,
              <br />
              Borivali (East) Mumbai - 400066,
              <br />
              Maharashtra, India
            </p>
          </div>

          <div className="divider"></div>

          <div className="contact-column">
            <h3>Email</h3>

            <p>
              For partnership and CSR
              <br />
              collaboration queries
              <br />
              For grant-related questions and
              <br />
              reporting
            </p>

            <p className="email">
              wif@waaree.com
            </p>
          </div>

          <div className="divider"></div>

          <div className="contact-column">
            <h3>Phone</h3>

            <p>+91-22-6644 4444</p>
          </div>
        </div>
      </div>
    </section>
     <section
      className="volunteer-section"
      style={{
        backgroundImage: `url("/waaree.jpg")`,
      }}
    >
      <div className="volunteer-overlay">
        <div className="volunteer-content">

          <h2 className="volunteer-heading">
            Strengthen our mission. Volunteer,
            <br />
            donate, collaborate, and
            <br />
            participate with Waaree to drive
            <br />
            meaningful change today
          </h2>

          <form className="volunteer-form">

            <div className="form-row">
              <input
                type="text"
                placeholder="Name"
              />

              <input
                type="email"
                placeholder="Email"
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                placeholder="Contact Number"
              />

              <input
                type="text"
                placeholder="Message"
              />
            </div>

            <div className="checkbox-row">
              <input type="checkbox" />

              <label>
                I confirm that I have read and agree to the{" "}
                <a href="/">Privacy Policy</a>
              </label>
            </div>

            <button type="submit" className="submit-btn">
              <span className="arrow-icon">➜</span>
              Submit
            </button>

          </form>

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
    <section className="lasting-impact-section">
      {/* Curved Background Lines */}
      <div className="curve curve-left"></div>
      <div className="curve curve-left-second"></div>

      <div className="curve curve-right"></div>
      <div className="curve curve-right-second"></div>

      <div className="lasting-impact-content">
        <h2>
          Join hands with Waaree for a lasting impact.
        </h2>

        <p>
          Collaborate, contribute, or volunteer to drive change.
        </p>

        <div className="impact-buttons">
          <button>
            <span className="icon-circle">
              <ArrowRight size={18} />
            </span>
            Join Our Team
          </button>

          <button>
            <span className="icon-circle">
              <ArrowRight size={18} />
            </span>
            Partner With Us
          </button>

          <button>
            <span className="icon-circle">
              <ArrowRight size={18} />
            </span>
            Contact Us
          </button>
        </div>

        {/* Bottom Illustration */}
        <div className="impact-illustration">
          <img
            src="/impact-line-art.png"
            alt="Waaree Illustration"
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
    </div>
  );
};

export default WaareeFoundation;