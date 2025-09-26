import React from "react";
import "./styles/ProvenSuccess.css";
import img1 from "../assets/images/phone1.png"; // angled mobile mockups
import img2 from "../assets/images/addtocart.png"; // add-to-cart image
import img3 from "../assets/images/phone.png"; // phone app

const ProvenSuccess = () => {
  return (
    <section className="proven-success">
      <div className="container">
        <h2 className="section-title">
          Proven <span>Success</span> Across Projects
        </h2>
        <p className="section-subtitle">
          Explore how Techfyrox has helped startups, enterprises, and agencies
          overcome challenges, streamline operations, and launch powerful digital
          products that drive measurable growth.
        </p>

        <div className="success-card">
          {/* Left Side (images + metrics in grid) */}
          <div className="card-left">
            <div className="image-grid">
              {/* Top-left angled phone mockups */}
              <img src={img1} alt="Mockup" className="img-mockup" />

              {/* Metrics box */}
              <div className="metrics-box">
                <ul>
                  <li>+25% Conversion Rates</li>
                  <li>+45% Page Load Time</li>
                  <li>-25% Abandonment Rate</li>
                  <li>Faster Content Updates</li>
                </ul>
              </div>

              {/* Add to Cart image */}
              <img src={img2} alt="Add to Cart" className="img-small" />

              {/* Phone App */}
              <img src={img3} alt="Phone App" className="img-phone" />
            </div>
          </div>

          {/* Right Side (text) */}
          <div className="card-right">
            <h3>
              E-commerce Optimization for Global Retail{" "}
              <span className="highlight">Brand</span>
            </h3>
            <p>
              We redesigned and optimized a global retail brand’s e-commerce
              platform by improving UX, implementing a headless CMS, and boosting
              site performance — resulting in faster load times and higher
              conversion rates.
            </p>
            <button className="btn-primary">How We Did It</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProvenSuccess;
