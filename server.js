const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/forno_rosso';
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Models
const PizzaSchema = new mongoose.Schema({
  name: String,
  desc: String,
  price: Number,
  img: String,
  cat: String,
  badge: String
});
const Pizza = mongoose.model('Pizza', PizzaSchema);

const OrderSchema = new mongoose.Schema({
  customer: {
    name: String,
    phone: String,
    address: String
  },
  items: Array,
  total: Number,
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', OrderSchema);

// Routes
app.get('/api/menu', async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.json(pizzas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { customer, items, total } = req.body;
    const newOrder = new Order({ customer, items, total });
    await newOrder.save();

    // Generate WhatsApp Link
    const orderDetails = items.map(i => `${i.name} (x1)`).join(', ');
    const message = `New Order from ${customer.name}!%0AItems: ${orderDetails}%0ATotal: ₹${total}%0AAddress: ${customer.address}`;
    const waLink = `https://wa.me/15551234567?text=${message}`;

    res.status(201).json({ message: 'Order placed successfully', orderId: newOrder._id, waLink });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fallback to pizza.html for SPA routing if needed, but here we just serve it
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'pizza.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
