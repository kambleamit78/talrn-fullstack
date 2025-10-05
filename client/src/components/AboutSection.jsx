import React from "react";
import "./AboutSection.css";

const AboutSection = () => {
  return (
    <section className="about-section">

    {/* Explore + Discover Text Section */}
      <div className="explore-text">
        <p>
          Explore <b>411+ iOS developers</b> from <b>71+ countries</b>, delivering
          <b> 2516+ projects.</b>
        </p>
        <p>
          Discover <b>102+ industry experts</b> in Ecommerce, Health and Fitness &
          more with <b>326+ technology specialists</b> in Swift, Objective-C & more.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="cta-box">
        <h2>Augment your team with highly-skilled iOS Developers</h2>
        <button className="view-btn">View Profiles</button>
      </div>

      <div className="about-container">

        {/* Left Column - Image */}
        <div className="about-image">
          <img
            src="https://talrn.com/assets/img/team.webp"
            alt="Talrn Team"
          />
        </div>

        {/* Right Column - Text */}
        <div className="about-content">
          <h2>
            Scale your team with Talrn's immediately available resources
          </h2>
          <p>
            Find pre-vetted iOS developers that have previously worked in the same
            industry instantly.
          </p>
          <p>
            Explore <b>411+ iOS developers</b> from <b>71+ countries</b>, delivering{" "}
            <b>2516+ projects</b>. Discover <b>102+ industry experts</b> across
            <b> Ecommerce</b>, <b>Health & Fitness</b>, <b>Finance</b>, and more,
            with <b>326+ Swift and Objective-C specialists</b>.
          </p>

          {/* Industry Buttons */}
          <div className="industry-buttons">
            <button>Healthcare</button>
            <button>Automotive</button>
            <button>Banking</button>
            <button>Capital Markets</button>
            <button>Travel</button>
            <button>Digital Commerce</button>
          </div>
        </div>
      </div>

      {/* ---- Bottom Feature Section ---- */}
      <div className="feature-section">
        <h2>Talrn is the world’s largest network of top iOS talent.</h2>
        <p className="feature-subtext">
          Save 70% on staff costs, while driving innovation & growth. Guaranteed.
        </p>

        <div className="feature-cards">
          <div className="feature-card">
            <h3>Featured works on Talrn</h3>
            <p>Explore the best works delivered by developers</p>
            <span className="arrow">→</span>
          </div>

          <div className="feature-card">
            <h3>See all profiles on Talrn</h3>
            <p>Discover top developer profiles available on Talrn</p>
            <span className="arrow">→</span>
          </div>

          <div className="feature-card">
            <h3>Apply as a developer</h3>
            <p>Start your journey as a developer with Talrn</p>
            <span className="arrow">→</span>
          </div>
        </div>

        <div className="client-section">
          <h3>
            We’ve helped <span>250+</span> clients outsource their software development
          </h3>
          <p>And just to name a few...</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
