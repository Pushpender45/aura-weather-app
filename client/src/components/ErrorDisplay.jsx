/**
 * ErrorDisplay.jsx
 * 
 * Shows a user-friendly error message when search fails.
 */

const ErrorDisplay = ({ message, onRetry }) => {
    return (
        <div className="w-full bg-red-500/10 border border-red-500/20 p-8 rounded-3xl flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
            <div className="bg-red-500/20 p-4 rounded-2xl mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Oops! Something went wrong</h3>
            <p className="text-gray-400 mb-6 max-w-xs">{message || "We couldn't find that city. Please check the spelling and try again."}</p>

            {onRetry && (
                <button
                    onClick={onRetry}
                    className="bg-accent/20 hover:bg-accent/30 text-accent px-6 py-2 rounded-xl text-sm font-bold transition-all"
                >
                    Back to Home
                </button>
            )}
        </div>
    );
};

export default ErrorDisplay;
