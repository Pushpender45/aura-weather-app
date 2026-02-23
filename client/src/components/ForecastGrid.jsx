/**
 * ForecastGrid.jsx
 * 
 * This component displays the 5-day forecast.
 * Concepts:
 * 1. Array.map(): We use this to loop through our forecast list and create a UI card for each day.
 * 2. Keys: Every item in a list must have a unique 'key' so React can track it efficiently.
 */

const ForecastGrid = ({ forecast }) => {
    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="w-full mt-12">
            <h3 className="text-xl font-bold text-white mb-6 px-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                5-Day Forecast
            </h3>

            {/* Tailwind Grid: 2 columns on small mobile, 5 columns on larger screens */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {forecast.map((item, index) => (
                    <div
                        key={item.day}
                        className="bg-darkCard/60 border border-gray-800/50 p-6 rounded-2xl flex flex-col items-center justify-center transition-all hover:scale-105 hover:border-accent/30 hover:bg-darkCard active:scale-95"
                    >
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">{item.day}</p>

                        <div className="text-4xl mb-3 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
                            {item.icon}
                        </div>

                        <p className="text-2xl font-bold text-white mb-1">{item.temp}°</p>
                        <p className="text-[10px] font-medium text-gray-500 uppercase text-center leading-tight">
                            {item.condition}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastGrid;
