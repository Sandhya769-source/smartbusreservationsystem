import React from "react";
import { Link } from "react-router-dom";

import {
    FaBus,
    FaRoute,
    FaShieldAlt,
    FaClock,
    FaUsers,
    FaLeaf,
    FaMapMarkedAlt,
    FaStar
} from "react-icons/fa";

import "./About.css";


function About() {

    return (
        <div className="about-page">


            {/* =========================================
                HERO / HEADER
            ========================================= */}

            <section className="about-hero">

                <div className="about-hero-content">

                    <span className="about-tag">
                        ABOUT SMARTBUS
                    </span>

                    <h1>
                        Travel Smarter.
                        <span> Travel Better.</span>
                    </h1>

                    <p>
                        SmartBus is designed to make bus travel
                        simple, comfortable, safe and convenient.
                        Discover routes, explore buses and plan
                        your journey with confidence.
                    </p>

                    <div className="about-hero-buttons">

                        <Link
                            to="/login"
                            className="about-primary-btn"
                        >
                            Start Your Journey
                        </Link>

                        <Link
                            to="/login?redirect=buses"
                            className="about-secondary-btn"
                        >
                            Explore Buses
                        </Link>

                    </div>

                </div>


                {/* DECORATION */}

                <div className="about-hero-visual">

                    <div className="about-bus-circle">

                        <FaBus />

                    </div>

                    <div className="floating-card card-one">

                        <FaRoute />

                        <div>
                            <strong>
                                Smart Routes
                            </strong>

                            <span>
                                Easy journey planning
                            </span>
                        </div>

                    </div>


                    <div className="floating-card card-two">

                        <FaShieldAlt />

                        <div>
                            <strong>
                                Safe Travel
                            </strong>

                            <span>
                                Travel with confidence
                            </span>
                        </div>

                    </div>

                </div>

            </section>



            {/* =========================================
                INTRODUCTION
            ========================================= */}

            <section className="about-intro">

                <div className="section-heading">

                    <span>
                        WHO WE ARE
                    </span>

                    <h2>
                        Your Journey,
                        <strong> Our Priority</strong>
                    </h2>

                    <p>
                        SmartBus brings together modern technology
                        and convenient bus travel to create a
                        smoother experience for passengers.
                    </p>

                </div>


                <div className="intro-content">

                    <div className="intro-card">

                        <div className="intro-icon">
                            <FaBus />
                        </div>

                        <h3>
                            Smart Bus Experience
                        </h3>

                        <p>
                            Explore different bus types and
                            services through a simple and
                            user-friendly platform.
                        </p>

                    </div>


                    <div className="intro-card">

                        <div className="intro-icon">
                            <FaMapMarkedAlt />
                        </div>

                        <h3>
                            Easy Route Discovery
                        </h3>

                        <p>
                            Select your starting location and
                            destination to explore your journey
                            on an interactive map.
                        </p>

                    </div>


                    <div className="intro-card">

                        <div className="intro-icon">
                            <FaUsers />
                        </div>

                        <h3>
                            Passenger Focused
                        </h3>

                        <p>
                            Everything is designed around making
                            your bus travel experience easier
                            and more comfortable.
                        </p>

                    </div>

                </div>

            </section>



            {/* =========================================
                WHY SMARTBUS
            ========================================= */}

            <section className="why-smartbus">

                <div className="why-content">

                    <span className="section-tag">
                        WHY SMARTBUS?
                    </span>

                    <h2>
                        Built For Modern
                        <span> Bus Travel</span>
                    </h2>

                    <p>
                        From discovering the right bus to
                        finding your route, SmartBus provides
                        a simple experience from beginning
                        to destination.
                    </p>

                </div>


                <div className="features-grid">

                    {/* FEATURE 1 */}

                    <div className="feature-card">

                        <div className="feature-icon">
                            <FaClock />
                        </div>

                        <div>

                            <h3>
                                Save Time
                            </h3>

                            <p>
                                Find routes and bus information
                                quickly without unnecessary steps.
                            </p>

                        </div>

                    </div>


                    {/* FEATURE 2 */}

                    <div className="feature-card">

                        <div className="feature-icon">
                            <FaShieldAlt />
                        </div>

                        <div>

                            <h3>
                                Safe & Reliable
                            </h3>

                            <p>
                                Designed to give passengers a
                                dependable and comfortable travel
                                experience.
                            </p>

                        </div>

                    </div>


                    {/* FEATURE 3 */}

                    <div className="feature-card">

                        <div className="feature-icon">
                            <FaRoute />
                        </div>

                        <div>

                            <h3>
                                Easy Routes
                            </h3>

                            <p>
                                Discover your journey between
                                different locations with ease.
                            </p>

                        </div>

                    </div>


                    {/* FEATURE 4 */}

                    <div className="feature-card">

                        <div className="feature-icon">
                            <FaLeaf />
                        </div>

                        <div>

                            <h3>
                                Smart & Sustainable
                            </h3>

                            <p>
                                Explore modern transportation
                                options including electric buses.
                            </p>

                        </div>

                    </div>

                </div>

            </section>



            {/* =========================================
                STATS
            ========================================= */}

            <section className="about-stats">

                <div className="stats-container">

                    <div className="stat-item">

                        <FaBus />

                        <h2>
                            6+
                        </h2>

                        <p>
                            Bus Types
                        </p>

                    </div>


                    <div className="stat-item">

                        <FaRoute />

                        <h2>
                            10+
                        </h2>

                        <p>
                            Destinations
                        </p>

                    </div>


                    <div className="stat-item">

                        <FaUsers />

                        <h2>
                            1000+
                        </h2>

                        <p>
                            Travel Experiences
                        </p>

                    </div>


                    <div className="stat-item">

                        <FaStar />

                        <h2>
                            4.8
                        </h2>

                        <p>
                            Travel Experience
                        </p>

                    </div>

                </div>

            </section>



            {/* =========================================
                CALL TO ACTION
            ========================================= */}

            <section className="about-cta">

                <div className="cta-content">

                    <div className="cta-icon">

                        <FaBus />

                    </div>

                    <h2>
                        Ready to Start Your Journey?
                    </h2>

                    <p>
                        Explore SmartBus and discover a
                        better way to plan your next journey.
                    </p>

                    <Link
                        to="/login"
                        className="cta-button"
                    >
                        Get Started
                    </Link>

                </div>

            </section>

        </div>
    );
}


export default About;