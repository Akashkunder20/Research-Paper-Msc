# 📈 Stock Market Prediction: A Comparative Analysis of Machine Learning Models

## 📌 Overview
This project explores **stock market prediction** using machine learning and deep learning techniques.  
The goal is to forecast the **next day’s closing stock price** based on historical market data.  
Three models were implemented and compared:

- **XGBoost Regression**
- **Support Vector Regression (SVR)**
- **Long Short-Term Memory with Attention (LSTM+AT)**

The project includes a **comparative analysis** of these models using multiple performance metrics to identify the most accurate and stable approach.

---

## 🎯 Objectives
- Compare and evaluate **XGBoost, LSTM+AT, and SVR** models on stock market datasets.
- Use metrics like **MAE, RMSE, R², and Directional Accuracy** for fair evaluation.
- Identify the most reliable model for **short-term stock price forecasting**.
- Deploy the final model in a **Flask-based web application** for real-time predictions.

---

## 🛠️ Methodology
1. **Data Collection**  
   - Historical stock data sourced from **Kaggle** (CSV format).  
   - Features: `Open`, `High`, `Low`, `Close`, `Volume`.

2. **Data Preprocessing**  
   - Handling missing values.  
   - Date formatting and normalization.  
   - Conversion of categorical/non-numeric data.

3. **Feature Engineering**  
   - Extracted time-based features (day, month, weekday).  
   - Correlation analysis to improve model performance.

4. **Model Training & Validation**  
   - Train-test split: **80:20 ratio**.  
   - Models trained on multiple stock datasets (e.g., BAJAJ-AUTO, ADANIPORTS, ASIANPAINT, AXISBANK, BHARTI AIRTEL).

5. **Evaluation Metrics**  
   - **Mean Absolute Error (MAE)**  
   - **Root Mean Squared Error (RMSE)**  
   - **R² Score**  
   - **Directional Accuracy**

6. **Deployment**  
   - Flask web application for interactive predictions.  
   - Users can upload datasets and get **next-day closing price forecasts**.

---

## 📊 Results
- **XGBoost** consistently outperformed other models:
  - Accuracy: **99.68% (BAJAJ-AUTO)**, **99.63% (ADANIPORTS)**, **99.27% (BHARTI AIRTEL)**, **98.93% (ASIANPAINT)**, **99.57% (AXISBANK)**.
  - Lowest RMSE and MAE values across datasets.
  - R² scores close to **1.0**, showing strong explanatory power.

- **LSTM+Attention** performed well but struggled during high volatility.  
- **SVR** captured general trends but had higher errors and lower accuracy compared to XGBoost and LSTM+AT.

---

## 🚀 Tech Stack
- **Programming Language:** Python  
- **Frameworks/Libraries:**  
  - `XGBoost`, `scikit-learn`, `TensorFlow/Keras`  
  - `Flask` (for deployment)  
  - `Pandas`, `NumPy`, `Matplotlib`, `Seaborn` (for preprocessing & visualization)  
- **Development Environment:** Jupyter Notebook  
- **Dataset Source:** Kaggle  

---

## 🔮 Future Scope
- Integrating **external factors** like news sentiment, macroeconomic indicators, and global events.  
- Building **hybrid models** combining historical data with external signals.  
- Improving **real-time deployment** with cloud-based APIs.  
- Extending to **long-term forecasting** beyond next-day predictions.

---
## 🌐 Live Demo
Try the deployed Flask web app here: [Stock Prediction App](https://stockapp2026.onrender.com)

