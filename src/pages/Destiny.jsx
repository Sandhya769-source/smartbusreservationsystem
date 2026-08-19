import React, { useState } from "react";
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Polyline
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "./Destiny.css";


// Fix Leaflet marker icons in Vite
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",

    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",

    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png"
});


function Destiny() {

    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");

    const locations = {

        Hyderabad: [17.3850, 78.4867],

        Vijayawada: [16.5062, 80.6480],

        Visakhapatnam: [17.6868, 83.2185],

        Bangalore: [12.9716, 77.5946],

        Chennai: [13.0827, 80.2707],

        Mumbai: [19.0760, 72.8777],

        Pune: [18.5204, 73.8567],

        Delhi: [28.6139, 77.2090],

        Kolkata: [22.5726, 88.3639],

        Tirupati: [13.6288, 79.4192]
    };


    const fromPosition = locations[from];

    const toPosition = locations[to];


    const routePositions =
        fromPosition && toPosition
            ? [fromPosition, toPosition]
            : [];


    const handleSearch = (e) => {

        e.preventDefault();

        if (!from || !to) {
            alert("Please select both From and To locations.");
            return;
        }

        if (from === to) {
            alert("From and To locations cannot be the same.");
            return;
        }

    };


    return (

        <div className="destiny-page">


            {/* =========================================
                HEADER
            ========================================= */}

            <section className="destiny-header">

                <span className="destiny-tag">
                    Explore Your Journey
                </span>

                <h1>
                    Find Your <span>Route</span>
                </h1>

                <p>
                    Choose your starting point and destination
                    to explore your bus route.
                </p>

            </section>


            {/* =========================================
                SEARCH SECTION
            ========================================= */}

            <section className="route-section">

                <div className="route-card">


                    {/* FROM */}

                    <div className="location-field">

                        <label>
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

                            {Object.keys(locations).map(
                                (location) => (

                                    <option
                                        key={location}
                                        value={location}
                                    >
                                        {location}
                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    {/* ARROW */}

                    <div className="route-arrow">
                        →
                    </div>


                    {/* TO */}

                    <div className="location-field">

                        <label>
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

                            {Object.keys(locations).map(
                                (location) => (

                                    <option
                                        key={location}
                                        value={location}
                                    >
                                        {location}
                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    {/* SEARCH BUTTON */}

                    <button
                        className="route-search-btn"
                        onClick={handleSearch}
                    >
                        Search Route
                    </button>

                </div>

            </section>


            {/* =========================================
                MAP
            ========================================= */}

            <section className="map-section">

                <div className="map-heading">

                    <div>

                        <span>
                            LIVE ROUTE MAP
                        </span>

                        <h2>
                            {from && to
                                ? `${from} → ${to}`
                                : "Select your journey"}
                        </h2>

                    </div>

                </div>


                <div className="map-wrapper">

                    <MapContainer
                        center={[17.3850, 78.4867]}
                        zoom={5}
                        scrollWheelZoom={true}
                        className="route-map"
                    >

                        <TileLayer
                            attribution='&copy; OpenStreetMap contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />


                        {/* FROM MARKER */}

                        {fromPosition && (

                            <Marker position={fromPosition}>

                                <Popup>

                                    <strong>
                                        Starting Point
                                    </strong>

                                    <br />

                                    {from}

                                </Popup>

                            </Marker>

                        )}


                        {/* TO MARKER */}

                        {toPosition && (

                            <Marker position={toPosition}>

                                <Popup>

                                    <strong>
                                        Destination
                                    </strong>

                                    <br />

                                    {to}

                                </Popup>

                            </Marker>

                        )}


                        {/* ROUTE LINE */}

                        {routePositions.length === 2 && (

                            <Polyline
                                positions={routePositions}
                                pathOptions={{
                                    color: "#15966b",
                                    weight: 5
                                }}
                            />

                        )}

                    </MapContainer>

                </div>

            </section>


            {/* =========================================
                ROUTE INFORMATION
            ========================================= */}

            {from && to && (

                <section className="route-info">

                    <div className="route-info-card">

                        <div className="route-point">

                            <span className="point-dot"></span>

                            <div>

                                <small>
                                    FROM
                                </small>

                                <h3>
                                    {from}
                                </h3>

                            </div>

                        </div>


                        <div className="route-line"></div>


                        <div className="route-point">

                            <span className="point-dot destination"></span>

                            <div>

                                <small>
                                    TO
                                </small>

                                <h3>
                                    {to}
                                </h3>

                            </div>

                        </div>

                    </div>

                </section>

            )}

        </div>
    );
}

export default Destiny;