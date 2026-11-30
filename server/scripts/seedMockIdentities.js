const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { connectDB, disconnectDB } = require('../src/config/db');
const { MockIdentity, PanRegistry, AadhaarRegistry } = require('../src/models');

/**
 * Seed synthetic mock identities, PAN records, and Aadhaar records into MongoDB.
 * Uses idempotent bulk upserts so running multiple times produces no duplicates.
 *
 * @param {object} [options]
 * @param {boolean} [options.quiet] - Suppress console output if true.
 * @returns {Promise<{identities: number, pans: number, aadhaars: number}>}
 */
const seedMockIdentities = async (options = {}) => {
  const quiet = options.quiet || false;

  const fixturePath = path.join(__dirname, '..', 'fixtures', 'mockIdentities.json');
  if (!fs.existsSync(fixturePath)) {
    throw new Error(`Fixtures file not found at: ${fixturePath}`);
  }

  const rawData = fs.readFileSync(fixturePath, 'utf-8');
  const fixtures = JSON.parse(rawData);

  if (!quiet) {
    console.log(`[Seed Script] Loaded ${fixtures.length} synthetic fixtures from ${fixturePath}`);
  }

  // 1. Prepare bulk upserts for MockIdentity
  const identityOps = fixtures.map((item) => ({
    updateOne: {
      filter: { identityId: item.identityId },
      update: {
        $set: {
          identityId: item.identityId,
          fullName: item.fullName,
          dateOfBirth: item.dateOfBirth,
          address: item.address,
          isSynthetic: true,
        },
      },
      upsert: true,
    },
  }));

  // 2. Prepare bulk upserts for PanRegistry
  const panOps = fixtures.map((item) => ({
    updateOne: {
      filter: { panNumber: item.panNumber.toUpperCase() },
      update: {
        $set: {
          panNumber: item.panNumber.toUpperCase(),
          identityId: item.identityId,
          fullName: item.fullName,
          dateOfBirth: item.dateOfBirth,
          isSynthetic: true,
        },
      },
      upsert: true,
    },
  }));

  // 3. Prepare bulk upserts for AadhaarRegistry
  const aadhaarOps = fixtures.map((item) => ({
    updateOne: {
      filter: { aadhaarNumber: String(item.aadhaarNumber) },
      update: {
        $set: {
          aadhaarNumber: String(item.aadhaarNumber),
          identityId: item.identityId,
          fullName: item.fullName,
          dateOfBirth: item.dateOfBirth,
          address: item.address,
          isSynthetic: true,
        },
      },
      upsert: true,
    },
  }));

  // Execute bulk operations idempotently
  const [identityRes, panRes, aadhaarRes] = await Promise.all([
    MockIdentity.bulkWrite(identityOps),
    PanRegistry.bulkWrite(panOps),
    AadhaarRegistry.bulkWrite(aadhaarOps),
  ]);

  const summary = {
    identities: identityRes.upsertedCount + identityRes.modifiedCount + identityRes.matchedCount,
    pans: panRes.upsertedCount + panRes.modifiedCount + panRes.matchedCount,
    aadhaars: aadhaarRes.upsertedCount + aadhaarRes.modifiedCount + aadhaarRes.matchedCount,
  };

  if (!quiet) {
    console.log('[Seed Script] Seeding completed successfully:');
    console.log(`  - Mock Identities: ${summary.identities}`);
    console.log(`  - PAN Registry:    ${summary.pans}`);
    console.log(`  - Aadhaar Registry:${summary.aadhaars}`);
  }

  return summary;
};

// If executed directly from CLI: node scripts/seedMockIdentities.js
if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      await seedMockIdentities();
      await disconnectDB();
      console.log('[Seed Script] Exiting cleanly.');
      process.exit(0);
    } catch (err) {
      console.error('[Seed Script Error]:', err);
      process.exit(1);
    }
  })();
}

module.exports = { seedMockIdentities };
