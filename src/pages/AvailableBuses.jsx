import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    FaBus,
    FaSnowflake,
    FaClock,
    FaChair,
    FaStar,
    FaArrowRight,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaUsers
} from "react-icons/fa";

import "./AvailableBuses.css";


function AvailableBuses() {

    const location = useLocation();
    const navigate = useNavigate();


    /* =====================================================
       GET BOOKING DATA
    ===================================================== */

    const bookingData = location.state;


    /* =====================================================
       NO BOOKING DATA
    ===================================================== */

    if (!bookingData) {

        return (

            <div className="available-page">

                <div className="available-empty">

                    <div className="empty-icon">
                        <FaBus />
                    </div>

                    <h2>
                        No Booking Details Found
                    </h2>

                    <p>
                        Please search for buses first.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/bus-booking")
                        }
                    >
                        Back to Bus Booking
                    </button>

                </div>

            </div>

        );

    }


    /* =====================================================
       BOOKING DATA
    ===================================================== */

    const {
        from,
        to,
        busType,
        journeyDate,
        passengers
    } = bookingData;


    /* =====================================================
       BUS DATA
    ===================================================== */

    const buses = [

        {
            id: 1,
            name: "Smart Express",
            type: "Sleeper",
            displayType: "AC Sleeper",
            departure: "06:30 AM",
            arrival: "11:30 AM",
            duration: "5h",
            seats: 18,
            rating: "4.8",
            price: 650,
            ac: true
        },

        {
            id: 2,
            name: "Green Line Travels",
            type: "Sleeper",
            displayType: "AC Sleeper",
            departure: "08:00 AM",
            arrival: "01:15 PM",
            duration: "5h 15m",
            seats: 25,
            rating: "4.7",
            price: 550,
            ac: true
        },

        {
            id: 3,
            name: "Smart Double Express",
            type: "Double Decker",
            displayType: "AC Double Decker",
            departure: "10:30 AM",
            arrival: "03:30 PM",
            duration: "5h",
            seats: 70,
            rating: "4.8",
            price: 800,
            ac: true
        },

        {
            id: 4,
            name: "Night Rider",
            type: "Sleeper",
            displayType: "AC Sleeper",
            departure: "09:00 PM",
            arrival: "05:30 AM",
            duration: "8h 30m",
            seats: 36,
            rating: "4.9",
            price: 1100,
            ac: true
        },

        {
            id: 5,
            name: "Premium Travels",
            type: "Luxury",
            displayType: "Luxury AC",
            departure: "06:00 PM",
            arrival: "11:00 PM",
            duration: "5h",
            seats: 32,
            rating: "4.9",
            price: 1250,
            ac: true
        },

        {
            id: 6,
            name: "Eco Smart",
            type: "Electric",
            displayType: "Electric AC",
            departure: "08:00 AM",
            arrival: "12:30 PM",
            duration: "4h 30m",
            seats: 40,
            rating: "4.6",
            price: 700,
            ac: true
        },

        {
            id: 7,
            name: "City Rider",
            type: "Mini Bus",
            displayType: "AC Mini Bus",
            departure: "07:30 AM",
            arrival: "11:00 AM",
            duration: "3h 30m",
            seats: 20,
            rating: "4.5",
            price: 450,
            ac: true
        },

        {
            id: 8,
            name: "Metro Comfort",
            type: "Single Decker",
            displayType: "AC Seater",
            departure: "09:30 AM",
            arrival: "02:00 PM",
            duration: "4h 30m",
            seats: 42,
            rating: "4.7",
            price: 650,
            ac: true
        }

    ];


    /* =====================================================
       FILTER BUSES
    ===================================================== */

    const availableBuses = buses.filter(
        (bus) => bus.type === busType
    );


    /* =====================================================
       FORMAT DATE
    ===================================================== */

    const formattedDate = journeyDate
        ? new Date(
            `${journeyDate}T00:00:00`
        ).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
        : "Not selected";


    /* =====================================================
       SELECT BUS
    ===================================================== */

    const handleSelectBus = (bus) => {

        navigate("/booking-payment", {

            state: {

                bus: bus,

                from: from,

                to: to,

                busType: busType,

                journeyDate: journeyDate,

                passengers: passengers

            }

        });

    };


    /* =====================================================
       UI
    ===================================================== */

    return (

        <div className="available-page">


            {/* =================================================
                PAGE HEADER
            ================================================= */}

            <section className="available-header">

                <span className="available-tag">
                    SMARTBUS RESERVATION
                </span>

                <h1>
                    Available <strong>Buses</strong>
                </h1>

                <p>
                    Choose the bus that best suits your journey.
                </p>

            </section>


            {/* =================================================
                JOURNEY SUMMARY
            ================================================= */}

            <section className="journey-summary">


                {/* FROM */}

                <div className="journey-location">

                    <div className="location-label">

                        <FaMapMarkerAlt />

                        <span>
                            FROM
                        </span>

                    </div>

                    <h2>
                        {from}
                    </h2>

                </div>


                {/* ARROW */}

                <div className="journey-arrow">

                    <FaArrowRight />

                </div>


                {/* TO */}

                <div className="journey-location">

                    <div className="location-label">

                        <FaMapMarkerAlt />

                        <span>
                            TO
                        </span>

                    </div>

                    <h2>
                        {to}
                    </h2>

                </div>


                {/* JOURNEY DETAILS */}

                <div className="journey-details">


                    {/* DATE */}

                    <div className="journey-detail">

                        <div className="journey-detail-icon">

                            <FaCalendarAlt />

                        </div>

                        <div>

                            <small>
                                JOURNEY DATE
                            </small>

                            <strong>
                                {formattedDate}
                            </strong>

                        </div>

                    </div>


                    {/* BUS TYPE */}

                    <div className="journey-detail">

                        <div className="journey-detail-icon">

                            <FaBus />

                        </div>

                        <div>

                            <small>
                                BUS TYPE
                            </small>

                            <strong>
                                {busType}
                            </strong>

                        </div>

                    </div>


                    {/* PASSENGERS */}

                    <div className="journey-detail">

                        <div className="journey-detail-icon">

                            <FaUsers />

                        </div>

                        <div>

                            <small>
                                PASSENGERS
                            </small>

                            <strong>
                                {passengers} Passenger
                                {Number(passengers) > 1
                                    ? "s"
                                    : ""}
                            </strong>

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                AVAILABLE OPTIONS
            ================================================= */}

            <section className="available-options">


                {/* RESULTS HEADER */}

                <div className="options-heading">

                    <div>

                        <span>
                            AVAILABLE OPTIONS
                        </span>

                        <h2>
                            {availableBuses.length}{" "}
                            {availableBuses.length === 1
                                ? "Bus"
                                : "Buses"}{" "}
                            Found
                        </h2>

                    </div>

                    <div className="result-route">

                        {from}

                        <span>
                            →
                        </span>

                        {to}

                    </div>

                </div>


                {/* =================================================
                    BUS RESULTS
                ================================================= */}

                <div className="bus-results">


                    {availableBuses.map((bus) => (

                        <div
                            className="available-bus-card"
                            key={bus.id}
                        >


                            {/* ================================
                                BUS ICON
                            ================================= */}

                            <div className="available-bus-icon">

                                <FaBus />

                            </div>


                            {/* ================================
                                BUS INFORMATION
                            ================================= */}

                            <div className="available-bus-info">

                                <h3>
                                    {bus.name}
                                </h3>

                                <span className="bus-type">
                                    {bus.displayType}
                                </span>


                                {/* FEATURES */}

                                <div className="bus-features">


                                    {bus.ac && (

                                        <span>

                                            <FaSnowflake />

                                            AC

                                        </span>

                                    )}


                                    <span>

                                        <FaClock />

                                        {bus.duration}

                                    </span>


                                    <span>

                                        <FaChair />

                                        {bus.seats} Seats

                                    </span>


                                    <span>

                                        <FaStar />

                                        {bus.rating}

                                    </span>

                                </div>

                            </div>


                            {/* ================================
                                TIMING
                            ================================= */}

                            <div className="bus-timing">

                                <div className="time-item">

                                    <small>
                                        DEPARTURE
                                    </small>

                                    <strong>
                                        {bus.departure}
                                    </strong>

                                </div>


                                <div className="duration-line">

                                    <span></span>

                                    <div>
                                        {bus.duration}
                                    </div>

                                    <span></span>

                                </div>


                                <div className="time-item">

                                    <small>
                                        ARRIVAL
                                    </small>

                                    <strong>
                                        {bus.arrival}
                                    </strong>

                                </div>

                            </div>


                            {/* ================================
                                PRICE
                            ================================= */}

                            <div className="bus-price">

                                <small>
                                    Starting from
                                </small>

                                <h2>
                                    ₹{bus.price}
                                </h2>

                                <span>
                                    per passenger
                                </span>

                            </div>


                            {/* ================================
                                SELECT BUS
                            ================================= */}

                            <button
                                type="button"
                                className="select-bus-button"
                                onClick={() =>
                                    handleSelectBus(bus)
                                }
                            >

                                Select Bus

                                <FaArrowRight />

                            </button>

                        </div>

                    ))}

                </div>


                {/* =================================================
                    NO BUSES
                ================================================= */}

                {availableBuses.length === 0 && (

                    <div className="no-buses">

                        <div className="no-buses-icon">

                            <FaBus />

                        </div>

                        <h3>
                            No Buses Found
                        </h3>

                        <p>
                            No buses are available for the
                            selected bus type.
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/bus-booking")
                            }
                        >
                            Search Again
                        </button>

                    </div>

                )}

            </section>

        </div>

    );

}


export default AvailableBuses;