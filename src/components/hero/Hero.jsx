import React from "react";
import "./Hero.css";
import busImage from "../../assets/images/bus.png";

const Hero = () => {
  return (
    <section className="hero">

      {/* ================= LEFT SIDE ================= */}

      <div className="hero-left">

        {/* Tagline */}
        <span className="tagline">
          Safe • Fast • Comfortable
        </span>


        {/* Main Heading */}
        <h1>
          Smart <span>Bus</span>
          <br />
          <span>Reservation</span>
          <br />
          System
        </h1>


        {/* Description */}
        <p>
          Book buses online with real-time seat
          <br />
          availability, secure payments, and instant
          <br />
          ticket confirmation.
        </p>

      </div>


      {/* ================= RIGHT SIDE ================= */}

      <div className="hero-right">

        <div className="circle"></div>

        <img
          src={busImage}
          alt="Bus"
        />

      </div>

    </section>
  );
};

export default Hero;