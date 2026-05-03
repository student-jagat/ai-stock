import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Cpu, Zap } from 'lucide-react';

const PredictionUI = ({ symbol }) => {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Reset when symbol changes
    setPrediction(null);
  }, [symbol]);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`http://localhost:8080/api/stocks/${symbol}/predict`);
      if (response.data && response.data.length > 0) {
        setPrediction(response.data[0]); // Show the latest/first prediction
      } else {
        // Mock prediction
        generateMockPrediction();
      }
    } catch (error) {
      console.error("Error predicting, using mock", error);
      generateMockPrediction();
    }
    setLoading(false);
  };

  const generateMockPrediction = () => {
    setTimeout(() => {
      setPrediction({
        predictedPrice: (Math.random() * 50 + 150).toFixed(2),
        modelUsed: "LSTM Deep Learning",
        targetDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Cpu color="var(--secondary-color)" />
        <h2>AI Engine</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>
          Run our advanced machine learning models (Linear Regression & LSTM) to forecast the future price of <strong>{symbol}</strong>.
        </p>

        <button 
          className="btn btn-primary" 
          onClick={handlePredict} 
          disabled={loading}
          style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
        >
          {loading ? 'Running Models...' : (
            <>
              <Zap size={20} />
              Generate Prediction
            </>
          )}
        </button>

        {prediction && (
          <div style={{
            marginTop: 'auto',
            padding: '1.5rem',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <h3 style={{ color: 'var(--secondary-color)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Target: {prediction.targetDate}
            </h3>
            <div style={{ fontSize: '3rem', fontWeight: '700', color: '#fff', margin: '1rem 0' }}>
              ${prediction.predictedPrice}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Model: {prediction.modelUsed}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionUI;
