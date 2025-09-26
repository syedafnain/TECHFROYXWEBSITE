import React from "react";
// import Hero from "../components/Hero";
// import Services from "../components/Services";
import WhatMakesUsDifferent from "../components/WhatMakesUsDifferent";
import ProvenSuccess from "../components/ProvenSuccess";
import Industries from "../components/Industries";
import Technologies from "../components/Technologies";
import Trusted from "../components/Trusted";
import Perspectives from "../components/Perspectives"; 
import Contact from "../components/Contact"; 

function Home() {
  return (
    <>
      {/* <Hero />
      <Services /> */}
      <WhatMakesUsDifferent />
      <ProvenSuccess />
      <Industries />
      <Technologies />
      <Trusted />
      <Perspectives />
      <Contact />
    </>
  );
}

export default Home;
