import React, { useEffect, useState } from "react";

import {
    FaBus,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaUsers,
    FaCheckCircle,
    FaArrowLeft,
    FaTicketAlt,
    FaCreditCard,
    FaMoneyBillWave
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import Swal from "sweetalert2";

import "./BookingHistory.css";


function BookingHistory() {

    const navigate = useNavigate();


    /* =========================================
       STATE
    ========================================= */

    const [bookings, setBookings] = useState([]);

    const [loading, setLoading] = useState(true);


    /* =========================================
       GET BOOKING HISTORY
    ========================================= */

    useEffect(() => {

        const fetchBookingHistory = async () => {

            try {

                const currentUser =
                    localStorage.getItem(
                        "smartBusCurrentUser"
                    );


                /* =================================
                   USER NOT LOGGED IN
                ================================= */

                if (!currentUser) {

                    setBookings([]);

                    setLoading(false);

                    return;
                }


                const user =
                    JSON.parse(currentUser);


                if (!user.username) {

                    setBookings([]);

                    setLoading(false);

                    return;
                }


                /* =================================
                   GET BOOKING HISTORY
                ================================= */

                const response =
                    await axios.get(
                        `http://localhost:8080/api/bookings/history/${encodeURIComponent(
                            user.username
                        )}`
                    );


                setBookings(
                    Array.isArray(response.data)
                        ? response.data
                        : []
                );


            } catch (error) {

                console.error(
                    "Booking History Error:",
                    error
                );


                if (error.response) {

                    Swal.fire({

                        icon: "error",

                        title: "Unable to Load History",

                        text:
                            typeof error.response.data === "string"
                                ? error.response.data
                                : "Unable to load your booking history.",

                        confirmButtonText: "Okay",

                        confirmButtonColor: "#15966b"

                    });

                } else {

                    Swal.fire({

                        icon: "error",

                        title: "Server Error",

                        text:
                            "Unable to connect to the SmartBus server. Please make sure the Spring Boot backend is running.",

                        confirmButtonText: "Okay",

                        confirmButtonColor: "#15966b"

                    });

                }


                setBookings([]);

            } finally {

                setLoading(false);

            }

        };


        fetchBookingHistory();

    }, []);


    /* =========================================
       FORMAT DATE
    ========================================= */

    const formatDate = (date) => {

        if (!date) {

            return "Not available";

        }


        const formattedDate =
            new Date(date);


        if (
            isNaN(
                formattedDate.getTime()
            )
        ) {

            return date;

        }


        return formattedDate.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    /* =========================================
       FORMAT AMOUNT
    ========================================= */

    const formatAmount = (amount) => {

        if (
            amount === null ||
            amount === undefined ||
            amount === ""
        ) {

            return "₹0.00";

        }


        return `₹${Number(amount).toLocaleString(
            "en-IN",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        )}`;

    };


    /* =========================================
       BACK TO BUS BOOKING
    ========================================= */

    const handleBack = () => {

        navigate("/bus-booking");

    };


    /* =========================================
       GET BOOKING STATUS CLASS
    ========================================= */

    const getBookingStatusClass = (status) => {

        if (
            String(status).toUpperCase() ===
            "CANCELLED"
        ) {

            return "status-cancelled";

        }


        if (
            String(status).toUpperCase() ===
            "PENDING"
        ) {

            return "status-pending";

        }


        return "status-confirmed";

    };


    /* =========================================
       UI
    ========================================= */

    return (

        <div className="booking-history-page">


            {/* =====================================
                HEADER
            ===================================== */}

            <section className="history-page-header">

                <span className="history-page-tag">
                    SMART BUS RESERVATION
                </span>


                <h1>

                    Booking

                    <span>
                        History
                    </span>

                </h1>


                <p>
                    View your previous bus bookings
                    and important payment details.
                </p>

            </section>


            {/* =====================================
                MAIN CONTENT
            ===================================== */}

            <section className="history-content">


                {/* =================================
                    BACK BUTTON
                ================================= */}

                <button
                    type="button"
                    className="history-back-btn"
                    onClick={handleBack}
                >

                    <FaArrowLeft />

                    <span>
                        Back to Bus Booking
                    </span>

                </button>


                {/* =================================
                    SECTION HEADER
                ================================= */}

                <div className="history-section-title">

                    <div className="history-title-icon">

                        <FaTicketAlt />

                    </div>


                    <div>

                        <h2>
                            Your Previous Bookings
                        </h2>

                        <p>
                            Your important booking
                            and payment information
                        </p>

                    </div>

                </div>


                {/* =================================
                    LOADING
                ================================= */}

                {loading ? (

                    <div className="history-empty-card">

                        <div className="no-history-icon">

                            <FaBus />

                        </div>


                        <h3>
                            Loading Booking History...
                        </h3>


                        <p>
                            Please wait while we retrieve
                            your previous bookings.
                        </p>

                    </div>

                ) : bookings.length === 0 ? (

                    /* =================================
                       NO BOOKINGS
                    ================================= */

                    <div className="history-empty-card">

                        <div className="no-history-icon">

                            <FaBus />

                        </div>


                        <h3>
                            No Booking History
                        </h3>


                        <p>
                            You have not made any bus bookings yet.
                            Your previous bookings will appear here
                            after you complete a booking.
                        </p>


                        <button
                            type="button"
                            className="start-booking-btn"
                            onClick={handleBack}
                        >

                            <FaBus />

                            Start Booking

                        </button>

                    </div>

                ) : (

                    /* =================================
                       BOOKING LIST
                    ================================= */

                    <div className="booking-history-list">

                        {bookings.map(
                            (booking, index) => (

                                <article
                                    className="history-booking-card"
                                    key={
                                        booking.id ||
                                        index
                                    }
                                >


                                    {/* =================================
                                        CARD HEADER
                                    ================================= */}

                                    <div className="history-card-header">


                                        <div className="history-card-bus">

                                            <div className="history-bus-icon">

                                                <FaBus />

                                            </div>


                                            <div>

                                                <h3>
                                                    {booking.busName ||
                                                        "SmartBus Journey"}
                                                </h3>

                                                <span>
                                                    {booking.busType ||
                                                        "Bus"}
                                                </span>

                                            </div>

                                        </div>


                                        <div
                                            className={`history-status ${getBookingStatusClass(
                                                booking.bookingStatus
                                            )}`}
                                        >

                                            <FaCheckCircle />

                                            <span>
                                                {booking.bookingStatus ||
                                                    "CONFIRMED"}
                                            </span>

                                        </div>

                                    </div>


                                    {/* =================================
                                        ROUTE
                                    ================================= */}

                                    <div className="history-route">


                                        <div className="route-location">

                                            <div className="route-icon">

                                                <FaMapMarkerAlt />

                                            </div>


                                            <div>

                                                <small>
                                                    FROM
                                                </small>

                                                <strong>
                                                    {booking.fromLocation ||
                                                        "Not available"}
                                                </strong>

                                            </div>

                                        </div>


                                        <div className="route-middle">

                                            <div className="route-line"></div>

                                            <div className="route-bus-circle">

                                                <FaBus />

                                            </div>

                                            <div className="route-line"></div>

                                        </div>


                                        <div className="route-location">

                                            <div className="route-icon">

                                                <FaMapMarkerAlt />

                                            </div>


                                            <div>

                                                <small>
                                                    TO
                                                </small>

                                                <strong>
                                                    {booking.toLocation ||
                                                        "Not available"}
                                                </strong>

                                            </div>

                                        </div>

                                    </div>


                                    {/* =================================
                                        BOOKING DETAILS
                                    ================================= */}

                                    <div className="history-details">


                                        {/* DATE */}

                                        <div className="history-detail-item">

                                            <div className="detail-icon">

                                                <FaCalendarAlt />

                                            </div>


                                            <div>

                                                <small>
                                                    JOURNEY DATE
                                                </small>

                                                <strong>
                                                    {formatDate(
                                                        booking.journeyDate
                                                    )}
                                                </strong>

                                            </div>

                                        </div>


                                        {/* PASSENGERS */}

                                        <div className="history-detail-item">

                                            <div className="detail-icon">

                                                <FaUsers />

                                            </div>


                                            <div>

                                                <small>
                                                    PASSENGERS
                                                </small>

                                                <strong>
                                                    {booking.passengers ||
                                                        1}
                                                </strong>

                                            </div>

                                        </div>


                                        {/* BOOKING ID */}

                                        <div className="history-detail-item">

                                            <div className="detail-icon">

                                                <FaTicketAlt />

                                            </div>


                                            <div>

                                                <small>
                                                    BOOKING ID
                                                </small>

                                                <strong>
                                                    #{booking.id ||
                                                        "N/A"}
                                                </strong>

                                            </div>

                                        </div>

                                    </div>


                                    {/* =================================
                                        PAYMENT DETAILS
                                    ================================= */}

                                    <div className="history-payment">


                                        <div className="payment-heading">

                                            <FaCreditCard />

                                            <span>
                                                PAYMENT DETAILS
                                            </span>

                                        </div>


                                        <div className="payment-details-grid">


                                            {/* PAYMENT METHOD */}

                                            <div className="payment-detail">

                                                <small>
                                                    PAYMENT METHOD
                                                </small>

                                                <strong>
                                                    {booking.paymentMethod ||
                                                        "Not available"}
                                                </strong>

                                            </div>


                                            {/* PAYMENT STATUS */}

                                            <div className="payment-detail">

                                                <small>
                                                    PAYMENT STATUS
                                                </small>

                                                <strong
                                                    className={
                                                        String(
                                                            booking.paymentStatus
                                                        ).toUpperCase() ===
                                                        "PAID"
                                                            ? "payment-paid"
                                                            : "payment-other"
                                                    }
                                                >
                                                    {booking.paymentStatus ||
                                                        "Not available"}
                                                </strong>

                                            </div>


                                            {/* TRANSACTION */}

                                            <div className="payment-detail">

                                                <small>
                                                    TRANSACTION ID
                                                </small>

                                                <strong className="transaction-id">

                                                    {booking.transactionId ||
                                                        "Not available"}

                                                </strong>

                                            </div>


                                            {/* TOTAL */}

                                            <div className="history-total">

                                                <small>
                                                    TOTAL PAID
                                                </small>

                                                <strong>
                                                    {formatAmount(
                                                        booking.totalAmount
                                                    )}
                                                </strong>

                                            </div>

                                        </div>

                                    </div>

                                </article>

                            )
                        )}

                    </div>

                )}

            </section>

        </div>

    );

}


export default BookingHistory;