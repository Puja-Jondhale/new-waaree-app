import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  Search,
  ShoppingCart,
  Menu,
  ArrowRight,
  X,
  ChevronRight,
} from "lucide-react";
import "./Header.css";

const menuData = {
  company: [
    "About Us",
    "Leadership",
    "Awards & Certificates",
    "Waaree Foundation",
  ],

  groupBusiness: [
    "Waaree Renewable Technologies",
    "Waaree Solar Americas",
    "Waaree Technologies",
    "Waaree Clean Energy Solutions",
    "Indosolar",
  ],

  product: {
    byProduct: {
      "PV Modules": [
        "HJT Module",
        "N Type Module",
        "Mono PERC",
        "Flexible",
        "Special Module",
      ],
      Inverter: [],
      "Solar Kits": [],
      BESS: [],
      "Electrolyzer Stacks": [],
    },

    byApplication: [
      "Rooftop Solar",
      "Flexible Solar",
      "Special Modules",
      "Energy Storage",
      "Green Hydrogen",
    ],
  },

  solutions: [
    "EPC",
    "Energy Storage",
    "Green Hydrogen (Alkaline Electrolysers Turnkey)",
  ],

  investor: [
    "Investor Relations",
    "Investor Presentation",
    "Annual Report",
    "Board Of Directors",
    "Stock Exchange Disclosures",
    "Shareholding Pattern",
    "Corporate Social Responsibility",
    "Policies",
    "Corporate Governance",
    "Share Holders Meeting",
    "Unpaid Dividend",
    "IPO Documents",
    "Schedule of Analyst/Investor Meets",
    "Company Financial Information",
    "Material Documents and Contracts",
    "Disclosure under Regulation 46",
    "Red Herring Prospectus",
    "Group Company Financial Information",
  ],

  people: ["Life at Waaree", "Career"],

  network: [
    "Franchise Partners",
    "Rooftop Business Partner",
    "Waaree Expert",
    "Waaree Prime+",
  ],
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <header className="header">
      <div className="header-container">

        <div className="logo">
          <img src="/logo.png" alt="logo" />
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

          <button
            className="close-btn"
            onClick={() => setMenuOpen(false)}
          >
            <X />
          </button>

          {/* COMPANY */}

          <li
            className="dropdown mobile-dropdown"
            onClick={() =>
              setOpenMenu(openMenu === "company" ? null : "company")
            }
          ></li>
          <li className="dropdown">

            <span>Company</span>
            <ChevronDown size={18} />

            <div className="dropdown-menu">
             
            <Link to="/about-us" className="dropdown-item">
              About Us
            </Link>
              <Link to="/leadership" className="dropdown-item">
                Leadership
              </Link>

              <Link to="/awardscertificate" className="dropdown-item">
                Awards & Certificates
              </Link>

              <Link to="/waareefoundation" className="dropdown-item">
                Waaree Foundation
              </Link>

            </div>

          </li>

          {/* GROUP BUSINESS */}

          <li className="dropdown">
            <span>Group Business</span>
            <ChevronDown size={18} />

            <div className="dropdown-menu">
              {menuData.groupBusiness.map((item) => (
                <div className="dropdown-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </li>

          {/* PRODUCT */}

          <li className="dropdown product-dropdown">

          <span>Product</span>
          <ChevronDown size={18} />

          <div className="product-menu">

            {/* COLUMN 1 */}

            <div className="menu-column">

              <div className="menu-row active">

                <span>By Product</span>
                <ChevronRight size={16} />

                <div className="submenu-level2">

                  {/* COLUMN 2 */}

                  <div className="menu-column">

                    <div className="menu-row active">

                      <span>PV Modules</span>
                      <ChevronRight size={16} />

                      <div className="submenu-level3">

                        <div>HJT Module</div>
                        <div>N Type Module</div>
                        <div>Mono PERC</div>
                        <div>Flexible</div>
                        <div>Special Module</div>

                      </div>

                    </div>

                    <div className="menu-row">

                      <span>Inverter</span>
                      <ChevronRight size={16} />

                      <div className="submenu-level3">

                        <div>On-Grid Inverters</div>

                      </div>

                    </div>

                    <div className="menu-row">
                      Solar Kits
                    </div>

                    <div className="menu-row">
                      BESS
                    </div>

                    <div className="menu-row">
                      Electrolyzer Stacks
                    </div>

                  </div>

                </div>

              </div>

              <div className="menu-row">

                <span>By Application</span>
                <ChevronRight size={16} />

                <div className="submenu-level2">

                  <div className="menu-column">

                    <div className="menu-row">
                      Rooftop Solar
                    </div>

                    <div className="menu-row">
                      Flexible Solar
                    </div>

                    <div className="menu-row">
                      Special Modules
                    </div>

                    <div className="menu-row">
                      Energy Storage
                    </div>

                    <div className="menu-row">
                      Green Hydrogen
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          </li>

          {/* SOLUTIONS */}

          <li className="dropdown">
            <span>Solutions</span>
            <ChevronDown size={18} />

            <div className="dropdown-menu">
              {menuData.solutions.map((item) => (
                <div className="dropdown-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </li>

          {/* INVESTOR */}

          <li className="dropdown">
            <span>Investor</span>
            <ChevronDown size={18} />

            <div className="dropdown-menu investor-menu">
              {menuData.investor.map((item) => (
                <div className="dropdown-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </li>

          {/* PEOPLE */}

          <li className="dropdown">
            <span>People</span>
            <ChevronDown size={18} />

            <div className="dropdown-menu">
              {menuData.people.map((item) => (
                <div className="dropdown-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </li>

          {/* NETWORK */}

          <li className="dropdown">
            <span>Network</span>
            <ChevronDown size={18} />

            <div className="dropdown-menu">
              {menuData.network.map((item) => (
                <div className="dropdown-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </li>
        </ul>

        <div className="header-right">

          <button className="dms-btn">
            <span className="arrow-circle">
              <ArrowRight size={18} />
            </span>
            DMS
          </button>

          <button className="circle-btn">
            <ShoppingCart size={20} />
          </button>

          <button className="circle-btn">
            <Search size={20} />
          </button>

          <button className="small-btn">
            GLOBAL
            <ChevronDown size={16} />
          </button>

          <button className="small-btn">
            EN
            <ChevronDown size={16} />
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </div>
    </header>
  );
}