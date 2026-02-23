import { useState, useEffect } from 'react';
import { getWeatherData } from './services/weatherService';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastGrid from './components/ForecastGrid';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorDisplay from './components/ErrorDisplay';

/**
 * App.jsx (Final Polish Edition)
 * 
 * We've added:
 * 1. Loading Skeletons: No more layout shifts when fetching data.
 * 2. Error States: Clear feedback if a city isn't found.
 */

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherData(city);
      setWeather(data);
    } catch (err) {
      setError("We couldn't find the weather for that location. Please try another city.");
    } finally {
      setLoading(false);
    }
  };

  /**
   * getBgGradient
   * Returns a Tailwind gradient class based on the weather condition.
   */
  const getBgGradient = () => {
    if (!weather) return "from-darkCard/20 via-darkBg to-darkBg";

    const condition = weather.condition.toLowerCase();
    if (condition.includes("sunny")) return "from-orange-500/10 via-darkBg to-darkBg";
    if (condition.includes("rain")) return "from-blue-500/10 via-darkBg to-darkBg";
    if (condition.includes("cloud")) return "from-gray-500/10 via-darkBg to-darkBg";
    return "from-darkCard/20 via-darkBg to-darkBg";
  };

  useEffect(() => {
    handleSearch("New York");
  }, []);

  return (
    <div className={`min-h-screen w-full flex flex-col items-center transition-all duration-1000 bg-gradient-to-br ${getBgGradient()}`}>
      <div className="w-full max-w-4xl px-4 py-10 flex flex-col items-center">
        {/* Brand Header */}
        <header className="mb-12 text-center">
          <div className="inline-block p-3 rounded-2xl bg-accent/10 mb-4 border border-accent/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2 tracking-tighter">Aura Weather</h1>
          <p className="text-gray-500 font-medium">Modern Dark Interface • Tailwind CSS</p>
        </header>

        <main className="w-full space-y-12">
          {/* Search Input Component */}
          <SearchBar onSearch={handleSearch} />

          {/* Conditional Rendering */}
          {error ? (
            <ErrorDisplay message={error} onRetry={() => handleSearch("New York")} />
          ) : loading ? (
            <LoadingSkeleton />
          ) : (
            <>
              {/* 1. Current Weather Card */}
              <WeatherCard weather={weather} />

              {/* 2. 5-Day Forecast Grid */}
              <ForecastGrid forecast={weather.forecast} />
            </>
          )}
        </main>

        <footer className="mt-20 text-center">
          <p className="text-gray-600 text-xs font-medium uppercase tracking-[0.3em]">
            Designed for Excellence
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
