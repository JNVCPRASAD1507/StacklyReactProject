import React from "react";

import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Build Modern React Websites</h1>

        <p>
          Professional UI/UX design with
          React.js, Routing, CRUD Operations,
          APIs and Responsive Design.
        </p>

        <button
          onClick={() => navigate("/services")}
        >
          Explore Services
        </button>
      </div>
    </section>
  );
};

export default HeroSection;