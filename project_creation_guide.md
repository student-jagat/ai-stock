# AI Stock Project Creation Guide

This guide documents the step-by-step process of creating the AI Stock prediction application from scratch.

## Project Architecture

The architecture consists of three main components:
1. **Frontend (React + Recharts)**: Handles the user interface, displaying stock charts and prediction results.
2. **Backend (Spring Boot + MySQL)**: Serves as the central API, managing data persistence and acting as a bridge between the frontend and the ML engine.
3. **ML Engine (Python + FastAPI)**: A microservice that fetches external financial data (via `yfinance`) and runs Machine Learning models (Linear/LSTM) for stock prediction.

---

## Step 1: Initial Setup

1. **Folder Structure**:
   We will organize the project into three distinct directories:
   - `frontend/` (React Vite project)
   - `backend/` (Spring Boot Java project)
   - `ml-engine/` (Python project)

## Step 2: Backend Generation (Spring Boot)

1. We use the Spring Initializr (or Maven) to generate a Spring Boot 3 application with the following dependencies:
   - Spring Web (REST APIs)
   - Spring Data JPA (Database access)
   - MySQL Driver (Database connection)
   - Lombok (Reduce boilerplate code)

2. We will configure the database connection in `application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/ai_stock_db
   spring.datasource.username=root
   spring.datasource.password=password
   spring.jpa.hibernate.ddl-auto=update
   ```
*(Note: Ensure you have a MySQL server running locally with a database named `ai_stock_db`)*

3. Create the Core Components:
   - `StockPrice` & `Prediction` (JPA Entities)
   - `StockRepository` & `PredictionRepository` (JPA Interfaces)
   - `StockService` & `PredictService` (Business logic)
   - `StockController` (REST Endpoints)

## Step 3: ML Engine Setup (Python)

1. Create a Python virtual environment and install dependencies:
   ```bash
   pip install fastapi uvicorn yfinance scikit-learn pandas
   ```
2. Build a FastAPI service that:
   - Fetches historical data using `yfinance`.
   - Uses `scikit-learn` for Linear Regression (or TensorFlow/Keras for LSTM) to predict future stock prices.
   - Exposes an endpoint (e.g., `POST /predict`) for the Spring Boot backend to call.

## Step 4: Frontend Setup (React)

1. Initialize a React project using Vite:
   ```bash
   npx create-vite@latest frontend --template react
   ```
2. Install UI dependencies:
   ```bash
   npm install recharts axios react-router-dom lucide-react
   ```
3. Build the UI components:
   - `StockChart`: Uses `recharts` to render historical and predicted prices.
   - `PredictionUI`: A form to search for stock symbols and trigger predictions.

## Step 5: Integration

1. The React frontend calls the Spring Boot endpoints.
2. The Spring Boot backend calls the Python ML Engine when a prediction is requested.
3. The Python Engine fetches data from Yahoo Finance, computes the prediction, and returns it.
4. Spring Boot saves the prediction in MySQL and returns it to the frontend.

---
*(This guide will be updated as we progress through the actual implementation of each step).*
