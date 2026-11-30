const mongoose = require('mongoose');

const AADHAAR_REGEX = /^\d{12}$/;

const addressSchema = new mongoose.Schema(
  {
    houseNumber: { type: String, trim: true, default: '' },
    street: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, required: true },
    state: { type: String, trim: true, required: true },
    postalCode: { type: String, trim: true, required: true },
  },
  { _id: false }
);

const aadhaarRegistrySchema = new mongoose.Schema(
  {
    aadhaarNumber: {
      type: String,
      required: [true, 'aadhaarNumber is required'],
      unique: true,
      index: true,
      trim: true,
      validate: {
        validator: function (v) {
          return AADHAAR_REGEX.test(v);
        },
        message: (props) => `${props.value} is not a valid synthetic 12-digit Aadhaar format`,
      },
    },
    identityId: {
      type: String,
      required: [true, 'identityId is required'],
      index: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, 'fullName is required'],
      trim: true,
    },
    dateOfBirth: {
      type: String,
      required: [true, 'dateOfBirth is required'],
      trim: true,
      validate: {
        validator: function (v) {
          return /^\d{4}-\d{2}-\d{2}$/.test(v);
        },
        message: (props) => `${props.value} is not a valid YYYY-MM-DD date format`,
      },
    },
    address: {
      type: addressSchema,
      required: [true, 'address is required'],
    },
    isSynthetic: {
      type: Boolean,
      default: true,
      immutable: true,
    },
  },
  {
    timestamps: true,
    collection: 'aadhaar_registry',
  }
);

const AadhaarRegistry = mongoose.model('AadhaarRegistry', aadhaarRegistrySchema);

module.exports = AadhaarRegistry;
