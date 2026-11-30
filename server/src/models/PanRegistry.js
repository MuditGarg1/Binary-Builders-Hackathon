const mongoose = require('mongoose');

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

const panRegistrySchema = new mongoose.Schema(
  {
    panNumber: {
      type: String,
      required: [true, 'panNumber is required'],
      unique: true,
      index: true,
      trim: true,
      uppercase: true,
      validate: {
        validator: function (v) {
          return PAN_REGEX.test(v);
        },
        message: (props) => `${props.value} is not a valid PAN format (expected ABCDE1234F)`,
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
    isSynthetic: {
      type: Boolean,
      default: true,
      immutable: true,
    },
  },
  {
    timestamps: true,
    collection: 'pan_registry',
  }
);

const PanRegistry = mongoose.model('PanRegistry', panRegistrySchema);

module.exports = PanRegistry;
