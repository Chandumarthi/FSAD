import React from "react";
import BookingDetails from "./BookingDetails";
import "../styles/BookingPage.css";
import Bookings from "./Bookings";

const BookingPage = () => {
    return (
        <div className="booking-page">
            <h2>Complete Your Booking</h2>
            <BookingDetails />
            <Bookings></Bookings>
        </div>
    );
};

export default BookingPage;
