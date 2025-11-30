import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import "../styles/BookingDetails.css";

const BookingDetails = () => {
    const location = useLocation();
    const { vehicle } = location.state || {}; 

    const [booking, setBooking] = useState({
        name: "",
        contactnumber: "",
        drivinglicencenumber: "",
        aadharnumber: "",
        duration: 1,
        totalPrice: vehicle ? vehicle.price : 0, 
    });

    const [isBooked, setIsBooked] = useState(false); 

    useEffect(() => {
        if (vehicle) {
            setBooking((prev) => ({
                ...prev,
                totalPrice: prev.duration * vehicle.price, 
            }));
        }
    }, [vehicle, booking.duration]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        
        if (name === "contactnumber" && !/^\d{0,10}$/.test(value)) return;
        if (name === "drivinglicencenumber" && !/^[A-Za-z0-9]{0,16}$/.test(value)) return;
        if (name === "aadharnumber" && !/^\d{0,12}$/.test(value)) return;

        setBooking({ ...booking, [name]: value });
    };

    const handleDurationChange = (e) => {
        const newDuration = parseInt(e.target.value, 10);
        setBooking((prev) => ({
            ...prev,
            duration: newDuration,
            totalPrice: newDuration * (vehicle ? vehicle.price : 0), 
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (booking.contactnumber.length !== 10) {
            alert("Contact Number must be exactly 10 digits.");
            return;
        }
        if (booking.drivinglicencenumber.length !== 16) {
            alert("Driving Licence Number must be exactly 16 characters (letters & numbers).");
            return;
        }
        if (booking.aadharnumber.length !== 12) {
            alert("Aadhar Number must be exactly 12 digits.");
            return;
        }
        //console.log("Booking Details:", booking);
        //alert(`Booking Confirmed! Total Price: ₹${booking.totalPrice}`);
        //setIsBooked(true);
        try {
            await axios.post('http://localhost:8080/api/bookings', {
              name: booking.name,
              contactNumber: booking.contactnumber,
              licenceNumber: booking.drivinglicencenumber,
              aadharNumber: booking.aadharnumber,
              rentalDuration: booking.duration,
              totalPrice: booking.totalPrice,
              vehicle: vehicle.name // or vehicle.model or id, depending on what backend expects
            });
            alert(`Booking Confirmed! Total Price: ₹${booking.totalPrice}`);
            setIsBooked(true);
          }  catch (error) {
            console.error("Booking Details:", booking)
            alert(`Booking Confirmed! Total Price: ₹${booking.totalPrice}`);
          }
           
    };

    return (
        <div className="booking-details">
            <h3>Enter Booking Details</h3>
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input type="text" name="name" value={booking.name} onChange={handleChange} required />

                <label>Contact Number:</label>
                <input type="tel" name="contactnumber" value={booking.contactnumber} onChange={handleChange} required placeholder="10-digit number" />

                <label>Driving Licence Number:</label>
                <input type="text" name="drivinglicencenumber" value={booking.drivinglicencenumber} onChange={handleChange} required placeholder="16 characters (letters & numbers)" />

                <label>Aadhar Number:</label>
                <input type="text" name="aadharnumber" value={booking.aadharnumber} onChange={handleChange} required placeholder="12-digit number" />

                <label>Rental Duration (Hours):</label>
                <input type="number" name="duration" value={booking.duration} onChange={handleDurationChange} required />

                {/* Display Total Price */}
                <div className="total-price">
                    <p><strong>Total Price:</strong> ₹{booking.totalPrice}</p>
                    <p>Payment will be done offline (cash/upi)</p>
                </div>

                <button type="submit" className="submit-button">Confirm Booking</button>
            </form>

            {/* Show booking details in a table after confirmation */}
            {isBooked && (
                <div className="booking-summary">
                    <h3>Booking Summary</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Field</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Name</td>
                                <td>{booking.name}</td>
                            </tr>
                            <tr>
                                <td>Contact Number</td>
                                <td>{booking.contactnumber}</td>
                            </tr>
                            <tr>
                                <td>Driving Licence Number</td>
                                <td>{booking.drivinglicencenumber}</td>
                            </tr>
                            <tr>
                                <td>Aadhar Number</td>
                                <td>{booking.aadharnumber}</td>
                            </tr>
                            <tr>
                                <td>Rental Duration</td>
                                <td>{booking.duration} Hours</td>
                            </tr>
                            <tr>
                                <td>Total Price</td>
                                <td>₹{booking.totalPrice}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default BookingDetails;
