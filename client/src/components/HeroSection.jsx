import React, { useEffect, useState } from "react";
import "./HeroSection.css";

const HeroSection = () => {
  const [developers, setDevelopers] = useState([]);

  // Simulating API call (replace with real API later)
  useEffect(() => {
    const data = [
      {
        id: 1,
        name: "Kumar J",
        role: "Senior iOS Developer",
        company: "McDonald's",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        id: 2,
        name: "Thummar B",
        role: "iOS Developer",
        company: "Capgemini",
        img: "https://randomuser.me/api/portraits/men/44.jpg",
      },
      {
        id: 3,
        name: "Garg R",
        role: "Senior iOS Developer",
        company: "PayTM",
        img: "https://randomuser.me/api/portraits/men/56.jpg",
      },
      {
        id: 4,
        name: "Pradhan R",
        role: "Lead iOS Developer",
        company: "Standard Chartered",
        img: "https://randomuser.me/api/portraits/men/22.jpg",
      },
    ];
    setDevelopers(data);
  }, []);

  return (
    <section className="hero-section">
      


      {/* Text Content */}
      <div className="hero-text">
        <h1>Find & Hire iOS Developers with Ease</h1>
        <p>
          Bring the right talent to your team effortlessly with Talrn. Hire
          pre-vetted remote iOS developers within 48 hours.
        </p>

        <div className="email-input-container">
          <input
            type="email"
            placeholder="Your work email"
            className="email-input"
          />
          <button className="hire-btn">Hire iOS Dev</button>
        </div>
      </div>

      {/* Developer Cards Slider */}
      <div className="dev-slider">
        {developers.map((dev) => (
          <div key={dev.id} className="dev-card">
            <img src={dev.img} alt={dev.name} className="dev-img" />
            <h3>{dev.name}</h3>
            <p className="role">{dev.role}</p>
            <p className="company">
              Worked at <b>{dev.company}</b>
            </p>
          </div>
        ))}
      </div>

    
    </section>
  );
};

export default HeroSection;
