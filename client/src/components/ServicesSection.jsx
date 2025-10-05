import React from "react";
import "./ServicesSection.css";

const ServicesSection = () => {
  return (
    <section className="services-section">
      <div className="services-content">
        <h2>
          Experience Talrn's managed <br /> services.
        </h2>
        <p>
          Full-scale resource augmentation with a dedicated success manager to
          manage your team's performance. Book a free call with our team.
        </p>

        <div className="services-plans">
          <div className="plan-card">
            <h3>Premium Plan</h3>
            <p className="price">$160 /mo</p>
            <button>Know More</button>
          </div>

          <div className="plan-card">
            <h3>Standard Plan</h3>
            <p className="price">$0 /mo</p>
            <button>Know More</button>
          </div>

          <div className="plan-card">
            <h3>Customized Plan</h3>
            <p>Get in touch with our team</p>
            <button>Contact Us</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
