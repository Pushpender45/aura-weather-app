/**
 * weatherService.js (Real Data Edition)
 * 
 * We are now communicating with the real OpenWeatherMap servers.
 * Logic Flow:
 * 1. Geocoding API: City Name -> Lat/Lon Coords
 * 2. One Call 3.0 API: Coords -> Full Weather & 5-Day Forecast
 */

// Use environment variable for production, fallback to local for development
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5001/api/weather";

/**
 * getWeatherData
 * Calls our Node.js backend to fetch weather data using Native Fetch.
 */
export const getWeatherData = async (city) => {
    try {
        console.log(`Fetching weather for ${city} from our backend using Fetch...`);

        const response = await fetch(`${BACKEND_URL}?city=${city}`);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to fetch weather data");
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Weather Service Error:", error.message);
        throw error;
    }
};


