const mongoose = require('mongoose');
const { connectDB, disconnectDB, getConnectionStatus } = require('../src/config/db');

describe('Database Configuration and Connection Module', () => {
  afterEach(async () => {
    await disconnectDB();
  });

  it('getConnectionStatus should report disconnected when not connected', () => {
    const status = getConnectionStatus();
    expect(['disconnected', 'connecting']).toContain(status);
  });

  it('disconnectDB should resolve cleanly even if already disconnected', async () => {
    await expect(disconnectDB()).resolves.not.toThrow();
  });

  it('connectDB should reject when given an invalid connection string with quick timeout', async () => {
    const invalidUri = 'mongodb://127.0.0.1:27018/nonexistent';
    await expect(connectDB(invalidUri, { serverSelectionTimeoutMS: 500 })).rejects.toThrow();
  }, 10000);

  it('connectDB should return existing connection if already connected (idempotent)', async () => {
    // Mock readyState to simulate connected state
    const originalReadyState = mongoose.connection.readyState;
    Object.defineProperty(mongoose.connection, 'readyState', { value: 1, configurable: true });

    const conn = await connectDB();
    expect(conn).toBe(mongoose.connection);

    // Restore readyState
    Object.defineProperty(mongoose.connection, 'readyState', { value: originalReadyState, configurable: true });
  });
});
