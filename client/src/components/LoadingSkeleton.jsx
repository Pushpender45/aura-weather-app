/**
 * LoadingSkeleton.jsx
 * 
 * Provides a placeholder UI while data is fetching.
 * Concept:
 * 1. animate-pulse: A built-in Tailwind animation that makes elements fade in/out slightly.
 * 2. Visual Consistency: We mimic the size and shape of our actual components.
 */

const LoadingSkeleton = () => {
    return (
        <div className="w-full flex flex-col items-center space-y-12 animate-pulse">
            {/* 1. Main Card Skeleton */}
            <div className="w-full bg-darkCard/40 border border-gray-800 rounded-3xl p-10 h-80">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
                    <div className="space-y-4">
                        <div className="h-12 w-48 bg-gray-800 rounded-xl"></div>
                        <div className="h-6 w-32 bg-gray-800 rounded-lg"></div>
                    </div>
                    <div className="h-24 w-32 bg-gray-800 rounded-2xl"></div>
                </div>
                <div className="h-px bg-gray-800 my-10"></div>
                <div className="grid grid-cols-2 gap-6">
                    <div className="h-20 bg-gray-800/50 rounded-2xl"></div>
                    <div className="h-20 bg-gray-800/50 rounded-2xl"></div>
                </div>
            </div>

            {/* 2. Forecast Grid Skeleton */}
            <div className="w-full">
                <div className="h-8 w-40 bg-gray-800 rounded-lg mb-6"></div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-40 bg-darkCard/40 border border-gray-800/50 rounded-2xl"></div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LoadingSkeleton;
