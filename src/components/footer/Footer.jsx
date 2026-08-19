import React from "react";
import { Link } from "react-router-dom";

import {
    FaBus,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaArrowRight,
    FaRoute,
    FaTicketAlt,
    FaShieldAlt,
    FaHeadset,
    FaClock,
    FaChevronRight
} from "react-icons/fa";

import "./Footer.css";


function Footer() {

    const currentYear = new Date().getFullYear();


    return (

        <footer className="smart-footer">


            {/* =====================================================
                TOP FOOTER
            ===================================================== */}

            <div className="footer-container">


                {/* =================================================
                    BRAND SECTION
                ================================================= */}

                <div className="footer-brand-section">


                    {/* LOGO */}

                    <Link
                        to="/login"
                        className="footer-logo"
                    >

                        <div className="footer-logo-icon">
                            <FaBus />
                        </div>

                        <div className="footer-logo-text">

                            <span>
                                Smart
                            </span>

                            <strong>
                                Bus
                            </strong>

                        </div>

                    </Link>


                    {/* DESCRIPTION */}

                    <p className="footer-description">

                        Your smart travel companion for
                        comfortable, safe and reliable
                        bus journeys across India.

                    </p>


                    {/* MINI FEATURES */}

                    <div className="footer-features">


                        <div className="footer-feature">

                            <div className="feature-icon feature-green">
                                <FaShieldAlt />
                            </div>

                            <span>
                                Safe Travel
                            </span>

                        </div>


                        <div className="footer-feature">

                            <div className="feature-icon feature-blue">
                                <FaTicketAlt />
                            </div>

                            <span>
                                Easy Booking
                            </span>

                        </div>


                        <div className="footer-feature">

                            <div className="feature-icon feature-orange">
                                <FaHeadset />
                            </div>

                            <span>
                                24/7 Support
                            </span>

                        </div>


                    </div>


                    {/* SOCIAL MEDIA */}

                    <div className="footer-social-section">

                        <span>
                            Follow us
                        </span>


                        <div className="footer-social">


                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noreferrer"
                                className="social-facebook"
                                aria-label="Facebook"
                            >
                                <FaFacebookF />
                            </a>


                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                className="social-instagram"
                                aria-label="Instagram"
                            >
                                <FaInstagram />
                            </a>


                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noreferrer"
                                className="social-twitter"
                                aria-label="Twitter"
                            >
                                <FaTwitter />
                            </a>


                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                className="social-linkedin"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedinIn />
                            </a>


                        </div>

                    </div>


                </div>



                {/* =================================================
                    QUICK LINKS
                ================================================= */}

                <div className="footer-column">


                    <h3>
                        Quick Links
                    </h3>


                    <div className="footer-heading-line"></div>


                    <Link to="/login">

                        <FaChevronRight />

                        Home

                    </Link>


                    <Link to="/login?redirect=destiny">

                        <FaChevronRight />

                        Routes

                    </Link>


                    <Link to="/login?redirect=buses">

                        <FaChevronRight />

                        Buses

                    </Link>


                    <Link to="/about">

                        <FaChevronRight />

                        About Us

                    </Link>


                    <Link to="/contact">

                        <FaChevronRight />

                        Contact

                    </Link>


                </div>



                {/* =================================================
                    SERVICES
                ================================================= */}

                <div className="footer-column">


                    <h3>
                        Our Services
                    </h3>


                    <div className="footer-heading-line"></div>


                    <Link to="/login?redirect=bus-services">

                        <FaRoute />

                        AC Bus

                    </Link>


                    <Link to="/login?redirect=bus-services">

                        <FaBus />

                        Non-AC Bus

                    </Link>


                    <Link to="/login?redirect=bus-services">

                        <FaTicketAlt />

                        Sleeper Bus

                    </Link>


                    <Link to="/login?redirect=bus-services">

                        <FaBus />

                        Luxury Bus

                    </Link>


                    <Link to="/login?redirect=bus-booking">

                        <FaArrowRight />

                        Book a Bus

                    </Link>


                </div>



                {/* =================================================
                    CONTACT
                ================================================= */}

                <div className="footer-column footer-contact">


                    <h3>
                        Contact Us
                    </h3>


                    <div className="footer-heading-line"></div>


                    {/* LOCATION */}

                    <div className="contact-item">

                        <div className="contact-icon contact-location">

                            <FaMapMarkerAlt />

                        </div>

                        <div>

                            <span>
                                Visit Us
                            </span>

                            <p>
                                Hyderabad, India
                            </p>

                        </div>

                    </div>


                    {/* PHONE */}

                    <div className="contact-item">

                        <div className="contact-icon contact-phone">

                            <FaPhoneAlt />

                        </div>

                        <div>

                            <span>
                                Call Us
                            </span>

                            <p>
                                +91 98765 43210
                            </p>

                        </div>

                    </div>


                    {/* EMAIL */}

                    <div className="contact-item">

                        <div className="contact-icon contact-email">

                            <FaEnvelope />

                        </div>

                        <div>

                            <span>
                                Email Us
                            </span>

                            <p>
                                support@smartbus.com
                            </p>

                        </div>

                    </div>


                    {/* HOURS */}

                    <div className="contact-item">

                        <div className="contact-icon contact-time">

                            <FaClock />

                        </div>

                        <div>

                            <span>
                                Support Hours
                            </span>

                            <p>
                                24 Hours / 7 Days
                            </p>

                        </div>

                    </div>


                </div>


            </div>



            {/* =====================================================
                NEWSLETTER / CTA
            ===================================================== */}

            <div className="footer-cta-container">

                <div className="footer-cta">


                    <div className="cta-icon">

                        <FaBus />

                    </div>


                    <div className="cta-content">

                        <h3>
                            Ready for your next journey?
                        </h3>

                        <p>
                            Find your bus and start travelling smarter.
                        </p>

                    </div>


                    <Link
                        to="/login?redirect=bus-booking"
                        className="cta-button"
                    >

                        Book Your Bus

                        <FaArrowRight />

                    </Link>


                </div>

            </div>



            {/* =====================================================
                FOOTER BOTTOM
            ===================================================== */}

            <div className="footer-bottom">


                <div className="footer-bottom-container">


                    <p>

                        © {currentYear}

                        <strong>
                            {" "}SmartBus
                        </strong>

                        . All Rights Reserved.

                    </p>


                    <div className="footer-bottom-links">

                        <Link to="/about">
                            About
                        </Link>

                        <span>
                            •
                        </span>

                        <Link to="/contact">
                            Support
                        </Link>

                        <span>
                            •
                        </span>

                        <span>
                            Travel Smart. Travel Safe.
                        </span>

                    </div>


                </div>


            </div>


        </footer>

    );
}


export default Footer;