import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { PredictionContext } from '../App';

function Results() {
    const { predictions, clearPredictions } = useContext(PredictionContext);

    if (predictions.length === 0) {
        return (
            <div className="text-center animate-fade-in p-8 bg-white rounded-2xl card-shadow border border-gray-100">
                <h1 className="text-3xl font-bold text-gray-800">Prediction History</h1>
                <p className="mt-4 text-gray-500">You haven't made any predictions yet. Your results will be stored here for the session.</p>
                <Link to="/predict" className="mt-6 inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105">
                    Make a Prediction
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-extrabold text-gray-800">Prediction History</h1>
                <button onClick={clearPredictions} className="bg-red-50 text-red-600 font-semibold py-2 px-4 rounded-lg hover:bg-red-100 transition duration-300">
                    Clear History
                </button>
            </div>
            <div className="space-y-4">
                {predictions.map(p => (
                    <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center">
                            <div className="flex-grow">
                                <p className="text-sm text-gray-400 font-medium">{p.timestamp}</p>
                                <p className="font-semibold text-lg text-gray-700">{p.crop_type} in {p.soil_type} soil</p>
                            </div>
                            <div className="text-right ml-4">
                               <p className="text-3xl font-bold text-green-600">{p.result.predicted_yield_tons_per_hectare.toFixed(2)}</p>
                               <p className="text-sm font-medium text-gray-500">tons/ha</p>
                           </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Results;