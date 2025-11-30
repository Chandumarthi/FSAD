import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="logo">
                🚗 <Link to="/">SPREE CAR RENTALS</Link>
            </div>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/vehicles">Vehicles</Link></li>
                <li><Link to="/bookings">Bookings</Link></li>
                <li><Link to="/login" className="login-btn">Login</Link></li>
                <li><Link to="/admin">Admin</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;
