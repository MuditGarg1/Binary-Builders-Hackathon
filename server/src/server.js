const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 5000;

// Initialize server and attempt database connection
const startServer = async () => {
  try {
    await connectDB();
  } catch (err) {
    console.warn('[Database] Initial connection attempt failed. Server will continue running, and retry on demand.');
  }

  app.listen(PORT, () => {
    console.log(`[Bank Onboarding Server] Running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
    console.log(`[Bank Onboarding Server] Health check available at http://localhost:${PORT}/api/health`);
  });
};

startServer();
