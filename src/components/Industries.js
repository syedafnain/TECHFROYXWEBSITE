import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./styles/Industries.css";

const industriesData = [
  {
    title: "FinTech Applications",
    desc: "We build secure, user-friendly platforms for digital payments, investment, and financial management.",
    img: "/images/industries1.jpg",
  },
  {
    title: "E-commerce & Retail",
    desc: "Enhancing customer experiences with tailored online shopping and retail solutions.",
    img: "/images/industries1.jpg",
  },
  {
    title: "Healthcare Tech",
    desc: "Delivering innovative solutions for patient care, hospital management, and digital health.",
    img: "/images/industries1.jpg",
  },
];

function Industries() {
  const [index, setIndex] = useState(0);

  const prevCard = () => {
    setIndex((prev) => (prev === 0 ? industriesData.length - 1 : prev - 1));
  };

  const nextCard = () => {
    setIndex((prev) => (prev === industriesData.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="industries-section">
      <h2 className="industries-title">
        Industries We <span>Serve</span>
      </h2>
      <p className="industries-subtitle">
        At Techfyrox, we combine technical excellence with industry insight to
        deliver tailored digital solutions across a wide range of sectors.
      </p>

      <div className="industries-container">
        <button className="arrow left" onClick={prevCard}>
          <FaArrowLeft />
        </button>

        <div className="card">
          <img src={industriesData[index].img} alt={industriesData[index].title} />
          <div className="overlay"></div>
          <div className="card-content">
            <h3>{industriesData[index].title} →</h3>
            <p>{industriesData[index].desc}</p>
            <button className="explore-btn">Explore</button>
          </div>
        </div>

        <button className="arrow right" onClick={nextCard}>
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}

export default Industries;
