/**
 * helpMapIcon
 * Helper to convert OpenWeather codes into emojis.
 */
const helpMapIcon = (code) => {
    if (code >= 200 && code < 300) return "⛈️";
    if (code >= 300 && code < 600) return "🌧️";
    if (code >= 600 && code < 700) return "❄️";
    if (code === 800) return "☀️";
    if (code === 801) return "⛅";
    return "☁️";
};

// @desc    Get current weather and 5-day forecast
// @route   GET /api/weather?city=NAME
exports.getWeather = async (req, res) => {
    try {
        const { city } = req.query;
        if (!city) {
            return res.status(400).json({ message: "City name is required" });
        }

        const API_KEY = process.env.WEATHER_API_KEY;
        const BASE_URL = "https://api.openweathermap.org";

        // 1. Geocoding
        const geoResponse = await fetch(
            `${BASE_URL}/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
        );

        const geoData = await geoResponse.json();
        if (!geoResponse.ok || geoData.length === 0) {
            return res.status(404).json({ message: "City not found" });
        }

        const { lat, lon, name } = geoData[0];

        // 2. Parallel Fetch (Current & Forecast)
        const [currentRes, forecastRes] = await Promise.all([
            fetch(`${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`),
            fetch(`${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`)
        ]);

        if (!currentRes.ok || !forecastRes.ok) {
            throw new Error("Failed to fetch weather data");
        }

        const currentData = await currentRes.json();
        const forecastData = await forecastRes.json();

        // 3. Formatting
        const formattedData = {
            city: name,
            temp: Math.round(currentData.main.temp),
            condition: currentData.weather[0].main,
            humidity: currentData.main.humidity,
            windSpeed: Math.round(currentData.wind.speed * 3.6),
            forecast: forecastData.list
                .filter((item) => item.dt_txt.includes("12:00:00"))
                .slice(0, 5)
                .map((day) => {
                    const date = new Date(day.dt * 1000);
                    const options = { weekday: 'short' };

                    return {
                        day: new Intl.DateTimeFormat('en-US', options).format(date),
                        temp: Math.round(day.main.temp),
                        condition: day.weather[0].main,
                        icon: helpMapIcon(day.weather[0].id)
                    };
                })
        };

        res.json(formattedData);

    } catch (error) {
        console.error("Weather Controller Error:", error.message);
        res.status(500).json({ message: "Failed to fetch weather data" });
    }
};


