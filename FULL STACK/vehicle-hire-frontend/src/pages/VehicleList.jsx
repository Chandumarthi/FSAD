import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/VehicleList.css";

const VehicleList = () => {
    const [typeFilter, setTypeFilter] = useState("All");
    const [priceFilter, setPriceFilter] = useState("All");
    const navigate = useNavigate();

    const vehicles = [
        { id: 1, brand: "Maruthi Suzuki", model: "Swift", type: "Hatchback", mileage: "15 kmpl", price: 1001, image: "/images/car1.jpg" },
        { id: 2, brand: "Hyundai", model: "Verna", type: "Sedan", mileage: "13 kmpl", price: 750, image: "/images/car2.jpg" },
        { id: 3, brand: "Mahindra", model: "XUV 700", type: "SUV", mileage: "11 kmpl", price: 998, image: "/images/car3.jpg" },
        { id: 4, brand: "Volkswagen", model: "Virtus", type: "Sedan", mileage: "9 kmpl", price: 1100, image: "/images/car4.jpg" },
        { id: 5, brand: "BMW", model: "X5", type: "SUV", mileage: "17 kmpl", price: 2000, image: "/images/car5.jpg" },
        { id: 6, brand: "Tata", model: "Altroz", type: "Hatchback", mileage: "14 kmpl", price: 600, image: "/images/car6.jpg" }
    ];

    // Apply both filters
    const filteredVehicles = vehicles.filter(vehicle => 
        (typeFilter === "All" || vehicle.type === typeFilter) &&
        (priceFilter === "All" || 
            (priceFilter === "Below 999" && vehicle.price < 999) ||
            // (priceFilter === "800-1000" && vehicle.price >= 800 && vehicle.price <= 999) ||
            (priceFilter === "Above 1000" && vehicle.price > 1000))
    );

    const handleSelectVehicle = (vehicleId) => {
        navigate(`/vehicles/${vehicleId}`);
    };

    return (
        <div className="vehicle-container">
            <div className="filters-container">
                {/* First Filter Box (Vehicle Type) */}
                <div className="filter-box">
                    <label>Filter by Type:</label>
                    <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                        <option value="All">All</option>
                        <option value="SUV">SUV</option>
                        <option value="Sedan">Sedan</option>
                        <option value="Hatchback">Hatchback</option>
                    </select>
                </div>

                {/* Second Filter Box (Price Range) */}
                <div className="filter-box second-filter">
                    <label>Filter by Price:</label>
                    <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                        <option value="All">All</option>
                        <option value="Below 999">Below ₹999</option>
                        {/* <option value="800-1000">₹800 - ₹999</option> */}
                        <option value="Above 1000">Above ₹1000</option>
                    </select>
                </div>
            </div>

            {/* Vehicle List */}
            <div className="vehicle-list">
                {filteredVehicles.map((vehicle) => (
                    <div className="vehicle-card" key={vehicle.id}>
                        <img src={vehicle.image} alt={vehicle.model} />
                        <h3>{vehicle.brand} {vehicle.model}</h3>
                        <p>Type: {vehicle.type}</p>
                        <p>Mileage: {vehicle.mileage}</p>
                        <p>Price: ₹{vehicle.price} Per Hour</p>
                        <button onClick={() => handleSelectVehicle(vehicle.id)}>Select</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VehicleList;
