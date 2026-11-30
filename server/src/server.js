const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[Bank Onboarding Server] Running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`[Bank Onboarding Server] Health check available at http://localhost:${PORT}/api/health`);
});
