import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/VehicleDetail.css";

const VehicleDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const vehicles = [
        { id: 1, brand: "Maruthi Suzuki", model: "Swift", type: "Hatchback", mileage: "15 kmpl", price: 1001, image: "/images/car1.jpg", description: "Unlock Your Journey, Drive Uniqueness." },
        { id: 2, brand: "Hyundai", model: "Verna", type: "Sedan", mileage: "13 kmpl", price: 750, image: "/images/car2.jpg", description: "Ignite Your Passion for Class, Drive with Style." },
        { id: 3, brand: "Mahindra", model: "XUV 700", type: "SUV", mileage: "11 kmpl", price: 998, image: "/images/car3.jpg", description: "Unleash the Extraordinary, Drive with comfort." },
        { id: 4, brand: "Volkswagen", model: "Virtus", type: "Sedan", mileage: "9 kmpl", price: 1100, image: "/images/car4.jpg", description: "Feel the Adrenaline, Conquer the Road." },
        { id: 5, brand: "BMW", model: "X5", type: "SUV", mileage: "17 kmpl", price: 2000, image: "/images/car5.jpg", description: "Experience the Uniqueness of Luxury." },
        { id: 6, brand: "Tata", model: "Altroz", type: "Hatchback", mileage: "14 kmpl", price: 600, image: "/images/car6.jpg", description: "Driving Excellence, Unleashing Innovation." }
    ];

    const vehicle = vehicles.find(v => v.id === parseInt(id));

    if (!vehicle) {
        return <h2>Vehicle not found</h2>;
    }

    const handleBooking = () => {
        navigate("/booking", { state: { vehicle } });
    };
    
    

    return (
        <div className="vehicle-detail">
            <img src={vehicle.image} alt={vehicle.model} />
            <h2>{vehicle.brand} {vehicle.model}</h2>
            <p>Type: {vehicle.type}</p>
            <p>Mileage: {vehicle.mileage}</p>
            <p>{vehicle.description}</p>
            <p><strong>Price:</strong> ₹{vehicle.price} per Hour</p>
            <button className="booking-button" onClick={handleBooking}>Continue Booking</button>
        </div>
    );
};

export default VehicleDetail;