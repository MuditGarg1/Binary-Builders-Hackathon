const mongoose = require('mongoose');

/**
 * Connect to MongoDB using Mongoose.
 * @param {string} [customUri] - Optional custom connection string (used in testing or scripts).
 * @param {object} [options] - Additional Mongoose connection options.
 * @returns {Promise<mongoose.Connection>}
 */
const connectDB = async (customUri, options = {}) => {
  const uri = customUri || process.env.MONGODB_URI || 'mongodb://localhost:27017/bank_onboarding';

  // Prevent multiple connections if already connected
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: options.serverSelectionTimeoutMS || 5000,
      ...options,
    });

    const host = conn.connection.host || 'localhost';
    const dbName = conn.connection.name || 'bank_onboarding';
    console.log(`[Database] MongoDB connected: ${host}/${dbName}`);
    return conn.connection;
  } catch (error) {
    console.error(`[Database Error] Failed to connect to MongoDB: ${error.message}`);
    throw error;
  }
};

/**
 * Disconnect from MongoDB cleanly.
 * @returns {Promise<void>}
 */
const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log('[Database] MongoDB disconnected cleanly.');
  }
};

/**
 * Get human-readable connection status.
 * @returns {string} - 'disconnected' | 'connected' | 'connecting' | 'disconnecting' | 'unknown'
 */
const getConnectionStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
};

module.exports = {
  connectDB,
  disconnectDB,
  getConnectionStatus,
};
