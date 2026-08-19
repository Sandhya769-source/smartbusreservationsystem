import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
    FaBus,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaEye,
    FaEyeSlash
} from "react-icons/fa";

import Swal from "sweetalert2";

import "./Register.css";


function Register() {

    const navigate = useNavigate();


    /* =========================================
       PASSWORD VISIBILITY
    ========================================= */

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);


    /* =========================================
       FORM DATA
    ========================================= */

    const [formData, setFormData] = useState({

        fullName: "",
        email: "",
        mobile: "",
        username: "",
        password: "",
        confirmPassword: ""

    });


    /* =========================================
       HANDLE INPUT CHANGE
    ========================================= */

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };


    /* =========================================
       HANDLE REGISTRATION
    ========================================= */

    const handleSubmit = async (e) => {

        e.preventDefault();


        const {
            fullName,
            email,
            mobile,
            username,
            password,
            confirmPassword
        } = formData;


        /* =========================================
           EMPTY FIELD VALIDATION
        ========================================= */

        if (
            !fullName ||
            !email ||
            !mobile ||
            !username ||
            !password ||
            !confirmPassword
        ) {

            Swal.fire({

                icon: "warning",

                title: "Incomplete Details",

                text:
                    "Please fill in all the fields.",

                confirmButtonColor: "#0d3b8e",

                confirmButtonText: "Okay"

            });

            return;
        }


        /* =========================================
           MOBILE VALIDATION
        ========================================= */

        if (!/^[0-9]{10}$/.test(mobile)) {

            Swal.fire({

                icon: "warning",

                title: "Invalid Mobile Number",

                text:
                    "Please enter a valid 10-digit mobile number.",

                confirmButtonColor: "#0d3b8e"

            });

            return;
        }


        /* =========================================
           PASSWORD LENGTH
        ========================================= */

        if (password.length < 4) {

            Swal.fire({

                icon: "warning",

                title: "Weak Password",

                text:
                    "Password must contain at least 4 characters.",

                confirmButtonColor: "#0d3b8e"

            });

            return;
        }


        /* =========================================
           PASSWORD MATCH
        ========================================= */

        if (password !== confirmPassword) {

            Swal.fire({

                icon: "error",

                title: "Password Mismatch",

                text:
                    "Password and confirm password do not match.",

                confirmButtonColor: "#0d3b8e"

            });

            return;
        }


        /* =========================================
           CREATE USER OBJECT
           confirmPassword is NOT sent to backend
        ========================================= */

        const user = {

            fullName: fullName.trim(),

            email: email.trim(),

            mobile: mobile.trim(),

            username: username.trim(),

            password: password

        };


        /* =========================================
           SEND USER TO SPRING BOOT BACKEND
        ========================================= */

        try {

            const response = await axios.post(

                "http://localhost:8080/api/users/register",

                user

            );


            console.log(
                "Registration response:",
                response.data
            );


            /* =====================================
               SUCCESS MESSAGE
            ===================================== */

            Swal.fire({

                icon: "success",

                title: "Welcome to SmartBus!",

                text:
                    "Your account has been created successfully.",

                confirmButtonText:
                    "Continue to Login",

                confirmButtonColor:
                    "#0d3b8e",

                allowOutsideClick:
                    false

            }).then(() => {

                navigate("/login");

            });

        }


        /* =========================================
           BACKEND ERROR
        ========================================= */

        catch (error) {

            console.error(
                "Registration Error:",
                error
            );


            let errorMessage =
                "Registration failed. Please try again.";


            /* =====================================
               GET ERROR FROM SPRING BOOT
            ===================================== */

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

                }
                else if (
                    error.response.data.message
                ) {

                    errorMessage =
                        error.response.data.message;

                }

            }


            Swal.fire({

                icon: "error",

                title: "Registration Failed",

                text: errorMessage,

                confirmButtonColor:
                    "#0d3b8e"

            });

        }

    };


    /* =========================================
       UI
    ========================================= */

    return (

        <div className="register-page">


            {/* =========================================
                LEFT SECTION
            ========================================= */}

            <div className="register-left">


                {/* BRAND */}

                <div className="register-brand">

                    <FaBus />

                    <span>
                        SmartBus
                    </span>

                </div>


                {/* HEADING */}

                <h1>

                    Start Your

                    <span>
                        {" "}Journey!
                    </span>

                </h1>


                {/* DESCRIPTION */}

                <p>

                    Create your SmartBus account and enjoy
                    comfortable, safe and convenient bus travel.

                </p>


                {/* DECORATION */}

                <div className="register-decoration">

                    <div
                        className="register-circle circle-one"
                    ></div>

                    <div
                        className="register-circle circle-two"
                    ></div>

                    <div
                        className="register-circle circle-three"
                    ></div>

                </div>

            </div>


            {/* =========================================
                RIGHT SECTION
            ========================================= */}

            <div className="register-right">

                <div className="register-card">


                    {/* =================================
                        ICON
                    ================================= */}

                    <div className="register-icon">

                        <FaBus />

                    </div>


                    {/* =================================
                        TITLE
                    ================================= */}

                    <h2>
                        Create Account
                    </h2>


                    <p className="register-subtitle">

                        Register to start your SmartBus journey

                    </p>


                    {/* =================================
                        FORM
                    ================================= */}

                    <form onSubmit={handleSubmit}>


                        {/* =================================
                            FULL NAME
                        ================================= */}

                        <div className="register-input-group">

                            <label>
                                Full Name
                            </label>

                            <div className="register-input-box">

                                <FaUser />

                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>


                        {/* =================================
                            EMAIL + MOBILE
                        ================================= */}

                        <div className="register-row">


                            {/* EMAIL */}

                            <div className="register-input-group">

                                <label>
                                    Email
                                </label>

                                <div className="register-input-box">

                                    <FaEnvelope />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>


                            {/* MOBILE */}

                            <div className="register-input-group">

                                <label>
                                    Mobile
                                </label>

                                <div className="register-input-box">

                                    <FaPhone />

                                    <input
                                        type="tel"
                                        name="mobile"
                                        placeholder="10-digit number"
                                        maxLength="10"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>


                        {/* =================================
                            USERNAME
                        ================================= */}

                        <div className="register-input-group">

                            <label>
                                Username
                            </label>

                            <div className="register-input-box">

                                <FaUser />

                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Choose a username"
                                    value={formData.username}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>


                        {/* =================================
                            PASSWORD + CONFIRM PASSWORD
                        ================================= */}

                        <div className="register-row">


                            {/* PASSWORD */}

                            <div className="register-input-group">

                                <label>
                                    Password
                                </label>

                                <div className="register-input-box">

                                    <FaLock />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        placeholder="Create password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />

                                    <button
                                        type="button"
                                        className="register-password-toggle"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >

                                        {showPassword
                                            ? <FaEyeSlash />
                                            : <FaEye />
                                        }

                                    </button>

                                </div>

                            </div>


                            {/* CONFIRM PASSWORD */}

                            <div className="register-input-group">

                                <label>
                                    Confirm Password
                                </label>

                                <div className="register-input-box">

                                    <FaLock />

                                    <input
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="confirmPassword"
                                        placeholder="Confirm password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                    />

                                    <button
                                        type="button"
                                        className="register-password-toggle"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                    >

                                        {showConfirmPassword
                                            ? <FaEyeSlash />
                                            : <FaEye />
                                        }

                                    </button>

                                </div>

                            </div>

                        </div>


                        {/* =================================
                            TERMS
                        ================================= */}

                        <label className="register-terms">

                            <input
                                type="checkbox"
                                required
                            />

                            <span>

                                I agree to the

                                <a href="#">
                                    Terms & Conditions
                                </a>

                            </span>

                        </label>


                        {/* =================================
                            REGISTER BUTTON
                        ================================= */}

                        <button
                            type="submit"
                            className="register-submit"
                        >

                            Create Account

                        </button>

                    </form>


                    {/* =================================
                        LOGIN LINK
                    ================================= */}

                    <div className="login-text">

                        Already have an account?

                        <Link to="/login">

                            Login Now

                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );
}


export default Register;