import { useState } from 'react';

/**
 * SearchBar.jsx
 * 
 * This component handles user input.
 * Concepts:
 * 1. Controlled Component: React manages the input's value using state.
 * 2. Lifting State Up: When you search, we send the value back to the parent (App.jsx).
 */

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the page from refreshing on submit
        if (query.trim()) {
            onSearch(query);
            setQuery(""); // Clear input after search
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-md mx-auto mb-10 group"
        >
            <div className="relative flex items-center">
                {/* Search Icon */}
                <div className="absolute left-4 text-gray-500 group-focus-within:text-accent transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a city..."
                    className="w-full bg-darkCard border border-gray-800 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/10 transition-all placeholder-gray-600"
                />

                <button
                    type="submit"
                    className="absolute right-2 bg-accent hover:bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all active:scale-95"
                >
                    Search
                </button>
            </div>
        </form>
    );
};

export default SearchBar;
