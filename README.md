# AI Stock Predictor

This is a full-stack AI-driven stock analysis and prediction application.

![AI Stock Architecture](https://via.placeholder.com/800x400.png?text=AI+Stock+Architecture)

## Features
- **Frontend**: React + Recharts for displaying interactive stock charts and prediction UI, featuring a modern glassmorphism design.
- **Backend API**: Spring Boot 3 + Spring Data JPA for REST endpoints and MySQL/H2 integration.
- **ML Engine**: Python FastAPI service utilizing `yfinance` and `scikit-learn` (Linear Regression) to forecast the next 7 days of stock prices.

## Prerequisites
- Node.js (v18+)
- Java 17+
- Python 3.9+
- MySQL 8 (Optional, currently configured to use an in-memory H2 database for out-of-the-box functionality).

## Running the Project Locally

The project consists of three separate services that need to be run concurrently.

### 1. Start the ML Engine (Python)
```bash
cd ml-engine
python -m venv venv
# On Windows: .\venv\Scripts\activate
# On Mac/Linux: source venv/bin/activate
pip install -r requirements.txt # (Or install fastapi uvicorn yfinance scikit-learn pandas)
uvicorn main:app --reload --port 8000
```

### 2. Start the Backend (Spring Boot)
```bash
cd backend
# On Windows:
.\gradlew.bat bootRun
# On Mac/Linux:
./gradlew bootRun
```
*Note: The backend runs on port 8080 and automatically connects to the ML Engine on port 8000.*

### 3. Start the Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
*The frontend will typically run on `http://localhost:5173` or `http://localhost:5174`.*

## License
MIT
