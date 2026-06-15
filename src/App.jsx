import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Module from "./components/Module";
import ProductApplication from "./components/ProductApplication";
import EPCSection from "./components/EPCSection";
import ElectricityBill from "./components/ElectricityBill";
import ManufacturingExcellence from "./components/ManufacturingExcellence";
import PlanetSection from "./components/PlanetSection";
import Green from "./components/Green";
import Resources from "./components/Resources";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";
import Leadership from "./components/Leadership";
import AwardsCertificate from "./components/AwardsCertificate";
import WaareeFoundation from "./components/WaareeFoundation";
function HomePage() {
  return (
    <>
      <Hero />
      <Module />
      <ProductApplication />
      <EPCSection />
      <ElectricityBill />
      <ManufacturingExcellence />
      <PlanetSection />
      <Green />
      <Resources />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/leadership" element={<Leadership/>}/>
        <Route path="/awardscertificate" element={<AwardsCertificate/>}/>
        <Route path="/waareefoundation" element={<WaareeFoundation/>}/>
      </Routes>
    </>
  );
}