import React from "react";
import "../styles/Admin.css";

const Admin = () => {
    return (
        <div className="admin-container">
            <h1>Welcome to Spree Car Rentals - Admin Dashboard</h1>
            
            <section className="admin-section">
                <h2>About Spree Car Rentals</h2>
                <p>
                    Spree Car Rentals is a leading vehicle rental service designed to provide customers 
                    with the best car rental experience. Whether you're looking for a luxury sedan, an 
                    SUV for an off-road adventure, or an economy car for daily commutes, we offer a wide 
                    range of vehicles to suit your needs.
                </p>
            </section>

            <section className="admin-section">
                <h2>Why Choose Us?</h2>
                <ul>
                    <li>🚗 <strong>Diverse Fleet:</strong> From compact cars to premium luxury vehicles, we have it all.</li>
                    <li>⚡ <strong>Easy Booking Process:</strong> A seamless online reservation system.</li>
                    <li>💰 <strong>Affordable Pricing:</strong> Transparent and competitive pricing with no hidden charges.</li>
                    <li>🛠 <strong>Well-Maintained Cars:</strong> Regularly serviced vehicles to ensure safety and comfort.</li>
                    <li>🔐 <strong>Secure & Reliable:</strong> Insurance and 24/7 customer support for a hassle-free journey.</li>
                    
                </ul>
            </section>
           
            <section className="admin-section">
                <h2>Admin Features</h2>
                <ul>
                    <li>🔹 View and manage vehicle listings.</li>
                    <li>🔹 Track bookings and customer details.</li>
                    <li>🔹 Monitor pricing and promotional offers.</li>
                    <li>🔹 Handle customer queries and feedback.</li>
                </ul>
            </section>
            <section className="admin-section">
                <h2>Help & Support</h2>
                <ul>
                    
                    <li> <strong> Email: </strong> spreerentals@gmail.com </li>
                    <li> <strong> Moblie: </strong> 0123456789 </li>
                    <li> <strong> Store location: </strong> Spree car rentals, Plot No 22, Aditya Gardens Rd, Sri Sai Nagar, Vasanth Nagar Colony, Pragathi Nagar, Hyderabad, Telangana 500090 </li>

                </ul>
            </section>
            <footer className="admin-footer">
                <p>🚀 <strong>Drive with Spree, Drive with Confidence!</strong></p>
            </footer>
        </div>
    );
};

export default Admin;
