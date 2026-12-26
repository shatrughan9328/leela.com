
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Curosel from "./components/Curosel";
import Hotel_Resorts from "./components/Hotel_Resorts";
import About from "./components/About";
import Curatedoffers from "./components/Curatedoffers";
import Experience from "./components/Experience";
import Loyalty from "./components/Loyalty";
import Footer from "./components/Footer";
import FAQ from "./components/FAQ";
import Contact_us from "./pages/Contact_us";

import OfferPage from "./pages/Offer";
import ExperiencePage from "./pages/Experience";
import LoginPage from "./pages/Login";
import Sidebar from "./components/Sidebar";

import "@fortawesome/fontawesome-free/css/all.min.css";

function Home() {
  return (
    <>
      <Navbar />
      <Curosel />
      <Hotel_Resorts />
      <About />
      <Curatedoffers />
      <Experience />
      <Sidebar />
      <FAQ />
      <Loyalty />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/offer" element={<OfferPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/Contact_us" element={<Contact_us />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
