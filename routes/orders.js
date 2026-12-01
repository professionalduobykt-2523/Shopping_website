const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || !items.length || !shippingAddress?.trim()) return res.status(400).json({ message: 'Add items and enter a shipping address.' });
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Math.max(1, Number(item.quantity) || 1);
      if (!product || product.stock < quantity) return res.status(400).json({ message: `Insufficient stock for ${product?.name || 'a product'}.` });
      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity });
    }
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: req.user.id, items: orderItems, total, shippingAddress });
    res.status(201).json({ message: 'Order placed successfully!', order });
  } catch (e) { res.status(500).json({ message: 'Could not place your order.' }); }
});
router.get('/mine', auth, async (req, res) => {
  try { res.json(await Order.find({ user: req.user.id }).sort({ createdAt: -1 })); }
  catch { res.status(500).json({ message: 'Could not load orders.' }); }
});
module.exports = router;
