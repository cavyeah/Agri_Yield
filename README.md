<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:081C15,40:2D6A4F,75:52B788,100:B7E4C7&height=180&section=header&text=Agri%20Yield&fontSize=56&fontColor=ffffff&fontAlignY=36&desc=Crop%20yield%20prediction%20and%207-day%20forecasting&descSize=18&descAlignY=58" alt="banner" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" alt="scikit-learn" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Forecasting-SARIMAX-2D6A4F?style=flat-square" alt="SARIMAX" />
  <img src="https://img.shields.io/badge/Regression-4%20models%20compared-52B788?style=flat-square" alt="Regression" />
  <img src="https://img.shields.io/badge/Charts-Chart.js-FF6384?style=flat-square" alt="Chart.js" />
  <img src="https://img.shields.io/badge/Build-Vite-646CFF?style=flat-square" alt="Vite" />
</p>

---

## Overview

Agri Yield is a full-stack web app that helps estimate crop yield from field conditions. It offers three ways to predict:

| Mode | Inputs | Model |
| :--- | :--- | :--- |
| **Full prediction** | Temperature, rainfall, humidity, soil type, weather condition, crop type | Regression |
| **Quick prediction** | Temperature, rainfall, humidity only | Regression |
| **7-day forecast** | Start date, soil pH, temperature, humidity, wind speed, N, P, K | SARIMAX time series |

Past predictions are kept on a **Prediction History** page, and forecasts are shown as an interactive line chart.

## Architecture

```mermaid
flowchart LR
    U[React + Vite UI<br/>Tailwind, Chart.js] -->|axios, JSON| A[FastAPI backend]
    A --> R[Regression model<br/>/predict]
    A --> S[SARIMAX model<br/>/forecast]
    A --> O[Form options<br/>soil, weather, crop]
    R --> U
    S --> U

    classDef ui fill:#081C15,stroke:#000000,color:#ffffff
    classDef api fill:#2D6A4F,stroke:#1B4332,color:#ffffff
    classDef model fill:#52B788,stroke:#2D6A4F,color:#081C15
    class U ui
    class A,O api
    class R,S model
```

---

## Modelling

### Regression experiments

1,000 samples (800 train / 200 test). Categorical features were encoded with **One-Hot** and **Leave-One-Out** encoding, each with **Standard** and **MinMax** scaling, and four models were compared.

| Model | Best R² | Best MSE |
| :--- | :---: | :---: |
| Linear Regression | 0.015 | 4.98 |
| Support Vector Regressor | 0.000 | 5.06 |
| Random Forest | -0.018 | 5.15 |
| K-Nearest Neighbours | -0.137 | 5.75 |

> [!IMPORTANT]
> All models scored R² close to zero, meaning the features in this dataset carry almost no predictive signal for yield. This motivated the move to a time-series approach and points to the need for real field data.

### Time-series forecasting

Daily data (2014 to 2023) with soil pH, temperature, humidity, wind speed and N-P-K levels.

| Model | Configuration |
| :--- | :--- |
| Univariate SARIMA | order (1, 1, 1), weekly seasonality (1, 1, 1, 7) |
| Multivariate SARIMAX | order (1, 1, 1) with weather and soil variables as exogenous inputs |

ACF / PACF plots guided the order selection, and residual diagnostics were checked. The saved model powers the 7-day forecast.

---

## Repository Structure

```
Agri_Yield/
├── frontend/              # React + Vite + Tailwind app
│   └── src/
│       ├── pages/         # Home, Predict, Results
│       └── api/           # API calls to the backend
├── backend/               # FastAPI service
├── ARIMA/
│   └── timeseries2.ipynb  # SARIMAX experiments
└── archive/
    ├── training.ipynb     # regression experiments
    └── ...                # encoders, scalers, split data
```

## Getting Started

**Backend**

```bash
cd backend
pip install fastapi uvicorn pandas scikit-learn statsmodels category_encoders
uvicorn main:app --reload        # http://127.0.0.1:8000
```

**Frontend**

```bash
cd frontend
npm install
npm run dev                      # http://localhost:5173
```

---

## Future Work

- [ ] Train on real agricultural data (for example Indian government crop production data)
- [ ] Gradient boosting models (XGBoost, CatBoost) with feature engineering
- [ ] Hold-out evaluation for the forecast (MAE, RMSE)
- [ ] Location-based live weather input
- [ ] Deploy frontend and backend

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:B7E4C7,25:52B788,60:2D6A4F,100:081C15&height=100&section=footer" alt="footer" />
</p>
