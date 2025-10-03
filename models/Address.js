const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  postalCode: { type: String, required: true },
  country: { type: String, required: true },
  contactNumber: { 
    type: String, 
    validate: {
      validator: function(v) {
        return /^\+[1-9]\d{1,14}$/.test(v); // E.164 regex
      },
      message: props => `${props.value} is not a valid E.164 phone number!`
    }
  },
  expireAt: {
    type: Date,
    expires: 0 
  }
}, { timestamps: true });

module.exports = mongoose.model('Address', addressSchema);
