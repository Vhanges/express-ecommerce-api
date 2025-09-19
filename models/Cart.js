const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product', 
        required: true
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1
      }
    }
  ],
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['inactive', 'active', 'ordered', 'abandoned'],
    default: 'active'
  }
}, { timestamps: true });

cartSchema.pre('save', async function(next) {

    await this.populate('items.product', 'price');

    this.totalPrice = this.items.reduce((sum, item) =>{
        return sum + (item.product.price * item.quantity);
    }, 0);
    next();
});

module.exports = mongoose.model('Cart', cartSchema);


