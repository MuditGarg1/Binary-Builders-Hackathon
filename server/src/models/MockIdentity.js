const mongoose = require('mongoose');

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

const mockIdentitySchema = new mongoose.Schema(
  {
    identityId: {
      type: String,
      required: [true, 'identityId is required'],
      unique: true,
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
    collection: 'mock_identities',
  }
);

const MockIdentity = mongoose.model('MockIdentity', mockIdentitySchema);

module.exports = MockIdentity;
