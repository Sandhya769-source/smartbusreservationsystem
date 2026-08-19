import React from "react";
import { useNavigate } from "react-router-dom";

import {
    FaBus,
    FaLayerGroup,
    FaShuttleVan,
    FaBed,
    FaBolt,
    FaCouch,
    FaArrowRight
} from "react-icons/fa";

import "./Buses.css";


function Buses() {

    /* =========================================
       NAVIGATION
    ========================================= */

    const navigate = useNavigate();


    /* =========================================
       BUS TYPES
    ========================================= */

    const busTypes = [

        {
            icon: <FaShuttleVan />,
            title: "Mini Bus",

            description:
                "Compact buses designed for short-distance travel and smaller groups.",

            capacity:
                "15 - 25 Seats"
        },


        {
            icon: <FaBus />,
            title: "Single Decker Bus",

            description:
                "A comfortable single-level bus suitable for city and intercity journeys.",

            capacity:
                "40 - 50 Seats"
        },


        {
            icon: <FaLayerGroup />,
            title: "Double Decker Bus",

            description:
                "A two-level bus offering greater passenger capacity for busy routes.",

            capacity:
                "60 - 80 Seats"
        },


        {
            icon: <FaBed />,
            title: "Sleeper Bus",

            description:
                "Designed with sleeping berths for comfortable overnight journeys.",

            capacity:
                "30 - 40 Berths"
        },


        {
            icon: <FaCouch />,
            title: "Luxury Bus",

            description:
                "Premium buses offering enhanced comfort and a relaxing travel experience.",

            capacity:
                "30 - 45 Seats"
        },


        {
            icon: <FaBolt />,
            title: "Electric Bus",

            description:
                "Environmentally friendly buses powered by electricity for cleaner travel.",

            capacity:
                "30 - 50 Seats"
        }

    ];


    /* =========================================
       EXPLORE BUS
    ========================================= */

    const handleExplore = () => {

        navigate("/bus-booking");

    };


    /* =========================================
       UI
    ========================================= */

    return (

        <div className="buses-page">


            {/* =========================================
                HEADER
            ========================================= */}

            <section className="buses-header">

                <span className="buses-tag">
                    SMART BUS TRAVEL
                </span>


                <h1>

                    Explore Our

                    <span>
                        {" "}Bus Types
                    </span>

                </h1>


                <p>
                    Discover different types of buses
                    available for your journey and
                    choose the one that suits your
                    travel needs.
                </p>

            </section>



            {/* =========================================
                BUS TYPES
            ========================================= */}

            <section className="bus-types">

                <div className="bus-grid">


                    {busTypes.map(
                        (bus, index) => (

                            <div
                                className="bus-card"
                                key={index}
                            >


                                {/* =================================
                                    ICON
                                ================================= */}

                                <div className="bus-card-icon">

                                    {bus.icon}

                                </div>



                                {/* =================================
                                    TITLE
                                ================================= */}

                                <h2>
                                    {bus.title}
                                </h2>



                                {/* =================================
                                    DESCRIPTION
                                ================================= */}

                                <p>
                                    {bus.description}
                                </p>



                                {/* =================================
                                    CAPACITY
                                ================================= */}

                                <span className="bus-capacity">

                                    {bus.capacity}

                                </span>



                                {/* =================================
                                    EXPLORE BUTTON
                                ================================= */}

                                <button
                                    className="bus-explore-btn"
                                    type="button"
                                    onClick={handleExplore}
                                >

                                    Explore

                                    <FaArrowRight />

                                </button>


                            </div>

                        )
                    )}

                </div>

            </section>


        </div>

    );

}


export default Buses;