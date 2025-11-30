// services/VehicleService.jsx
import axios from "axios";

// Base URL of your Spring Boot backend
const BASE_URL = "http://localhost:9090/api/vehicles";

// Fetch all vehicles
export const fetchVehicles = async () => {
    try {
        const res = await axios.get(BASE_URL);
        return res.data;
    } catch (error) {
        console.error("Error fetching vehicles:", error);
        return [];
    }
};

// Add a new vehicle
export const addVehicle = async (vehicleData) => {
    try {
        const res = await axios.post(BASE_URL, vehicleData);
        return res.data;
    } catch (error) {
        console.error("Error adding vehicle:", error);
        throw error;
    }
};

// Delete a vehicle
export const deleteVehicle = async (vehicleId) => {
    try {
        await axios.delete(`${BASE_URL}/${vehicleId}`);
    } catch (error) {
        console.error("Error deleting vehicle:", error);
        throw error;
    }
};
