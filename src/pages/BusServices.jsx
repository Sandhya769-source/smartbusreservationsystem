import React from "react";
import {
    FaSnowflake,
    FaWind,
    FaBed,
    FaChair,
    FaStar,
    FaBus
} from "react-icons/fa";

import "./BusServices.css";

function BusServices() {

    const services = [
        {
            icon: <FaSnowflake />,
            title: "AC Buses",
            description:
                "Enjoy a cool, comfortable and relaxing journey with our air-conditioned buses."
        },
        {
            icon: <FaWind />,
            title: "Non-AC Buses",
            description:
                "Affordable and convenient buses for budget-friendly travel."
        },
        {
            icon: <FaBed />,
            title: "Sleeper Buses",
            description:
                "Relax throughout your journey with spacious and comfortable sleeper berths."
        },
        {
            icon: <FaChair />,
            title: "Seater Buses",
            description:
                "Travel comfortably with well-designed seating and a pleasant journey experience."
        },
        {
            icon: <FaStar />,
            title: "Luxury Buses",
            description:
                "Experience premium travel with extra comfort and modern facilities."
        },
        {
            icon: <FaBus />,
            title: "Government Buses",
            description:
                "Reliable and economical public transportation for everyday journeys."
        }
    ];

    return (

        <div className="bus-services-page">

            {/* ================= HEADER ================= */}

            <section className="services-header">

                <span className="services-tagline">
                    Travel Your Way
                </span>

                <h1>
                    Our <span>Bus Services</span>
                </h1>

                <p>
                    Choose the perfect bus service for your journey.
                    <br />
                    Comfortable, safe and convenient travel for everyone.
                </p>

            </section>


            {/* ================= SERVICES ================= */}

            <section className="services-section">

                <div className="services-container">

                    {services.map((service, index) => (

                        <div
                            className="service-card"
                            key={index}
                        >

                            <div className="service-icon">
                                {service.icon}
                            </div>

                            <h2>
                                {service.title}
                            </h2>

                            <p>
                                {service.description}
                            </p>

                            <button className="service-btn">
                                View Buses
                            </button>

                        </div>

                    ))}

                </div>

            </section>

        </div>
    );
}

export default BusServices;