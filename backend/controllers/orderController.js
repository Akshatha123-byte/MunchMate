const Order = require('../models/Order');

exports.placeOrder = async (req, res) => {
  try {
    const { items, deliveryAddress, subtotal, deliveryFee, tax, totalAmount, paymentMethod } = req.body;
    const order = await Order.create({
      user: req.user._id,
      items, deliveryAddress, subtotal, deliveryFee, tax, totalAmount, paymentMethod,
      statusHistory: [{ status: 'placed', message: 'Order placed successfully' }]
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order || order.user.toString() !== req.user._id.toString())
      return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, message } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.orderStatus = status;
    order.statusHistory.push({ status, message: message || status });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Simulate order progression (call after placing order for demo)
exports.simulateOrderProgress = async (orderId) => {
  const statuses = [
    { status: 'confirmed', message: 'Restaurant confirmed your order', delay: 10000 },
    { status: 'preparing', message: 'Chef is preparing your food', delay: 20000 },
    { status: 'out_for_delivery', message: 'Out for delivery!', delay: 40000 },
    { status: 'delivered', message: 'Order delivered. Enjoy!', delay: 70000 }
  ];
  for (const s of statuses) {
    setTimeout(async () => {
      try {
        const order = await Order.findById(orderId);
        if (order && order.orderStatus !== 'cancelled') {
          order.orderStatus = s.status;
          order.statusHistory.push({ status: s.status, message: s.message });
          await order.save();
        }
      } catch {}
    }, s.delay);
  }
};
