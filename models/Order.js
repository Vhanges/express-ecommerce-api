const mongoose = require('mongoose');

const orderSchema= new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    products: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref:"Products", required: true },
            quantity: { type: Number, required: true, default: 1 }
        }
    ],
    totalPrice: { Type: number, required: true },
    status: { Type: String, enum: ["pending", "completed"], default: "pending" }
}, { timestamps: true });

module.exports  = mongoose.model("Order", orderSchema);