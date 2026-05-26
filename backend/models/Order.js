const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],
  deliveryAddress: {
    address: String,
    lat: Number,
    lng: Number
  },
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, default: 40 },
  tax: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['cod', 'upi_gpay', 'upi_phonepe', 'upi_paytm', 'upi_other'], default: 'cod' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  orderStatus: {
    type: String,
    enum: ['placed', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'placed'
  },
  statusHistory: [
    {
      status: String,
      time: { type: Date, default: Date.now },
      message: String
    }
  ],
  estimatedDelivery: { type: String, default: '30-45 min' },
  orderId: { type: String, unique: true }
}, { timestamps: true });

orderSchema.pre('save', function (next) {
  if (!this.orderId) {
    this.orderId = 'MM' + Date.now().toString().slice(-8).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
