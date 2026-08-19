import React, { useState } from "react";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaPaperPlane,
    FaHeadset,
    FaBus,
    FaQuestionCircle
} from "react-icons/fa";

import Swal from "sweetalert2";

import "./Contact.css";


function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });


    /* =========================================
       HANDLE INPUT
    ========================================= */

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    /* =========================================
       HANDLE SUBMIT
    ========================================= */

    const handleSubmit = (e) => {

        e.preventDefault();


        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {

            Swal.fire({
                icon: "warning",
                title: "Missing Information",
                text: "Please fill in all the fields.",
                confirmButtonText: "Okay",
                confirmButtonColor: "#15966b"
            });

            return;
        }


        Swal.fire({
            icon: "success",
            title: "Message Sent!",
            text: "Thank you for contacting SmartBus. Our team will get back to you soon.",
            confirmButtonText: "Done",
            confirmButtonColor: "#15966b"
        });


        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });

    };


    return (

        <div className="contact-page">


            {/* =========================================
                HERO
            ========================================= */}

            <section className="contact-hero">

                <div className="contact-hero-content">

                    <span className="contact-tag">
                        CONTACT SMARTBUS
                    </span>

                    <h1>
                        We're Here
                        <span> To Help.</span>
                    </h1>

                    <p>
                        Have a question about routes, buses or
                        your journey? Get in touch with our
                        SmartBus support team.
                    </p>

                </div>


                <div className="contact-hero-icon">

                    <div className="contact-bus-circle">

                        <FaHeadset />

                    </div>

                </div>

            </section>



            {/* =========================================
                CONTACT INFORMATION
            ========================================= */}

            <section className="contact-info-section">

                <div className="contact-section-heading">

                    <span>
                        GET IN TOUCH
                    </span>

                    <h2>
                        How Can We
                        <strong> Help You?</strong>
                    </h2>

                    <p>
                        Choose the easiest way to reach
                        our team.
                    </p>

                </div>


                <div className="contact-info-grid">


                    {/* PHONE */}

                    <div className="contact-info-card">

                        <div className="contact-info-icon">

                            <FaPhoneAlt />

                        </div>

                        <h3>
                            Call Us
                        </h3>

                        <p>
                            Speak directly with our
                            support team.
                        </p>

                        <a href="tel:+919876543210">
                            +91 98765 43210
                        </a>

                    </div>


                    {/* EMAIL */}

                    <div className="contact-info-card">

                        <div className="contact-info-icon">

                            <FaEnvelope />

                        </div>

                        <h3>
                            Email Us
                        </h3>

                        <p>
                            Send us your questions
                            anytime.
                        </p>

                        <a href="mailto:support@smartbus.com">
                            support@smartbus.com
                        </a>

                    </div>


                    {/* LOCATION */}

                    <div className="contact-info-card">

                        <div className="contact-info-icon">

                            <FaMapMarkerAlt />

                        </div>

                        <h3>
                            Visit Us
                        </h3>

                        <p>
                            Our SmartBus support
                            office is located at
                        </p>

                        <span>
                            Hyderabad, India
                        </span>

                    </div>


                    {/* SUPPORT HOURS */}

                    <div className="contact-info-card">

                        <div className="contact-info-icon">

                            <FaClock />

                        </div>

                        <h3>
                            Support Hours
                        </h3>

                        <p>
                            Our support team is
                            available during
                        </p>

                        <span>
                            9:00 AM - 8:00 PM
                        </span>

                    </div>

                </div>

            </section>



            {/* =========================================
                CONTACT FORM
            ========================================= */}

            <section className="contact-form-section">

                <div className="contact-form-container">


                    {/* LEFT CONTENT */}

                    <div className="contact-form-info">

                        <span className="form-tag">
                            SEND US A MESSAGE
                        </span>

                        <h2>
                            Let's Start a
                            <span> Conversation.</span>
                        </h2>

                        <p>
                            Whether you have a question,
                            suggestion or need assistance,
                            we're ready to help.
                        </p>


                        <div className="form-benefits">


                            <div className="form-benefit">

                                <div>
                                    <FaBus />
                                </div>

                                <span>
                                    Bus & Route Support
                                </span>

                            </div>


                            <div className="form-benefit">

                                <div>
                                    <FaHeadset />
                                </div>

                                <span>
                                    Friendly Customer Support
                                </span>

                            </div>


                            <div className="form-benefit">

                                <div>
                                    <FaClock />
                                </div>

                                <span>
                                    Quick Response
                                </span>

                            </div>

                        </div>

                    </div>



                    {/* FORM */}

                    <div className="contact-form-card">

                        <form onSubmit={handleSubmit}>


                            {/* NAME */}

                            <div className="form-group">

                                <label>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />

                            </div>


                            {/* EMAIL */}

                            <div className="form-group">

                                <label>
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />

                            </div>


                            {/* SUBJECT */}

                            <div className="form-group">

                                <label>
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="What can we help you with?"
                                    value={formData.subject}
                                    onChange={handleChange}
                                />

                            </div>


                            {/* MESSAGE */}

                            <div className="form-group">

                                <label>
                                    Message
                                </label>

                                <textarea
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                />

                            </div>


                            {/* BUTTON */}

                            <button
                                type="submit"
                                className="send-message-btn"
                            >

                                <span>
                                    Send Message
                                </span>

                                <FaPaperPlane />

                            </button>

                        </form>

                    </div>

                </div>

            </section>



            {/* =========================================
                FAQ
            ========================================= */}

            <section className="contact-help">

                <div className="help-icon">

                    <FaQuestionCircle />

                </div>

                <div className="help-content">

                    <span>
                        NEED MORE HELP?
                    </span>

                    <h2>
                        We're Always Ready to Help.
                    </h2>

                    <p>
                        Our support team is here to make
                        your SmartBus experience easier
                        from start to destination.
                    </p>

                </div>

                <a
                    href="tel:+919876543210"
                    className="help-button"
                >
                    Contact Support
                </a>

            </section>

        </div>
    );
}


export default Contact;