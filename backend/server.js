const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const axios = require('axios');
const authRoutes = require('./routes/auth');

const app = express();
// ... (omitting logging middlewear for brevity in replacement, but it will be preserved if TargetContent is exact)
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.post('/api/analyze-email', async (req, res) => {
    try {
        const response = await axios.post('http://127.0.0.1:5006/predict/email', req.body);
        res.json(response.data);
    } catch (error) {
        console.error('ML Service Error (Email):', error.message);
        res.status(500).json({ error: 'Failed to communicate with ML service.' });
    }
});

app.post('/api/analyze-url', async (req, res) => {
    try {
        const response = await axios.post('http://127.0.0.1:5006/predict/url', req.body);
        res.json(response.data);
    } catch (error) {
        console.error('ML Service Error (URL):', error.message);
        res.status(500).json({ error: 'Failed to communicate with ML service.' });
    }
});

app.post('/api/analyze-prompt', async (req, res) => {
    try {
        const response = await axios.post('http://127.0.0.1:5006/predict/prompt', req.body);
        res.json(response.data);
    } catch (error) {
        console.error('ML Service Error (Prompt):', error.message);
        res.status(500).json({ error: 'Failed to communicate with ML service.' });
    }
});

app.post('/api/screenshot', async (req, res) => {
    try {
        const response = await axios.post('http://127.0.0.1:5006/predict/screenshot', req.body);
        res.json(response.data);
    } catch (error) {
        console.error('ML Service Error (Screenshot):', error.message);
        res.status(500).json({ error: 'Failed to communicate with ML service.' });
    }
});

app.get('/api/health', (req, res) => res.send({ status: 'ok' }));

const PORT = process.env.PORT || 5005;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/neuroplan';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

app.use('/api/auth', authRoutes);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
});
