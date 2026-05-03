from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import yfinance as yf
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from datetime import datetime, timedelta

app = FastAPI()

class PredictionResponse(BaseModel):
    symbol: str
    predictions: list

@app.get("/fetch/{symbol}")
def fetch_historical_data(symbol: str, period: str = "1y"):
    """Fetches historical stock data from Yahoo Finance"""
    try:
        stock = yf.Ticker(symbol)
        hist = stock.history(period=period)
        if hist.empty:
            raise HTTPException(status_code=404, detail="Symbol not found")
        
        hist = hist.reset_index()
        data = []
        for index, row in hist.iterrows():
            data.append({
                "date": row['Date'].strftime('%Y-%m-%d'),
                "open": round(row['Open'], 2),
                "high": round(row['High'], 2),
                "low": round(row['Low'], 2),
                "close": round(row['Close'], 2),
                "volume": int(row['Volume'])
            })
        return {"symbol": symbol, "data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict/{symbol}", response_model=PredictionResponse)
def predict_stock(symbol: str):
    """Predicts future stock prices using Linear Regression on historical data"""
    try:
        stock = yf.Ticker(symbol)
        hist = stock.history(period="1y")
        if hist.empty:
            raise HTTPException(status_code=404, detail="Symbol not found for prediction")
        
        # Prepare data for Linear Regression
        hist = hist.reset_index()
        hist['Date_Ordinal'] = pd.to_datetime(hist['Date']).map(datetime.toordinal)
        
        X = hist[['Date_Ordinal']]
        y = hist['Close']
        
        model = LinearRegression()
        model.fit(X, y)
        
        # Predict for the next 7 days
        last_date = pd.to_datetime(hist['Date'].iloc[-1])
        predictions = []
        
        for i in range(1, 8):
            target_date = last_date + timedelta(days=i)
            # Skip weekends
            if target_date.weekday() >= 5:
                continue
                
            target_ordinal = np.array([[target_date.toordinal()]])
            pred_price = model.predict(target_ordinal)[0]
            
            predictions.append({
                "date": target_date.strftime('%Y-%m-%d'),
                "price": round(pred_price, 2),
                "model": "Linear Regression"
            })
            
        return PredictionResponse(symbol=symbol, predictions=predictions)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
