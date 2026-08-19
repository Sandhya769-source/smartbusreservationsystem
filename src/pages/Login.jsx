import React, { useState } from "react";

import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import {
    FaUser,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaBus
} from "react-icons/fa";

import Swal from "sweetalert2";

import axios from "axios";

import "./Login.css";


function Login() {

    const navigate = useNavigate();
    const location = useLocation();


    /* =========================================
       GET REDIRECT
    ========================================= */

    const searchParams =
        new URLSearchParams(location.search);

    const redirect =
        searchParams.get("redirect");


    /* =========================================
       STATE
    ========================================= */

    const [showPassword, setShowPassword] =
        useState(false);

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [loading, setLoading] =
        useState(false);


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
       HANDLE LOGIN
    ========================================= */

    const handleSubmit = async (e) => {

        e.preventDefault();


        const username =
            formData.username.trim();

        const password =
            formData.password;


        /* =========================================
           EMPTY VALIDATION
        ========================================= */

        if (!username || !password) {

            Swal.fire({
                icon: "warning",
                title: "Missing Details",
                text:
                    "Please enter your username and password.",
                confirmButtonText: "Okay",
                confirmButtonColor: "#15966b"
            });

            return;
        }


        /* =========================================
           START LOADING
        ========================================= */

        setLoading(true);


        try {

            /* =====================================
               LOGIN API
            ===================================== */

            const response = await axios.post(
                "http://localhost:8080/api/users/login",
                {
                    username: username,
                    password: password
                }
            );


            /* =====================================
               LOGIN USER DATA
            ===================================== */

            const loggedInUser =
                response.data;


            /* =====================================
               SAVE LOGIN STATUS
            ===================================== */

            localStorage.setItem(
                "smartBusLoggedIn",
                "true"
            );


            localStorage.setItem(
                "smartBusCurrentUser",
                JSON.stringify({
                    id: loggedInUser.id,
                    username: loggedInUser.username,
                    fullName: loggedInUser.fullName,
                    email: loggedInUser.email,
                    mobile: loggedInUser.mobile
                })
            );


            /* =========================================
               BUSES → BUS TYPES
            ========================================= */

            if (redirect === "buses") {

                Swal.fire({
                    icon: "success",
                    title: "Welcome Back!",
                    text:
                        `Welcome ${loggedInUser.fullName}!`,
                    confirmButtonText:
                        "Explore Bus Types",
                    confirmButtonColor:
                        "#15966b",
                    allowOutsideClick: false,
                    allowEscapeKey: false
                }).then((result) => {

                    if (result.isConfirmed) {

                        navigate("/buses");

                    }

                });

                return;
            }


            /* =========================================
               ROUTES → DESTINY
            ========================================= */

            if (redirect === "destiny") {

                Swal.fire({
                    icon: "success",
                    title: "Welcome Back!",
                    text:
                        `Welcome ${loggedInUser.fullName}!`,
                    confirmButtonText:
                        "Continue to Routes",
                    confirmButtonColor:
                        "#15966b",
                    allowOutsideClick: false,
                    allowEscapeKey: false
                }).then((result) => {

                    if (result.isConfirmed) {

                        navigate("/destiny");

                    }

                });

                return;
            }


            /* =========================================
               BUS SERVICES
            ========================================= */

            if (redirect === "bus-services") {

                Swal.fire({
                    icon: "success",
                    title: "Welcome Back!",
                    text:
                        `Welcome ${loggedInUser.fullName}!`,
                    confirmButtonText:
                        "Continue to Bus Services",
                    confirmButtonColor:
                        "#15966b",
                    allowOutsideClick: false,
                    allowEscapeKey: false
                }).then((result) => {

                    if (result.isConfirmed) {

                        navigate("/bus-services");

                    }

                });

                return;
            }


            /* =========================================
               BUS BOOKING
            ========================================= */

            if (redirect === "bus-booking") {

                Swal.fire({
                    icon: "success",
                    title: "Welcome Back!",
                    text:
                        `Welcome ${loggedInUser.fullName}!`,
                    confirmButtonText:
                        "Continue to Bus Booking",
                    confirmButtonColor:
                        "#15966b",
                    allowOutsideClick: false,
                    allowEscapeKey: false
                }).then((result) => {

                    if (result.isConfirmed) {

                        navigate("/bus-booking");

                    }

                });

                return;
            }


            /* =========================================
               NORMAL LOGIN
               LOGIN → BUS BOOKING
            ========================================= */

            Swal.fire({
                icon: "success",
                title: "Login Successful!",
                text:
                    `Welcome ${loggedInUser.fullName}!`,
                confirmButtonText:
                    "Continue",
                confirmButtonColor:
                    "#15966b",
                allowOutsideClick: false,
                allowEscapeKey: false
            }).then((result) => {

                if (result.isConfirmed) {

                    navigate("/bus-booking");

                }

            });


        } catch (error) {

            /* =========================================
               BACKEND ERROR
            ========================================= */

            console.error(
                "Login Error:",
                error
            );


            /* =========================================
               USER NOT FOUND / WRONG PASSWORD
            ========================================= */

            if (
                error.response &&
                error.response.data
            ) {

                let errorMessage =
                    error.response.data;


                /*
                 * Spring Boot may return
                 * a string such as:
                 *
                 * User not found
                 * Invalid password
                 */

                if (
                    typeof errorMessage !== "string"
                ) {

                    errorMessage =
                        "Username or password is incorrect.";

                }


                Swal.fire({
                    icon: "error",
                    title: "Login Failed",
                    text: errorMessage,
                    confirmButtonText:
                        "Try Again",
                    confirmButtonColor:
                        "#15966b"
                });

            } else {

                /* =====================================
                   SERVER NOT RUNNING / CONNECTION ERROR
                ===================================== */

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

        <div className="login-page">


            {/* =====================================
                LEFT SIDE
            ===================================== */}

            <div className="login-left">


                {/* BRAND */}

                <div className="login-brand">

                    <FaBus />

                    <span>
                        SmartBus
                    </span>

                </div>


                {/* HEADING */}

                <h1>

                    Welcome

                    <span>
                        {" "}Back!
                    </span>

                </h1>


                <p>

                    Login to continue your journey
                    with comfortable, safe and smart
                    bus travel.

                </p>


                {/* DECORATION */}

                <div className="login-decoration">

                    <div
                        className="decoration-circle circle-one"
                    ></div>

                    <div
                        className="decoration-circle circle-two"
                    ></div>

                    <div
                        className="decoration-circle circle-three"
                    ></div>

                </div>


            </div>


            {/* =====================================
                RIGHT SIDE
            ===================================== */}

            <div className="login-right">

                <div className="login-card">


                    {/* LOGIN ICON */}

                    <div className="login-icon">

                        <FaBus />

                    </div>


                    {/* TITLE */}

                    <h2>
                        Login
                    </h2>


                    <p className="login-subtitle">

                        Sign in to your SmartBus account

                    </p>


                    {/* =================================
                        FORM
                    ================================= */}

                    <form onSubmit={handleSubmit}>


                        {/* USERNAME */}

                        <div className="input-group">

                            <label>
                                Username
                            </label>


                            <div className="input-box">

                                <FaUser />

                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Enter your username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    disabled={loading}
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div className="input-group">

                            <label>
                                Password
                            </label>


                            <div className="input-box">

                                <FaLock />


                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={loading}
                                />


                                {/* SHOW / HIDE */}

                                <button
                                    type="button"
                                    className="password-toggle"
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


                        {/* =================================
                            OPTIONS
                        ================================= */}

                        <div className="login-options">


                            <label className="remember">

                                <input
                                    type="checkbox"
                                    disabled={loading}
                                />

                                <span>
                                    Remember me
                                </span>

                            </label>


                            <Link to="/forgot-password">

                                Forgot Password?

                            </Link>


                        </div>


                        {/* =================================
                            LOGIN BUTTON
                        ================================= */}

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Logging in..."
                                : "Login"
                            }

                        </button>


                    </form>


                    {/* =================================
                        REGISTER
                    ================================= */}

                    <div className="register-text">

                        Don't have an account?

                        <Link to="/register">
                            Register Now
                        </Link>

                    </div>


                </div>

            </div>


        </div>

    );

}


export default Login;