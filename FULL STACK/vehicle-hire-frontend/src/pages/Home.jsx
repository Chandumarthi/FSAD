import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
    const navigate = useNavigate();

    const handleExploreClick = () => {
        navigate("/vehicles"); 
    };

    return (
        <div className="home-container">
            <div className="overlay">
                <h1>Welcome to Spree Car Rentals</h1>
                <p>Drive the car you love, with the service you trust – Spree Car Rentals.</p>
                <button className="explore-btn" onClick={handleExploreClick}>
                    Explore Cars
                </button>
            </div>
        </div>
    );
};

export default Home;
