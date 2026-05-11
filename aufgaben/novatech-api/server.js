const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health-Check Endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// API-Info Endpoint
app.get('/', (req, res) => {
  res.json({
    service: 'NovaTech IoT API',
    version: process.env.API_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime()
  });
});

// Sensor-Daten Endpoint (simuliert)
app.get('/api/sensors', (req, res) => {
  const sensors = [
    { id: 'temp-001', type: 'temperature', value: 22.5, unit: '°C' },
    { id: 'hum-001', type: 'humidity', value: 45.2, unit: '%' },
    { id: 'pres-001', type: 'pressure', value: 1013.25, unit: 'hPa' }
  ];
  res.json({ sensors, count: sensors.length });
});

app.listen(PORT, () => {
  console.log(`NovaTech API Server running on port ${PORT}`);
});
