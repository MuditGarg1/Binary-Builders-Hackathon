const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    fileName: { type: String, default: '' },
    fileType: { type: String, default: 'image/svg+xml' },
    dataUrl: { type: String, default: '' },
    extractedNumber: { type: String, default: '' },
    extractedName: { type: String, default: '' },
    extractedDob: { type: String, default: '' },
    isVerified: { type: Boolean, default: false },
  },
  { _id: false }
);

const issueSchema = new mongoose.Schema(
  {
    field: { type: String, required: true },
    severity: { type: String, enum: ['error', 'warning', 'info'], default: 'error' },
    code: { type: String, required: true },
    message: { type: String, required: true },
    explanation: { type: String, default: '' },
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    applicationId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['DRAFT', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'CORRECTION_REQUIRED'],
      default: 'UNDER_REVIEW',
      index: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    dateOfBirth: {
      type: String,
      required: [true, 'Date of birth is required'],
      trim: true,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
    },
    panNumber: {
      type: String,
      required: [true, 'PAN number is required'],
      trim: true,
      uppercase: true,
    },
    aadhaarNumber: {
      type: String,
      required: [true, 'Aadhaar number is required'],
      trim: true,
    },
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      postalCode: { type: String, default: '' },
    },
    documents: {
      panCard: { type: documentSchema, default: () => ({}) },
      aadhaarCard: { type: documentSchema, default: () => ({}) },
    },
    validationResults: {
      isValid: { type: Boolean, default: false },
      panRegistryMatch: { type: Boolean, default: false },
      aadhaarRegistryMatch: { type: Boolean, default: false },
      nameMatch: { type: Boolean, default: false },
      dobMatch: { type: Boolean, default: false },
      matchScore: { type: Number, default: 0 },
      issues: [issueSchema],
      aiExplanation: { type: String, default: '' },
    },
    employeeNotes: {
      type: String,
      default: '',
    },
    reviewedBy: {
      type: String,
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'applications',
  }
);

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
