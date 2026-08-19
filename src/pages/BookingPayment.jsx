import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import axios from "axios";

import {
    FaBus,
    FaUser,
    FaCalendarAlt,
    FaUsers,
    FaCreditCard,
    FaLock,
    FaArrowLeft,
    FaCheckCircle
} from "react-icons/fa";

import Swal from "sweetalert2";

import "./BookingPayment.css";


function BookingPayment() {

    const location = useLocation();
    const navigate = useNavigate();


    /* =========================================
       GET BOOKING DATA
    ========================================= */

    const bookingData = location.state;


    /* =========================================
       PAYMENT STATE
    ========================================= */

    const [paymentMethod, setPaymentMethod] =
        useState("card");

    const [cardNumber, setCardNumber] =
        useState("");

    const [cardName, setCardName] =
        useState("");

    const [expiry, setExpiry] =
        useState("");

    const [cvv, setCvv] =
        useState("");

    const [upiId, setUpiId] =
        useState("");

    const [isProcessing, setIsProcessing] =
        useState(false);


    /* =========================================
       NO BOOKING DATA
    ========================================= */

    if (!bookingData) {

        return (

            <div className="payment-page">

                <div className="payment-empty">

                    <FaBus />

                    <h2>
                        No Booking Selected
                    </h2>

                    <p>
                        Please select a bus before
                        proceeding to payment.
                    </p>

                    <button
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


    /* =========================================
       BOOKING DATA
    ========================================= */

    const {
        bus,
        from,
        to,
        journeyDate,
        passengers
    } = bookingData;


    /* =========================================
       CHECK BUS DATA
    ========================================= */

    if (!bus) {

        return (

            <div className="payment-page">

                <div className="payment-empty">

                    <FaBus />

                    <h2>
                        Bus Details Not Found
                    </h2>

                    <p>
                        Please select a bus again.
                    </p>

                    <button
                        onClick={() =>
                            navigate("/available-buses")
                        }
                    >
                        Back to Buses
                    </button>

                </div>

            </div>

        );

    }


    /* =========================================
       TOTAL AMOUNT
    ========================================= */

    const totalAmount =
        Number(bus.price) *
        Number(passengers);


    /* =========================================
       HANDLE PAYMENT
    ========================================= */

    const handlePayment = async (e) => {

        e.preventDefault();


        /* =====================================
           CARD VALIDATION
        ===================================== */

        if (paymentMethod === "card") {

            if (
                !cardNumber.trim() ||
                !cardName.trim() ||
                !expiry.trim() ||
                !cvv.trim()
            ) {

                Swal.fire({

                    icon: "warning",

                    title: "Incomplete Details",

                    text:
                        "Please enter all card details.",

                    confirmButtonColor:
                        "#15966b"

                });

                return;

            }


            const cleanCardNumber =
                cardNumber.replace(/\s/g, "");


            if (
                cleanCardNumber.length < 12
            ) {

                Swal.fire({

                    icon: "error",

                    title: "Invalid Card",

                    text:
                        "Please enter a valid card number.",

                    confirmButtonColor:
                        "#15966b"

                });

                return;

            }


            if (cvv.length < 3) {

                Swal.fire({

                    icon: "error",

                    title: "Invalid CVV",

                    text:
                        "Please enter a valid CVV.",

                    confirmButtonColor:
                        "#15966b"

                });

                return;

            }

        }


        /* =====================================
           UPI VALIDATION
        ===================================== */

        if (paymentMethod === "upi") {

            if (!upiId.trim()) {

                Swal.fire({

                    icon: "warning",

                    title: "UPI ID Required",

                    text:
                        "Please enter your UPI ID.",

                    confirmButtonColor:
                        "#15966b"

                });

                return;

            }

        }


        /* =====================================
           GET LOGGED-IN USER
        ===================================== */

        const currentUser =
            JSON.parse(
                localStorage.getItem(
                    "smartBusCurrentUser"
                )
            );


        if (!currentUser) {

            Swal.fire({

                icon: "warning",

                title: "Login Required",

                text:
                    "Please login before completing your booking.",

                confirmButtonText:
                    "Go to Login",

                confirmButtonColor:
                    "#15966b",

                allowOutsideClick:
                    false

            }).then(() => {

                navigate(
                    "/login?redirect=bus-booking"
                );

            });

            return;

        }


        /* =====================================
           PROCESS PAYMENT
        ===================================== */

        setIsProcessing(true);


        try {

            /* =================================
               PAYMENT INFORMATION
            ================================= */

            const finalPaymentMethod =
                paymentMethod === "card"
                    ? "CARD"
                    : paymentMethod === "upi"
                        ? "UPI"
                        : "PAY_LATER";


            const finalPaymentStatus =
                paymentMethod === "cash"
                    ? "PENDING"
                    : "PAID";


            const transactionId =
                paymentMethod === "cash"
                    ? null
                    : "TXN-" + Date.now();


            /* =================================
               BOOKING REQUEST
               MATCHES Booking.java
            ================================= */

            const bookingRequest = {

                username:
                    currentUser.username,

                fromLocation:
                    from,

                toLocation:
                    to,

                busType:
                    bus.type,

                busName:
                    bus.name,

                journeyDate:
                    journeyDate,

                passengers:
                    Number(passengers),

                totalAmount:
                    totalAmount,

                bookingStatus:
                    "CONFIRMED",

                paymentMethod:
                    finalPaymentMethod,

                paymentStatus:
                    finalPaymentStatus,

                transactionId:
                    transactionId

            };


            console.log(
                "Sending booking to backend:",
                bookingRequest
            );


            /* =================================
               SAVE BOOKING
            ================================= */

            const response =
                await axios.post(

                    "http://localhost:8080/api/bookings",

                    bookingRequest,

                    {
                        headers: {
                            "Content-Type":
                                "application/json"
                        }
                    }

                );


            console.log(
                "Booking saved successfully:",
                response.data
            );


            /* =================================
               STOP PROCESSING
            ================================= */

            setIsProcessing(false);


            /* =================================
               SUCCESS MESSAGE
            ================================= */

            Swal.fire({

                icon: "success",

                title:
                    paymentMethod === "cash"
                        ? "Booking Confirmed!"
                        : "Payment Successful!",

                html: `

                    <strong>
                        ${response.data.busName}
                    </strong>

                    <br/>

                    ${response.data.fromLocation}
                    →
                    ${response.data.toLocation}

                    <br/>

                    ${response.data.journeyDate}

                    <br/>

                    ${response.data.passengers}
                    Passenger(s)

                    <br/><br/>

                    <strong>
                        Total Amount:
                        ₹${response.data.totalAmount}
                    </strong>

                    <br/>

                    Payment:
                    ${response.data.paymentMethod}

                    <br/>

                    Status:
                    ${response.data.paymentStatus}

                    <br/><br/>

                    <small>
                        Booking ID:
                        ${response.data.id}
                    </small>

                    ${
                        response.data.transactionId
                            ? `
                                <br/>

                                <small>
                                    Transaction ID:
                                    ${response.data.transactionId}
                                </small>
                            `
                            : ""
                    }

                `,

                confirmButtonText:
                    "Go to Home",

                confirmButtonColor:
                    "#15966b",

                allowOutsideClick:
                    false,

                allowEscapeKey:
                    false

            }).then((result) => {

                if (result.isConfirmed) {

                    navigate("/");

                }

            });


        } catch (error) {

            /* =================================
               BACKEND ERROR
            ================================= */

            console.error(
                "Booking API Error:",
                error
            );


            setIsProcessing(false);


            let errorMessage =
                "Unable to complete your booking. Please try again.";


            if (
                error.response &&
                error.response.data
            ) {

                if (
                    typeof error.response.data ===
                    "string"
                ) {

                    errorMessage =
                        error.response.data;

                } else if (
                    error.response.data.message
                ) {

                    errorMessage =
                        error.response.data.message;

                }

            }


            Swal.fire({

                icon: "error",

                title:
                    "Booking Failed",

                text:
                    errorMessage,

                confirmButtonText:
                    "Try Again",

                confirmButtonColor:
                    "#15966b"

            });

        }

    };


    /* =========================================
       UI
    ========================================= */

    return (

        <div className="payment-page">


            {/* =====================================
                HEADER
            ===================================== */}

            <section className="payment-header">

                <button
                    className="payment-back-btn"
                    onClick={() =>
                        navigate(
                            "/available-buses",
                            {
                                state:
                                    bookingData
                            }
                        )
                    }
                    disabled={isProcessing}
                >

                    <FaArrowLeft />

                    Back to Buses

                </button>


                <div className="payment-title">

                    <span>
                        SMARTBUS RESERVATION
                    </span>

                    <h1>
                        Booking <strong>Payment</strong>
                    </h1>

                    <p>
                        Complete your payment to confirm
                        your bus reservation.
                    </p>

                </div>

            </section>


            {/* =====================================
                PAYMENT CONTAINER
            ===================================== */}

            <section className="payment-container">


                {/* =================================
                    PAYMENT CARD
                ================================= */}

                <div className="payment-card">


                    <div className="payment-card-heading">

                        <div className="payment-icon">

                            <FaCreditCard />

                        </div>


                        <div>

                            <h2>
                                Payment Details
                            </h2>

                            <p>
                                Your payment information is secure.
                            </p>

                        </div>

                    </div>


                    {/* =================================
                        PAYMENT METHODS
                    ================================= */}

                    <div className="payment-methods">


                        {/* CARD */}

                        <button
                            type="button"
                            className={
                                paymentMethod === "card"
                                    ? "payment-method active"
                                    : "payment-method"
                            }
                            onClick={() =>
                                setPaymentMethod("card")
                            }
                            disabled={isProcessing}
                        >

                            <FaCreditCard />

                            Card

                        </button>


                        {/* UPI */}

                        <button
                            type="button"
                            className={
                                paymentMethod === "upi"
                                    ? "payment-method active"
                                    : "payment-method"
                            }
                            onClick={() =>
                                setPaymentMethod("upi")
                            }
                            disabled={isProcessing}
                        >

                            UPI

                        </button>


                        {/* PAY LATER */}

                        <button
                            type="button"
                            className={
                                paymentMethod === "cash"
                                    ? "payment-method active"
                                    : "payment-method"
                            }
                            onClick={() =>
                                setPaymentMethod("cash")
                            }
                            disabled={isProcessing}
                        >

                            Pay Later

                        </button>

                    </div>


                    {/* =================================
                        FORM
                    ================================= */}

                    <form
                        onSubmit={handlePayment}
                    >


                        {/* =================================
                            CARD PAYMENT
                        ================================= */}

                        {paymentMethod === "card" && (

                            <>

                                {/* CARD NUMBER */}

                                <div className="payment-field">

                                    <label>
                                        Card Number
                                    </label>

                                    <div className="payment-input">

                                        <FaCreditCard />

                                        <input
                                            type="text"
                                            placeholder="1234 5678 9012 3456"
                                            value={cardNumber}
                                            maxLength="19"
                                            disabled={
                                                isProcessing
                                            }
                                            onChange={(e) =>
                                                setCardNumber(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </div>

                                </div>


                                {/* CARDHOLDER */}

                                <div className="payment-field">

                                    <label>
                                        Cardholder Name
                                    </label>

                                    <div className="payment-input">

                                        <FaUser />

                                        <input
                                            type="text"
                                            placeholder="Enter cardholder name"
                                            value={cardName}
                                            disabled={
                                                isProcessing
                                            }
                                            onChange={(e) =>
                                                setCardName(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </div>

                                </div>


                                {/* EXPIRY + CVV */}

                                <div className="payment-row">


                                    <div className="payment-field">

                                        <label>
                                            Expiry Date
                                        </label>

                                        <input
                                            className="normal-payment-input"
                                            type="text"
                                            placeholder="MM/YY"
                                            value={expiry}
                                            maxLength="5"
                                            disabled={
                                                isProcessing
                                            }
                                            onChange={(e) =>
                                                setExpiry(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </div>


                                    <div className="payment-field">

                                        <label>
                                            CVV
                                        </label>

                                        <div className="payment-input">

                                            <FaLock />

                                            <input
                                                type="password"
                                                placeholder="•••"
                                                value={cvv}
                                                maxLength="4"
                                                disabled={
                                                    isProcessing
                                                }
                                                onChange={(e) =>
                                                    setCvv(
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </div>

                                    </div>

                                </div>

                            </>

                        )}


                        {/* =================================
                            UPI
                        ================================= */}

                        {paymentMethod === "upi" && (

                            <div className="payment-field">

                                <label>
                                    UPI ID
                                </label>

                                <div className="payment-input">

                                    <span className="upi-icon">
                                        UPI
                                    </span>

                                    <input
                                        type="text"
                                        placeholder="example@upi"
                                        value={upiId}
                                        disabled={
                                            isProcessing
                                        }
                                        onChange={(e) =>
                                            setUpiId(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>

                            </div>

                        )}


                        {/* =================================
                            PAY LATER
                        ================================= */}

                        {paymentMethod === "cash" && (

                            <div className="pay-later-box">

                                <FaCheckCircle />

                                <div>

                                    <h3>
                                        Pay Later
                                    </h3>

                                    <p>
                                        Your booking will be
                                        reserved. Payment can
                                        be completed later.
                                    </p>

                                </div>

                            </div>

                        )}


                        {/* =================================
                            PAY BUTTON
                        ================================= */}

                        <button
                            type="submit"
                            className="pay-button"
                            disabled={isProcessing}
                        >

                            <FaLock />

                            {isProcessing
                                ? "Processing..."
                                : paymentMethod === "cash"
                                    ? "Confirm Booking"
                                    : `Pay ₹${totalAmount}`
                            }

                        </button>


                        <div className="secure-payment">

                            <FaLock />

                            Secure & encrypted payment

                        </div>

                    </form>

                </div>


                {/* =================================
                    BOOKING SUMMARY
                ================================= */}

                <div className="booking-summary">


                    <div className="summary-header">

                        <span>
                            BOOKING SUMMARY
                        </span>

                        <h2>
                            Your Journey
                        </h2>

                    </div>


                    {/* BUS */}

                    <div className="summary-bus">

                        <div className="summary-bus-icon">

                            <FaBus />

                        </div>

                        <div>

                            <h3>
                                {bus.name}
                            </h3>

                            <span>
                                {bus.displayType ||
                                    bus.type}
                            </span>

                        </div>

                    </div>


                    {/* ROUTE */}

                    <div className="summary-route">


                        <div className="summary-point">

                            <span className="summary-dot"></span>

                            <div>

                                <small>
                                    FROM
                                </small>

                                <strong>
                                    {from}
                                </strong>

                            </div>

                        </div>


                        <div className="summary-line"></div>


                        <div className="summary-point">

                            <span className="summary-dot destination"></span>

                            <div>

                                <small>
                                    TO
                                </small>

                                <strong>
                                    {to}
                                </strong>

                            </div>

                        </div>

                    </div>


                    {/* DETAILS */}

                    <div className="summary-details">


                        <div>

                            <FaCalendarAlt />

                            <span>
                                Date
                            </span>

                            <strong>
                                {journeyDate}
                            </strong>

                        </div>


                        <div>

                            <FaUsers />

                            <span>
                                Passengers
                            </span>

                            <strong>
                                {passengers}
                            </strong>

                        </div>

                    </div>


                    {/* PRICE */}

                    <div className="summary-price">


                        <div>

                            <span>
                                Bus Fare
                            </span>

                            <strong>
                                ₹{bus.price}
                            </strong>

                        </div>


                        <div>

                            <span>
                                Passengers
                            </span>

                            <strong>
                                × {passengers}
                            </strong>

                        </div>


                        <div className="total-row">

                            <span>
                                Total Amount
                            </span>

                            <strong>
                                ₹{totalAmount}
                            </strong>

                        </div>

                    </div>

                </div>

            </section>

        </div>

    );

}


export default BookingPayment;