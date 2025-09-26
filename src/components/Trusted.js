import React, { useState } from "react";
import "./styles/Trusted.css";

const testimonials = [
  {
    text: "Techfyrox helped us go from concept to MVP in just a few weeks. Their team felt like a true extension of ours — responsive, fast, and detail-focused.",
    author: "Aakash Verma",
    role: "Co-founder, NeoFinance",
  },
  {
    text: "We worked with Techfyrox on optimizing our SaaS platform. The results exceeded expectations and greatly impacted our business growth.",
    author: "Priya Sharma",
    role: "CTO, CloudWave",
  },
  {
    text: "Their deep expertise and dedication ensured our project launched on time with flawless performance.",
    author: "Rahul Singh",
    role: "Founder, HealthSync",
  },
];

const Trusted = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="trusted">
      <div className="container">
        <h2 className="trusted-title">
          <span>Trusted</span> by Innovators Worldwide
        </h2>
        <p className="trusted-subtitle">
          At Techfyrox, we work with the latest technologies and frameworks to
          build high-performance, scalable, and secure digital solutions —
          tailored to your business needs.
        </p>

        {/* Carousel wrapper */}
        <div className="testimonial-carousel">
          <div
            className="testimonial-track"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {testimonials.map((item, index) => (
              <div key={index} className="testimonial-card">
                <p className="testimonial-text">{item.text}</p>
                <div className="testimonial-footer">
                  <div className="stars">★★★★★</div>
                  <div className="author-info">
                    <p className="testimonial-author">{item.author}</p>
                    <p className="testimonial-role">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-controls">
          <button onClick={prevSlide}>&larr;</button>
          <button onClick={nextSlide}>&rarr;</button>
        </div>
      </div>
    </section>
  );
};

export default Trusted;
