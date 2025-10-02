import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

export const getOptions = async () => {
    const [soils, weathers, crops] = await Promise.all([
        axios.get(`${API_BASE_URL}/soil_types`),
        axios.get(`${API_BASE_URL}/weather_conditions`),
        axios.get(`${API_BASE_URL}/crop_types`)
    ]);
    return { soils: soils.data, weathers: weathers.data, crops: crops.data };
};

export const postPrediction = async (data) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/predict`, data);
        return response.data;
    } catch (error) {
        console.error("Error connecting for prediction:", error);
        throw new Error("Prediction request failed.");
    }
};

// ** UPDATED FUNCTION **
// This now calls your own backend's /forecast endpoint
export const getModelForecast = async (data) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/forecast`, data);
        return response.data;
    } catch (error) {
        console.error("Error connecting for forecast:", error);
        throw new Error("7-Day forecast request failed.");
    }
};