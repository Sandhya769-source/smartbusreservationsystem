import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaBus,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaUsers,
    FaArrowRight,
    FaHistory,
    FaTimes,
    FaUserCircle
} from "react-icons/fa";

import Swal from "sweetalert2";

import "./BusBooking.css";


function BusBooking() {

    const navigate = useNavigate();


    /* =========================================
       BOOKING FORM STATE
    ========================================= */

    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [busType, setBusType] = useState("");
    const [journeyDate, setJourneyDate] = useState("");
    const [passengers, setPassengers] = useState("1");


    /* =========================================
       BOOKING HISTORY STATE
    ========================================= */

    const [showHistory, setShowHistory] = useState(false);


    /* =========================================
       SEARCH BUSES
    ========================================= */

    const handleSearch = (e) => {

        e.preventDefault();


        /* =====================================
           VALIDATION
        ===================================== */

        if (
            !from ||
            !to ||
            !busType ||
            !journeyDate ||
            !passengers
        ) {

            Swal.fire({
                icon: "warning",
                title: "Complete Your Booking",
                text:
                    "Please select From, To, Bus Type, Journey Date and Passengers.",
                confirmButtonText: "Okay",
                confirmButtonColor: "#15966b"
            });

            return;
        }


        /* =====================================
           SAME LOCATION VALIDATION
        ===================================== */

        if (from === to) {

            Swal.fire({
                icon: "error",
                title: "Invalid Route",
                text:
                    "From and To locations cannot be the same.",
                confirmButtonText: "Change Route",
                confirmButtonColor: "#15966b"
            });

            return;
        }


        /* =====================================
           GO TO AVAILABLE BUSES
        ===================================== */

        navigate("/available-buses", {

            state: {
                from: from,
                to: to,
                busType: busType,
                journeyDate: journeyDate,
                passengers: passengers
            }

        });

    };


    /* =========================================
       MY PROFILE
    ========================================= */

    const handleMyProfile = () => {

        navigate("/my-profile");

    };


    /* =========================================
       UI
    ========================================= */

    return (

        <div className="booking-page">


            {/* =====================================================
                TOP ACTION BAR
            ===================================================== */}

            <div className="booking-top-bar">


                {/* =================================================
                    MY PROFILE - TOP LEFT
                ================================================= */}

                <div className="top-left-area">

                    <button
                        type="button"
                        className="profile-button"
                        onClick={handleMyProfile}
                    >

                        <FaUserCircle />

                        <span>
                            My Profile
                        </span>

                    </button>

                </div>


                {/* =================================================
                    BOOKING HISTORY - TOP RIGHT
                ================================================= */}

                <div className="top-right-area">

                    <button
                        type="button"
                        className="history-button"
                        onClick={() => navigate("/booking-history")}
                            
                    >

                        <FaHistory />

                        <span>
                            Booking History
                        </span>

                    </button>


                    {/* =================================================
                        BOOKING HISTORY PANEL
                    ================================================= */}

                    {showHistory && (

                        <div className="history-panel">


                            {/* ===============================
                                PANEL HEADER
                            =============================== */}

                            <div className="history-panel-header">

                                <div className="history-title">

                                    <div className="history-icon">

                                        <FaHistory />

                                    </div>


                                    <div>

                                        <h3>
                                            Booking History
                                        </h3>

                                        <span>
                                            Your previous journeys
                                        </span>

                                    </div>

                                </div>


                                <button
                                    type="button"
                                    className="panel-close"
                                    onClick={() =>
                                        setShowHistory(false)
                                    }
                                >

                                    <FaTimes />

                                </button>

                            </div>


                            {/* ===============================
                                EMPTY HISTORY
                            =============================== */}

                            <div className="history-empty">

                                <div className="history-empty-icon">

                                    <FaBus />

                                </div>


                                <h4>
                                    Previous Bookings
                                </h4>


                                <p>
                                    Your completed bus bookings
                                    will appear here.
                                </p>

                            </div>

                        </div>

                    )}

                </div>

            </div>


            {/* =====================================================
                PAGE HEADER
            ===================================================== */}

            <section className="booking-header">


                <span className="booking-tag">

                    SMART BUS RESERVATION

                </span>


                <h1>

                    Book Your

                    <span>
                        Bus Journey
                    </span>

                </h1>


                <p>

                    Choose your route, bus type, travel date
                    and number of passengers.

                </p>

            </section>


            {/* =====================================================
                BOOKING SECTION
            ===================================================== */}

            <section className="booking-section">


                {/* =================================================
                    BOOKING FORM
                ================================================= */}

                <form
                    className="booking-card"
                    onSubmit={handleSearch}
                >


                    {/* =============================================
                        BOOKING ICON
                    ============================================= */}

                    <div className="booking-icon">

                        <FaBus />

                    </div>


                    {/* =============================================
                        TITLE
                    ============================================= */}

                    <h2>

                        Bus Booking

                    </h2>


                    <p className="booking-card-text">

                        Enter your journey details

                    </p>


                    {/* =============================================
                        FROM
                    ============================================= */}

                    <div className="booking-field">

                        <label>

                            <FaMapMarkerAlt />

                            From

                        </label>


                        <select
                            value={from}
                            onChange={(e) =>
                                setFrom(e.target.value)
                            }
                        >

                            <option value="">
                                Select starting location
                            </option>

                            <option value="Hyderabad">
                                Hyderabad
                            </option>

                            <option value="Vijayawada">
                                Vijayawada
                            </option>

                            <option value="Visakhapatnam">
                                Visakhapatnam
                            </option>

                            <option value="Bangalore">
                                Bangalore
                            </option>

                            <option value="Chennai">
                                Chennai
                            </option>

                            <option value="Mumbai">
                                Mumbai
                            </option>

                            <option value="Pune">
                                Pune
                            </option>

                            <option value="Delhi">
                                Delhi
                            </option>

                            <option value="Kolkata">
                                Kolkata
                            </option>

                            <option value="Tirupati">
                                Tirupati
                            </option>

                        </select>

                    </div>


                    {/* =============================================
                        TO
                    ============================================= */}

                    <div className="booking-field">

                        <label>

                            <FaMapMarkerAlt />

                            To

                        </label>


                        <select
                            value={to}
                            onChange={(e) =>
                                setTo(e.target.value)
                            }
                        >

                            <option value="">
                                Select destination
                            </option>

                            <option value="Hyderabad">
                                Hyderabad
                            </option>

                            <option value="Vijayawada">
                                Vijayawada
                            </option>

                            <option value="Visakhapatnam">
                                Visakhapatnam
                            </option>

                            <option value="Bangalore">
                                Bangalore
                            </option>

                            <option value="Chennai">
                                Chennai
                            </option>

                            <option value="Mumbai">
                                Mumbai
                            </option>

                            <option value="Pune">
                                Pune
                            </option>

                            <option value="Delhi">
                                Delhi
                            </option>

                            <option value="Kolkata">
                                Kolkata
                            </option>

                            <option value="Tirupati">
                                Tirupati
                            </option>

                        </select>

                    </div>


                    {/* =============================================
                        BUS TYPE
                    ============================================= */}

                    <div className="booking-field">

                        <label>

                            <FaBus />

                            Bus Type

                        </label>


                        <select
                            value={busType}
                            onChange={(e) =>
                                setBusType(e.target.value)
                            }
                        >

                            <option value="">
                                Select bus type
                            </option>

                            <option value="Mini Bus">
                                Mini Bus
                            </option>

                            <option value="Single Decker">
                                Single Decker Bus
                            </option>

                            <option value="Double Decker">
                                Double Decker Bus
                            </option>

                            <option value="Sleeper">
                                Sleeper Bus
                            </option>

                            <option value="Luxury">
                                Luxury Bus
                            </option>

                            <option value="Electric">
                                Electric Bus
                            </option>

                        </select>

                    </div>


                    {/* =============================================
                        JOURNEY DATE
                    ============================================= */}

                    <div className="booking-field">

                        <label>

                            <FaCalendarAlt />

                            Journey Date

                        </label>


                        <input
                            type="date"
                            value={journeyDate}
                            onChange={(e) =>
                                setJourneyDate(e.target.value)
                            }
                            min={
                                new Date()
                                    .toISOString()
                                    .split("T")[0]
                            }
                        />

                    </div>


                    {/* =============================================
                        PASSENGERS
                    ============================================= */}

                    <div className="booking-field">

                        <label>

                            <FaUsers />

                            Passengers

                        </label>


                        <select
                            value={passengers}
                            onChange={(e) =>
                                setPassengers(e.target.value)
                            }
                        >

                            <option value="1">
                                1 Passenger
                            </option>

                            <option value="2">
                                2 Passengers
                            </option>

                            <option value="3">
                                3 Passengers
                            </option>

                            <option value="4">
                                4 Passengers
                            </option>

                            <option value="5">
                                5 Passengers
                            </option>

                            <option value="6">
                                6 Passengers
                            </option>

                        </select>

                    </div>


                    {/* =============================================
                        SEARCH BUS BUTTON
                    ============================================= */}

                    <button
                        type="submit"
                        className="search-bus-btn"
                    >

                        <span>
                            Search Buses
                        </span>

                        <FaArrowRight />

                    </button>

                </form>

            </section>

        </div>

    );

}


export default BusBooking;