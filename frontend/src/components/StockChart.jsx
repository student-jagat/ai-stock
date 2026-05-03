import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import axios from 'axios';

const StockChart = ({ symbol }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // We'll use mock data if backend is not ready, but try fetching first
        const response = await axios.get(`http://localhost:8080/api/stocks/${symbol}/history`);
        if (response.data && response.data.length > 0) {
          setData(response.data);
        } else {
          // Mock data
          generateMockData();
        }
      } catch (error) {
        console.error("Error fetching data, using mock", error);
        generateMockData();
      }
      setLoading(false);
    };

    fetchData();
  }, [symbol]);

  const generateMockData = () => {
    const mock = [];
    let price = 150;
    for (let i = 30; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      price = price + (Math.random() * 10 - 4);
      mock.push({
        date: d.toISOString().split('T')[0],
        close: price.toFixed(2),
      });
    }
    setData(mock);
  };

  return (
    <div className="glass-card" style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>{symbol} - Historical Performance</h2>
      {loading ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p>Loading chart data...</p>
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="date" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
              <YAxis domain={['auto', 'auto']} stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--glass-bg)', borderColor: 'var(--glass-border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--primary-color)' }}
              />
              <Area type="monotone" dataKey="close" stroke="var(--primary-color)" fillOpacity={1} fill="url(#colorClose)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default StockChart;
