import React from "react";
import { Link } from "react-router-dom";

import { FaBus } from "react-icons/fa";

import "./Navbar.css";


function Navbar() {

    return (

        <nav className="navbar">


            {/* =========================================
                LOGO
            ========================================= */}

            <Link
                to="/login"
                className="logo"
            >

                <FaBus className="logo-icon" />

                <span>
                    SmartBus
                </span>

            </Link>


            {/* =========================================
                NAVIGATION LINKS
            ========================================= */}

            <ul className="nav-links">


                {/* HOME */}

                <li>

                    <Link to="/login">
                        Home
                    </Link>

                </li>


                {/* ROUTES → LOGIN → DESTINY */}

                <li>

                    <Link to="/login?redirect=destiny">
                        Routes
                    </Link>

                </li>


                {/* BUSES → LOGIN → BUS TYPES */}

                <li>

                    <Link to="/login?redirect=buses">
                        Buses
                    </Link>

                </li>


                {/* BUS BOOKING */}

                <li>

                    <Link to="/login?redirect=bus-booking">
                        Bus Booking
                    </Link>

                </li>


                {/* ABOUT */}

                <li>

                    <Link to="/about">
                        About
                    </Link>

                </li>


                {/* CONTACT */}

                <li>

                    <Link to="/contact">
                        Contact
                    </Link>

                </li>


            </ul>


            {/* =========================================
                LOGIN / REGISTER
            ========================================= */}

            <div className="nav-buttons">

                <Link
                    to="/login"
                    className="login-btn"
                >
                    Login
                </Link>


                <Link
                    to="/register"
                    className="register-btn"
                >
                    Register
                </Link>

            </div>


        </nav>

    );

}


export default Navbar;