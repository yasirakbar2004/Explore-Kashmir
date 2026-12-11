import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Packages from "./pages/Packages";
import Destinations from "./pages/Destinations";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Trekking from "./pages/experiences/Trekking";
import HiddenGems from "./pages/experiences/HiddenGems";
import BikeRiding from "./pages/experiences/BikeRiding";
import NightCamping from "./pages/experiences/NightCamping";
import Lakes from "./pages/experiences/Lakes";
import VideoShoots from "./pages/experiences/VideoShoots";
import Wazwan from "./pages/experiences/Wazwan";
import Honeymoon from "./pages/packages/Honeymoon";
import Family from "./pages/packages/Family";
import Adventure from "./pages/packages/Adventure";
import Winter from "./pages/packages/Winter";
import Budget from "./pages/packages/Budget";
import Luxury from "./pages/packages/Luxury";
import Srinagar from "./pages/Srinagar";
import Gulmarg from "./pages/Gulmarg";
import Pahalgam from "./pages/Pahalgam";
import Sonamarg from "./pages/Sonamarg";
import Yusmarg from "./pages/Yusmarg";
import Gurez from "./pages/Gurez";
import Doodhpathri from "./pages/Doodhpathri";
import DalLake from "./pages/DalLake";

import { Routes, Route } from "react-router-dom";
import Hero from "./components/hero/Hero";



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/experiences/trekking" element={<Trekking />} />
        <Route path="/experiences/hidden-gems" element={<HiddenGems />} />
        <Route path="/experiences/bike-riding" element={<BikeRiding />} />
        <Route path="/experiences/night-camping" element={<NightCamping />} />
        <Route path="/experiences/lakes" element={<Lakes />} />
        <Route path="/experiences/video-shoots" element={<VideoShoots />} />
        <Route path="/experiences/wazwan" element={<Wazwan />} />
        <Route path="/packages/honeymoon" element={<Honeymoon />} />
        <Route path="/packages/family" element={<Family />} />
        <Route path="/packages/adventure" element={<Adventure />} />
        <Route path="/packages/winter" element={<Winter />} />
        <Route path="/packages/budget" element={<Budget />} />
        <Route path="/packages/luxury" element={<Luxury />} />
        <Route path="/srinagar" element={<Srinagar />} />
          <Route path="/gulmarg" element={<Gulmarg />} />
          <Route path="/pahalgam" element={<Pahalgam />} />
          <Route path="/sonamarg" element={<Sonamarg />} />
          <Route path="/yusmarg" element={<Yusmarg />} />
          <Route path="/gurez" element={<Gurez />} />
        <Route path="/doodhpathri" element={<Doodhpathri />} />
        <Route path="/dallake" element={<DalLake />} />
        
      </Routes>

      <Footer />
    </>
  );
}

export default App;
