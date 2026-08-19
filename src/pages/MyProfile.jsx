import React from "react";

import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaArrowLeft
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import "./MyProfile.css";


function MyProfile() {

    const navigate = useNavigate();


    /* =========================================
       GET LOGGED-IN USER
    ========================================= */

    const storedUser =
        localStorage.getItem("smartBusCurrentUser");


    const currentUser =
        storedUser
            ? JSON.parse(storedUser)
            : null;


    /* =========================================
       IF USER DATA NOT FOUND
    ========================================= */

    if (!currentUser) {

        return (

            <div className="my-profile-page">

                <div className="profile-error-card">

                    <FaUser className="profile-error-icon" />

                    <h2>
                        Profile Not Found
                    </h2>

                    <p>
                        Please login again to view your profile.
                    </p>

                    <button
                        onClick={() => navigate("/login")}
                    >
                        Go to Login
                    </button>

                </div>

            </div>

        );

    }


    /* =========================================
       PROFILE PAGE
    ========================================= */

    return (

        <div className="my-profile-page">


            {/* =====================================
                PROFILE HEADER
            ===================================== */}

            <div className="profile-header">

                <span className="profile-tag">
                    SMART BUS RESERVATION
                </span>

                <h1>
                    My <span>Profile</span>
                </h1>

                <p>
                    Your registered account details
                </p>

            </div>


            {/* =====================================
                PROFILE CARD
            ===================================== */}

            <div className="profile-card">


                {/* PROFILE ICON */}

                <div className="profile-avatar">

                    <FaUser />

                </div>


                <h2>
                    {currentUser.fullName || currentUser.username}
                </h2>

                <p className="profile-welcome">
                    Your SmartBus account information
                </p>


                {/* =================================
                    USERNAME
                ================================= */}

                <div className="profile-field">

                    <div className="profile-field-icon">

                        <FaUser />

                    </div>

                    <div>

                        <span>
                            Username
                        </span>

                        <strong>
                            {currentUser.username}
                        </strong>

                    </div>

                </div>


                {/* =================================
                    EMAIL
                ================================= */}

                <div className="profile-field">

                    <div className="profile-field-icon">

                        <FaEnvelope />

                    </div>

                    <div>

                        <span>
                            Email
                        </span>

                        <strong>
                            {currentUser.email}
                        </strong>

                    </div>

                </div>


                {/* =================================
                    MOBILE
                ================================= */}

                <div className="profile-field">

                    <div className="profile-field-icon">

                        <FaPhone />

                    </div>

                    <div>

                        <span>
                            Mobile
                        </span>

                        <strong>
                            {currentUser.mobile}
                        </strong>

                    </div>

                </div>


                {/* =================================
                    BACK TO BOOKING
                ================================= */}

                <button
                    className="profile-back-btn"
                    onClick={() =>
                        navigate("/bus-booking")
                    }
                >

                    <FaArrowLeft />

                    <span>
                        Back to Booking
                    </span>

                </button>

            </div>

        </div>

    );

}


export default MyProfile;