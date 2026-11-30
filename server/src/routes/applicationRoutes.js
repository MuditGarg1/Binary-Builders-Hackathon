const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Application = require('../models/Application');
const { validateApplication, getMockIdentities } = require('../services/validationEngine');

// In-memory fallback cache when MongoDB is offline
const memoryStore = new Map();

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

// 1. Get synthetic identities for 1-click test fill
router.get('/identities', (req, res) => {
  const identities = getMockIdentities();
  res.status(200).json({
    status: 'ok',
    total: identities.length,
    identities: identities.slice(0, 10), // return top 10 for quick UI selector
  });
});

// 2. Real-time verification without saving
router.post('/verify', async (req, res) => {
  try {
    const validationResults = await validateApplication(req.body);
    res.status(200).json({
      status: 'ok',
      validationResults,
    });
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: err.message,
    });
  }
});

// 3. Submit application
router.post('/submit', async (req, res) => {
  try {
    const payload = req.body;
    const validationResults = await validateApplication(payload);

    const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const applicationId = payload.applicationId || `NB-SB-2026-${randomSuffix}`;

    const status = validationResults.isValid ? 'UNDER_REVIEW' : 'CORRECTION_REQUIRED';

    const appDoc = {
      applicationId,
      status,
      fullName: payload.fullName,
      dateOfBirth: payload.dateOfBirth,
      mobile: payload.mobile,
      email: payload.email,
      panNumber: payload.panNumber ? payload.panNumber.toUpperCase() : '',
      aadhaarNumber: payload.aadhaarNumber,
      address: payload.address || {},
      documents: payload.documents || {},
      validationResults,
      employeeNotes: '',
      reviewedBy: null,
      reviewedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (isDbConnected()) {
      const saved = await Application.findOneAndUpdate(
        { applicationId },
        appDoc,
        { upsert: true, new: true }
      );
      return res.status(201).json({
        status: 'ok',
        message: 'Application submitted successfully to database',
        application: saved,
      });
    }

    // In-memory store fallback
    memoryStore.set(applicationId, appDoc);
    return res.status(201).json({
      status: 'ok',
      message: 'Application submitted successfully (in-memory mode)',
      application: appDoc,
    });
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Failed to submit application',
    });
  }
});

// 4. Get all applications (Employee Dashboard)
router.get('/', async (req, res) => {
  try {
    if (isDbConnected()) {
      const apps = await Application.find().sort({ createdAt: -1 });
      return res.status(200).json({
        status: 'ok',
        applications: apps,
      });
    }

    // In-memory fallback
    const apps = Array.from(memoryStore.values()).reverse();
    return res.status(200).json({
      status: 'ok',
      applications: apps,
    });
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch applications',
    });
  }
});

// 5. Get application by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (isDbConnected()) {
      const app = await Application.findOne({ applicationId: id });
      if (!app) {
        return res.status(404).json({ status: 'error', message: 'Application not found' });
      }
      return res.status(200).json({ status: 'ok', application: app });
    }

    const app = memoryStore.get(id);
    if (!app) {
      return res.status(404).json({ status: 'error', message: 'Application not found' });
    }
    return res.status(200).json({ status: 'ok', application: app });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// 6. Update decision by Bank Employee
router.patch('/:id/decision', async (req, res) => {
  const { id } = req.params;
  const { decision, notes, reviewedBy } = req.body;

  if (!['APPROVED', 'REJECTED', 'CORRECTION_REQUIRED', 'UNDER_REVIEW'].includes(decision)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid decision status',
    });
  }

  try {
    const updateData = {
      status: decision,
      employeeNotes: notes || '',
      reviewedBy: reviewedBy || 'Bank Officer (Demo)',
      reviewedAt: new Date(),
    };

    if (isDbConnected()) {
      const updated = await Application.findOneAndUpdate(
        { applicationId: id },
        { $set: updateData },
        { new: true }
      );
      if (!updated) {
        return res.status(404).json({ status: 'error', message: 'Application not found' });
      }
      return res.status(200).json({
        status: 'ok',
        message: `Application marked as ${decision}`,
        application: updated,
      });
    }

    const existing = memoryStore.get(id);
    if (!existing) {
      return res.status(404).json({ status: 'error', message: 'Application not found' });
    }
    const updated = { ...existing, ...updateData, updatedAt: new Date() };
    memoryStore.set(id, updated);
    return res.status(200).json({
      status: 'ok',
      message: `Application marked as ${decision}`,
      application: updated,
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

module.exports = router;
