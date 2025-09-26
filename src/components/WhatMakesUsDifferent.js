

import React from "react";
import { FaUsers, FaForward, FaBox, FaMoneyBillWave, FaUserTie } from "react-icons/fa";
import { TbArrowsShuffle } from "react-icons/tb";
import "./styles/WhatMakesUsDifferent.css";

const WhatMakesUsDifferent = () => {
  const cards = [
    {
      id: 1,
      title: "Full-Cycle Development",
      desc: "From idea to execution — we handle product strategy, design, development & support.",
      icon: <TbArrowsShuffle />,
      
      color: "white",
    },
    {
      id: 2,
      title: "Expert Team",
      desc: "A talented team of developers, designers & engineers committed to quality delivery.",
      icon: <FaUsers />,
      color: "orange",
    },
    {
      id: 3,
      title: "Speed with Quality",
      desc: "Agile workflows that get your product to market fast — without cutting corners.",
      icon: <FaForward />,
      color: "white",
    },
    {
      id: 4,
      title: "Total Product Ownership",
      desc: "We own every detail — from first sketch to final deployment.",
      icon: <FaBox />,
      color: "orange",
    },
    {
      id: 5,
      title: "Affordable Pricing",
      desc: "We offer scalable, cost-effective solutions tailored to your budget — can innovate without overspending.",
      icon: <FaMoneyBillWave />,
      color: "white",
    },
    {
      id: 6,
      title: "People-First Process",
      desc: "We build relationships first, then solutions — because partnerships fuel success.",
      icon: <FaUserTie />,
      color: "orange",
    },
  ];

  return (
    <section className="different-section">
      <h2 className="different-title">
        What Makes <span>Us</span> Different
      </h2>
      <p className="different-subtitle">
        Choosing the right tech partner makes all the difference. At Techfyrox, we combine innovation, agility, 
        and deep technical expertise to deliver measurable impact — every time.
      </p>

      <div className="different-grid">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`different-card ${card.color === "orange" ? "orange" : "white"}`}
          >
            <div className="icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhatMakesUsDifferent;
