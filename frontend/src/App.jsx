import React, { useState, createContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Predict from './pages/Predict.jsx';
import Results from './pages/Results.jsx';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export const PredictionContext = createContext();

function NavBar() {
    const navLinkClasses = ({ isActive }) => 
      `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
        isActive ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'
      }`;

    return (
        <header className="w-full bg-white/80 backdrop-blur-lg sticky top-4 z-50 rounded-xl card-shadow border border-gray-100">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <NavLink to="/" className="font-extrabold text-2xl text-green-600 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor"><path d="M17.712 10.288A7.5 7.5 0 005.288 3.288L2.288 6.288A7.5 7.5 0 0014.712 16.712l3-3zM3 10a7.5 7.5 0 0111.712-6.712l-3 3A2.5 2.5 0 006.288 9.712l-3.288.288z" /></svg>
                        AgriYield
                    </NavLink>
                    <div className="flex items-center space-x-2">
                        <NavLink to="/" className={navLinkClasses}>Home</NavLink>
                        <NavLink to="/predict" className={navLinkClasses}>Predict</NavLink>
                        <NavLink to="/results" className={navLinkClasses}>Results</NavLink>
                    </div>
                </div>
            </nav>
        </header>
    );
}

function App() {
    const [predictions, setPredictions] = useState(() => {
        const saved = localStorage.getItem('predictions');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => { localStorage.setItem('predictions', JSON.stringify(predictions)); }, [predictions]);
    const addPrediction = (prediction) => { setPredictions(prev => [{ ...prediction, id: Date.now(), timestamp: new Date().toLocaleString() }, ...prev]); };
    const clearPredictions = () => { setPredictions([]); };

    return (
        <PredictionContext.Provider value={{ predictions, addPrediction, clearPredictions }}>
            <Router>
                <div className="min-h-screen main-container flex flex-col items-center p-4">
                    <NavBar />
                    <main className="w-full max-w-7xl flex-grow mt-4">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/predict" element={<Predict />} />
                            <Route path="/results" element={<Results />} />
                        </Routes>
                    </main>
                </div>
            </Router>
        </PredictionContext.Provider>
    );
}

export default App;