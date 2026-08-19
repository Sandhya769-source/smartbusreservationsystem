import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    FaBus,
    FaUser,
    FaArrowLeft,
    FaLock,
    FaEye,
    FaEyeSlash
} from "react-icons/fa";

import Swal from "sweetalert2";

import axios from "axios";

import "./ForgotPassword.css";


function ForgotPassword() {

    const navigate = useNavigate();


    /* =========================================
       STATE
    ========================================= */

    const [username, setUsername] = useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [newPassword, setNewPassword] =
        useState("");

    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [step, setStep] = useState(1);

    const [loading, setLoading] =
        useState(false);


    /* =========================================
       VERIFY USERNAME
    ========================================= */

    const handleVerifyUser = async (e) => {

        e.preventDefault();


        const enteredUsername =
            username.trim();


        /* =========================================
           USERNAME VALIDATION
        ========================================= */

        if (!enteredUsername) {

            Swal.fire({
                icon: "warning",
                title: "Username Required",
                text:
                    "Please enter your username.",
                confirmButtonText: "Okay",
                confirmButtonColor: "#15966b"
            });

            return;
        }


        setLoading(true);


        try {

            /* =====================================
               VERIFY USERNAME WITH BACKEND
            ===================================== */

            const response = await axios.post(
                "http://localhost:8080/api/users/verify-username",
                {
                    username: enteredUsername
                }
            );


            console.log(
                "Username Verification:",
                response.data
            );


            /* =====================================
               USER EXISTS
            ===================================== */

            Swal.fire({
                icon: "success",
                title: "Username Verified",
                text:
                    "Your account has been found. You can now create a new password.",
                confirmButtonText: "Continue",
                confirmButtonColor: "#15966b"
            }).then((result) => {

                if (result.isConfirmed) {

                    setStep(2);

                }

            });


        } catch (error) {

            console.error(
                "Username Verification Error:",
                error
            );


            /* =====================================
               USER DOES NOT EXIST
            ===================================== */

            if (
                error.response &&
                error.response.data
            ) {

                let errorMessage =
                    error.response.data;


                if (
                    typeof errorMessage !== "string"
                ) {

                    errorMessage =
                        "Username is not registered.";
                }


                Swal.fire({
                    icon: "error",
                    title: "User Not Found",
                    text: errorMessage,
                    confirmButtonText:
                        "Try Again",
                    confirmButtonColor:
                        "#15966b"
                });


            } else {

                /* =================================
                   SERVER ERROR
                ================================= */

                Swal.fire({
                    icon: "error",
                    title: "Server Error",
                    text:
                        "Unable to connect to the server. Please make sure the Spring Boot backend is running.",
                    confirmButtonText:
                        "Okay",
                    confirmButtonColor:
                        "#15966b"
                });

            }

        } finally {

            setLoading(false);

        }

    };


    /* =========================================
       RESET PASSWORD
    ========================================= */

    const handleResetPassword = async (e) => {

        e.preventDefault();


        /* =========================================
           PASSWORD VALIDATION
        ========================================= */

        if (
            !newPassword ||
            !confirmPassword
        ) {

            Swal.fire({
                icon: "warning",
                title: "Missing Details",
                text:
                    "Please enter your new password.",
                confirmButtonText: "Okay",
                confirmButtonColor: "#15966b"
            });

            return;
        }


        /* =========================================
           PASSWORD LENGTH
        ========================================= */

        if (newPassword.length < 6) {

            Swal.fire({
                icon: "warning",
                title: "Password Too Short",
                text:
                    "Password must contain at least 6 characters.",
                confirmButtonText: "Okay",
                confirmButtonColor: "#15966b"
            });

            return;
        }


        /* =========================================
           PASSWORD MATCH
        ========================================= */

        if (
            newPassword !==
            confirmPassword
        ) {

            Swal.fire({
                icon: "error",
                title: "Passwords Do Not Match",
                text:
                    "New password and confirm password must be the same.",
                confirmButtonText:
                    "Try Again",
                confirmButtonColor:
                    "#15966b"
            });

            return;
        }


        setLoading(true);


        try {

            /* =====================================
               UPDATE PASSWORD
            ===================================== */

            const response = await axios.post(
                "http://localhost:8080/api/users/forgot-password",
                {
                    username: username.trim(),
                    newPassword: newPassword
                }
            );


            console.log(
                "Password Reset:",
                response.data
            );


            /* =====================================
               SUCCESS
            ===================================== */

            Swal.fire({
                icon: "success",
                title: "Password Reset Successfully!",
                text:
                    "Your password has been changed successfully. Please login with your new password.",
                confirmButtonText:
                    "Go to Login",
                confirmButtonColor:
                    "#15966b",
                allowOutsideClick: false,
                allowEscapeKey: false
            }).then((result) => {

                if (result.isConfirmed) {

                    navigate("/login");

                }

            });


        } catch (error) {

            console.error(
                "Password Reset Error:",
                error
            );


            /* =====================================
               BACKEND ERROR
            ===================================== */

            if (
                error.response &&
                error.response.data
            ) {

                let errorMessage =
                    error.response.data;


                if (
                    typeof errorMessage !== "string"
                ) {

                    errorMessage =
                        "Unable to reset the password.";
                }


                Swal.fire({
                    icon: "error",
                    title: "Password Reset Failed",
                    text: errorMessage,
                    confirmButtonText:
                        "Try Again",
                    confirmButtonColor:
                        "#15966b"
                });


            } else {

                Swal.fire({
                    icon: "error",
                    title: "Server Error",
                    text:
                        "Unable to connect to the server. Please make sure the Spring Boot backend is running.",
                    confirmButtonText:
                        "Okay",
                    confirmButtonColor:
                        "#15966b"
                });

            }

        } finally {

            setLoading(false);

        }

    };


    /* =========================================
       UI
    ========================================= */

    return (

        <div className="forgot-password-page">


            {/* =====================================
                LEFT SIDE
            ===================================== */}

            <div className="forgot-left">


                {/* BRAND */}

                <div className="forgot-brand">

                    <FaBus />

                    <span>
                        SmartBus
                    </span>

                </div>


                {/* HEADING */}

                <h1>

                    Reset Your

                    <span>
                        {" "}Password
                    </span>

                </h1>


                <p>

                    Don't worry. We'll help you
                    regain access to your SmartBus
                    account safely and easily.

                </p>


                {/* DECORATION */}

                <div className="forgot-decoration">

                    <div
                        className="forgot-circle circle-one"
                    ></div>

                    <div
                        className="forgot-circle circle-two"
                    ></div>

                    <div
                        className="forgot-circle circle-three"
                    ></div>

                </div>


            </div>


            {/* =====================================
                RIGHT SIDE
            ===================================== */}

            <div className="forgot-right">

                <div className="forgot-card">


                    {/* ICON */}

                    <div className="forgot-icon">

                        <FaLock />

                    </div>


                    {/* =================================
                        STEP 1
                    ================================= */}

                    {step === 1 && (

                        <>

                            <h2>
                                Forgot Password?
                            </h2>


                            <p className="forgot-subtitle">

                                Enter your registered username
                                to reset your SmartBus password.

                            </p>


                            <form
                                onSubmit={
                                    handleVerifyUser
                                }
                            >


                                {/* USERNAME */}

                                <div className="forgot-input-group">

                                    <label>
                                        Username
                                    </label>


                                    <div className="forgot-input-box">

                                        <FaUser />

                                        <input
                                            type="text"
                                            placeholder="Enter your username"
                                            value={username}
                                            onChange={(e) =>
                                                setUsername(
                                                    e.target.value
                                                )
                                            }
                                            disabled={loading}
                                        />

                                    </div>

                                </div>


                                {/* CONTINUE */}

                                <button
                                    type="submit"
                                    className="forgot-submit"
                                    disabled={loading}
                                >

                                    <span>

                                        {loading
                                            ? "Verifying..."
                                            : "Continue"
                                        }

                                    </span>

                                </button>


                            </form>

                        </>

                    )}


                    {/* =================================
                        STEP 2
                    ================================= */}

                    {step === 2 && (

                        <>

                            <h2>
                                Create New Password
                            </h2>


                            <p className="forgot-subtitle">

                                Create a new password for your
                                SmartBus account.

                            </p>


                            <form
                                onSubmit={
                                    handleResetPassword
                                }
                            >


                                {/* NEW PASSWORD */}

                                <div className="forgot-input-group">

                                    <label>
                                        New Password
                                    </label>


                                    <div className="forgot-input-box">

                                        <FaLock />


                                        <input
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            placeholder="Enter new password"
                                            value={newPassword}
                                            onChange={(e) =>
                                                setNewPassword(
                                                    e.target.value
                                                )
                                            }
                                            disabled={loading}
                                        />


                                        <button
                                            type="button"
                                            className="forgot-password-toggle"
                                            onClick={() =>
                                                setShowPassword(
                                                    !showPassword
                                                )
                                            }
                                            disabled={loading}
                                        >

                                            {showPassword
                                                ? <FaEyeSlash />
                                                : <FaEye />
                                            }

                                        </button>

                                    </div>

                                </div>


                                {/* CONFIRM PASSWORD */}

                                <div className="forgot-input-group">

                                    <label>
                                        Confirm Password
                                    </label>


                                    <div className="forgot-input-box">

                                        <FaLock />


                                        <input
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            placeholder="Confirm new password"
                                            value={
                                                confirmPassword
                                            }
                                            onChange={(e) =>
                                                setConfirmPassword(
                                                    e.target.value
                                                )
                                            }
                                            disabled={loading}
                                        />


                                        <button
                                            type="button"
                                            className="forgot-password-toggle"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                            disabled={loading}
                                        >

                                            {showConfirmPassword
                                                ? <FaEyeSlash />
                                                : <FaEye />
                                            }

                                        </button>

                                    </div>

                                </div>


                                {/* RESET */}

                                <button
                                    type="submit"
                                    className="forgot-submit"
                                    disabled={loading}
                                >

                                    <span>

                                        {loading
                                            ? "Resetting..."
                                            : "Reset Password"
                                        }

                                    </span>

                                </button>


                            </form>

                        </>

                    )}


                    {/* =================================
                        BACK TO LOGIN
                    ================================= */}

                    <div className="back-login">

                        <Link to="/login">

                            <FaArrowLeft />

                            <span>
                                Back to Login
                            </span>

                        </Link>

                    </div>


                </div>

            </div>


        </div>

    );

}


export default ForgotPassword;