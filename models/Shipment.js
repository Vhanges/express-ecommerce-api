const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
  order: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Order', 
    required: true 
  },
  trackingNumber: { 
    type: String,
    unique: true
  },
  shippingMethod: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shipment',    
    required: true 
  },
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'failed'],
    default: 'pending'
  },
  shippingAddress: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Address',
    required: true
  },
  courier: {
    name: String,
    contactNumber: String
  },
  shippingFee: {
    type: Number,
    required: true
  },
  notes: String
}, { 
  timestamps: true 
});

module.exports = mongoose.model('Shipment', shipmentSchema);