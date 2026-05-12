const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: ['IT Asset', 'Office Equipment', 'Software License']
    },
    serialNumber: {
      type: String,
      unique: true,
      sparse: true,
      trim: true
    },
    purchaseDate: {
      type: Date
    },
    status: {
      type: String,
      enum: ['Available', 'Assigned', 'Maintenance'],
      default: 'Available'
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    location: {
      type: String,
      trim: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Asset', assetSchema);