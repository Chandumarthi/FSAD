import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Admin from "./pages/Admin.jsx";
import Login from "./pages/Login.jsx";
import VehicleList from "./pages/VehicleList.jsx";
import VehicleDetail from "./pages/VehicleDetail.jsx";
import BookingDetails from "./pages/BookingDetails.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Bookings from "./pages/Bookings.jsx";

import "./styles/global.css";

const App = () => {
    const [completedBookings, setCompletedBookings] = useState([]); // State to store completed bookings

    // Function to add a new booking to the completed list
    const addCompletedBooking = (booking) => {
        setCompletedBookings((prevBookings) => [...prevBookings, booking]);
    };

    return (
        <Router>
            <Navbar completedBookings={completedBookings} /> {/* Pass completedBookings to Navbar */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/vehicles" element={<VehicleList />} />
                <Route path="/vehicles/:id" element={<VehicleDetail />} />
                <Route path="/booking" element={<BookingDetails addCompletedBooking={addCompletedBooking} />} /> {/* Pass addCompletedBooking to BookingDetails */}
                <Route path="/admin" element={<Admin />} />
                <Route path="/login" element={<Login />} />
                <Route path="/bookings" element={<Bookings />} />
            </Routes>
            <Footer />
        </Router>
    );
};

export default App;
