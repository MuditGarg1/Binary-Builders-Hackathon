const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { getConnectionStatus } = require('./config/db');
const applicationRoutes = require('./routes/applicationRoutes');

const documentRoutes = require('./modules/document-verification/documentRoutes');

const app = express();

// Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Bank Onboarding Assistant API is running',
    database: getConnectionStatus(),
    timestamp: new Date().toISOString(),
  });
});

<<<<<<< HEAD
// Applications API Routes
app.use('/api/applications', applicationRoutes);
=======
// Document Verification & Information Matching Route
app.use('/api/documents', documentRoutes);
>>>>>>> dd2954c (feat: add OCR extraction, personal info matching for PAN/ADHAr)

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Endpoint ${req.originalUrl} not found`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
});

module.exports = app;
