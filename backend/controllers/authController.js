const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });
    const isAdmin = email === 'admin@gmail.com' && password === 'admin1234';
    const user = await User.create({ name, email, password, phone, isAdmin });
    res.status(201).json({
      _id: user._id, name: user.name, email: user.email,
      phone: user.phone, isAdmin: user.isAdmin,
      token: generateToken(user._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid credentials' });
    // Auto-set admin if admin credentials
    if (email === 'admin@gmail.com' && password === 'admin1234' && !user.isAdmin) {
      user.isAdmin = true;
      await user.save();
    }
    res.json({
      _id: user._id, name: user.name, email: user.email,
      phone: user.phone, avatar: user.avatar, isAdmin: user.isAdmin,
      addresses: user.addresses,
      token: generateToken(user._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
};
