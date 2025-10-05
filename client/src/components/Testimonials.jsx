import React, { useEffect, useState } from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const [logos, setLogos] = useState([]);

  // Fetch logos from API (local JSON or direct embed)
  useEffect(() => {
    // You can keep this JSON in /public/news.json OR directly set array here
    const data = [
      { name: "Brand 1", image: "https://talrn.com/assets/img/brands/z1.webp" },
      { name: "Brand 2", image: "https://talrn.com/assets/img/brands/z2.webp" },
      { name: "Brand 3", image: "https://talrn.com/assets/img/brands/z4.webp" },
      { name: "Brand 4", image: "https://talrn.com/assets/img/brands/z3.webp" }
    ];
    setLogos(data);
  }, []);

  return (
    <section className="testimonials-section">
      {/* News Section */}
      <div className="news">
        <h2>
          <span className="highlight">Talrn</span> in the news
        </h2>
        <p>
          We are recognized as one of the leading platforms for on-demand
          talent.
        </p>

        <div className="logos">
          {logos.map((logo, idx) => (
            <img key={idx} src={logo.image} alt={logo.name} />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta">
        <div className="cta-left">
          <h3>Start your outsourcing journey today</h3>
          <div className="features">
            <span>✔ Independent</span>
            <span>✔ Secure</span>
            <span>✔ Transparent</span>
          </div>
        </div>
        <div className="cta-right">
          <button>View Profiles</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
