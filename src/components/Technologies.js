


import React from "react";
import "./styles/Technologies.css";

// Font Awesome icons
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaAngular,
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaAws,
  FaDocker,
} from "react-icons/fa";

// Simple Icons
import {
  SiDjango,
  SiSpring,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiKubernetes,
  SiTerraform,
  SiFlutter,
  SiIonic,
  SiSwift,
  SiTensorflow,
  SiOpenai,
} from "react-icons/si";

function IconCircle({ children, color }) {
  return (
    <div className="icon-circle" style={{ color: color }}>
      {children}
    </div>
  );
}

function Technologies() {
  return (
    <section className="technologies">
      <h2 className="tech-title">
        Technologies <span>We Use</span>
      </h2>
      <p className="tech-subtitle">
        At Techfyrox, we work with the latest technologies and frameworks to
        build high-performance, scalable, and secure digital solutions —
        tailored to your business needs.
      </p>

      <div className="snake-container">
        {/* Frontend */}
        <div className="tech-row">
          <div className="category frontend">Frontend Techs</div>
          <div className="line">
            <div className="icons">
              <IconCircle color="#E34F26"><FaHtml5 /></IconCircle>
              <IconCircle color="#1572B6"><FaCss3Alt /></IconCircle>
              <IconCircle color="#F7DF1E"><FaJs /></IconCircle>
              <IconCircle color="#DD0031"><FaAngular /></IconCircle>
              <IconCircle color="#61DAFB"><FaReact /></IconCircle>
            </div>
          </div>
        </div>

        {/* Backend */}
        <div className="tech-row reverse">
          <div className="category backend">Backend Techs</div>
          <div className="line">
            <div className="icons">
              <IconCircle color="#007396"><FaJava /></IconCircle>
              <IconCircle color="#3776AB"><FaPython /></IconCircle>
              <IconCircle color="#092E20"><SiDjango /></IconCircle>
              <IconCircle color="#68A063"><FaNodeJs /></IconCircle>
              <IconCircle color="#6DB33F"><SiSpring /></IconCircle>
            </div>
          </div>
        </div>

        {/* Databases */}
        <div className="tech-row">
          <div className="category db">Databases</div>
          <div className="line">
            <div className="icons">
              <IconCircle color="#47A248"><SiMongodb /></IconCircle>
              <IconCircle color="#336791"><SiPostgresql /></IconCircle>
              <IconCircle color="#4479A1"><SiMysql /></IconCircle>
            </div>
          </div>
        </div>

        {/* Cloud & DevOps */}
        <div className="tech-row reverse">
          <div className="category cloud">Cloud & DevOps</div>
          <div className="line">
            <div className="icons">
              <IconCircle color="#844FBA"><SiTerraform /></IconCircle>
              <IconCircle color="#326CE5"><SiKubernetes /></IconCircle>
              <IconCircle color="#2496ED"><FaDocker /></IconCircle>
              <IconCircle color="#FF9900"><FaAws /></IconCircle>
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div className="tech-row">
          <div className="category mobile">Mobile Techs</div>
          <div className="line">
            <div className="icons">
              <IconCircle color="#02569B"><SiFlutter /></IconCircle>
              <IconCircle color="#3880FF"><SiIonic /></IconCircle>
              <IconCircle color="#FA7343"><SiSwift /></IconCircle>
              <IconCircle color="#61DAFB"><FaReact /></IconCircle>
            </div>
          </div>
        </div>

        {/* Emerging */}
        <div className="tech-row reverse">
          <div className="category emerging">Emerging Techs</div>
          <div className="line">
            <div className="icons">
              <IconCircle color="#FF6F00"><SiTensorflow /></IconCircle>
              <IconCircle color="#412991"><SiOpenai /></IconCircle>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Technologies;

