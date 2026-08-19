import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import Footer from "./components/footer/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import BusServices from "./pages/BusServices";
import Destiny from "./pages/Destiny";
import Buses from "./pages/Buses";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BusBooking from "./pages/BusBooking";
import AvailableBuses from "./pages/AvailableBuses";
import BookingPayment from "./pages/BookingPayment";
import MyProfile from "./pages/MyProfile";
import BookingHistory from "./pages/BookingHistory";
import ForgotPassword from "./pages/ForgotPassword";


function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Footer />
        </>
    );
}


function App() {

    return (
        <Routes>

            {/* HOME */}
            <Route
                path="/"
                element={<Home />}
            />

            {/* LOGIN */}
            <Route
                path="/login"
                element={<Login />}
            />

            {/* REGISTER */}
            <Route
                path="/register"
                element={<Register />}
            />

            {/* ROUTES */}
            <Route
                path="/destiny"
                element={<Destiny />}
            />

            {/* BUSES */}
            <Route
                path="/buses"
                element={<Buses />}
            />

            {/* BUS SERVICES */}
            <Route
                path="/bus-services"
                element={<BusServices />}
            />

            <Route
                path="/about"
                element={<About />}
            />
            <Route
                path="/contact"
                element={<Contact />}
            />
            <Route
                path="/bus-booking"
                element={<BusBooking />}
            />
            <Route
                path="/available-buses"
                element={<AvailableBuses />}
            />
            <Route
                path="/booking-payment"
                element={<BookingPayment />}
            />
            <Route
                path="/my-profile"
                element={<MyProfile />}
            />
            <Route
                path="/booking-history"
                element={<BookingHistory />}
            />
            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />

        </Routes>
    );
}


export default App;