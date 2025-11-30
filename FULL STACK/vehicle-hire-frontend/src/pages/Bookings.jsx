// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "../styles/Bookings.css";

// const Bookings = () => {
//     const [bookings, setBookings] = useState([]);

//     useEffect(() => {
//         const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
//         setBookings(storedBookings);
//     }, []);

//     return (
//         <div className="bookings-container">
//             <h2>Confirmed Bookings</h2>
//             <table className="bookings-table">
//                 <thead>
//                     <tr>
//                         <th>Name</th>
//                         <th>Contact</th>
//                         <th>vehicle</th>
//                         <th>Rental Duration</th>
//                         <th>Price</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {bookings.length > 0 ? (
//                         bookings.map((booking, index) => (
//                             <tr key={index}>
//                                 <td>{booking.name}</td>
//                                 <td>{booking.contact}</td>
//                                 <td>{booking.vehicle.name}</td>
//                                 <td>{booking.rentalDuration}</td>
//                                 <td>{booking.price}</td>
//                             </tr>
//                         ))
//                     ) : (
//                         <tr>
//                             <td colSpan="6">No bookings yet.</td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default Bookings;

import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Bookings.css";

const Bookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8080/api/bookings")
            .then(response => {
                setBookings(response.data);
            })
            .catch(error => {
                console.error("Error fetching bookings:", error);
            });
    }, []);

    return (
        <div className="bookings-container">
            <h2>Confirmed Bookings</h2>
            <table className="bookings-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Contact</th>
                        <th>Vehicle</th>
                        <th>Rental Duration</th>
                        <th>Total Price</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.length > 0  ? (
                        bookings.map((booking, index) => (
                            <tr key={index}>
                                <td>{booking.name}</td>
                                <td>{booking.contactNumber}</td>
                                <td>{booking.vehicle}</td>
                                <td>{booking.rentalDuration}</td>
                                <td>₹{booking.totalPrice}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No bookings yet.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Bookings;
