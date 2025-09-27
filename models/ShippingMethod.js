const shippingMethodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  estimatedDeliveryDays: { type: Number, required: true },
  baseCost: { type: Number, required: true },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('ShippingMethod', shippingMethodSchema);
