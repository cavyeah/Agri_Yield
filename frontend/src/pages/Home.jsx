import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="text-center animate-fade-in bg-white rounded-2xl card-shadow p-12 border border-gray-100">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Next-Generation <br />
            <span className="text-green-600">Agricultural Forecasting</span>
        </h1>
        <p className="text-lg text-gray-500 mt-6 max-w-2xl mx-auto">
            Utilize dual-model AI to get precise single-day yield predictions and powerful 7-day time-series forecasts. Make data-driven decisions for a more productive harvest.
        </p>
        <div className="mt-10 flex justify-center gap-4">
            <Link to="/predict" className="bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300">
                Start Predicting
            </Link>
        </div>
    </div>
  );
}

export default Home;