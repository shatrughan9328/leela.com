
import React from "react";
// import ExperienceComponent from "../components/Experience";
import Navbar from "../components/Navbar";
import ExperienceComponent from "../components/Experience";
import Footer from "../components/Footer";
import Loyalty from "../components/Loyalty";
import FAQ from "../components/FAQ";

const ExperiencePage = () => {
  return (
    <>
        <Navbar/>
      <ExperienceComponent />
      <Loyalty/>
      <FAQ/>
      <Footer/>
    </>
  );
};

export default ExperiencePage;
