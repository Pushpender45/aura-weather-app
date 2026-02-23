/**
 * WeatherCard.jsx
 * 
 * This component displays the weather details.
 * Concept:
 * 1. Props: This component receives data (the 'weather' object) from its parent (App.jsx).
 *    In React, data flows one way: from Top to Bottom.
 */

const WeatherCard = ({ weather }) => {
    if (!weather) return null;

    return (
        <div className="w-full bg-darkCard border border-gray-800 rounded-3xl p-10 shadow-2xl transition-all hover:border-accent/30 backdrop-blur-sm bg-opacity-80">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
                {/* Main Info */}
                <div className="text-center md:text-left">
                    <h2 className="text-5xl font-bold mb-2 tracking-tight">{weather.city}</h2>
                    <p className="text-xl text-gray-400 font-medium">{weather.condition}</p>
                </div>

                {/* Temperature Display */}
                <div className="text-center md:text-right">
                    <div className="relative inline-block">
                        <span className="text-8xl font-bold text-accent drop-shadow-[0_0_20px_rgba(88,166,255,0.4)]">
                            {weather.temp}°
                        </span>
                        <p className="text-sm text-gray-500 mt-2 uppercase tracking-[0.2em] font-bold">Celsius</p>
                    </div>
                </div>
            </div>

            {/* Stats Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent my-10"></div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-darkBg/40 p-6 rounded-2xl border border-gray-800/50 flex flex-col items-center">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-2 tracking-widest">Humidity</p>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-white">{weather.humidity}%</span>
                    </div>
                </div>

                <div className="bg-darkBg/40 p-6 rounded-2xl border border-gray-800/50 flex flex-col items-center">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-2 tracking-widest">Wind Speed</p>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-white">{weather.windSpeed} km/h</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
