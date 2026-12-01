const router = require('express').Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (search) filter.$or = [{ name: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }];
    const sortBy = sort === 'price-low' ? { price: 1 } : sort === 'price-high' ? { price: -1 } : { createdAt: -1 };
    res.json(await Product.find(filter).sort(sortBy));
  } catch (e) { res.status(500).json({ message: 'Could not load products.' }); }
});

router.get('/seed', async (req, res) => {
  try {
    if (await Product.countDocuments()) return res.json({ message: 'Products already exist.' });
    const products = [
      ['Minimal Ceramic Vase','A sculptural accent for calm, modern spaces.',899,'Home','https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85'],
      ['Everyday Sneakers','Lightweight comfort with a clean silhouette.',2499,'Fashion','https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85'],
      ['Studio Headphones','Immersive sound for work, travel and play.',3999,'Electronics','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85'],
      ['Classic Wristwatch','A timeless everyday essential.',3199,'Accessories','https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85'],
      ['Leather Crossbody','A compact carry-all for every day.',1899,'Fashion','https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85'],
      ['Desk Table Lamp','Warm, focused lighting with a minimal form.',1599,'Home','https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85'],
      ['Smart Watch','Track your day and stay connected.',5299,'Electronics','https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85'],
      ['Everyday Sunglasses','An easy finishing touch with UV protection.',1299,'Accessories','https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85']
    ].map(([name,description,price,category,image])=>({name,description,price,category,image}));
    await Product.insertMany(products);
    res.status(201).json({ message: 'Demo products added.', count: products.length });
  } catch (e) { res.status(500).json({ message: 'Unable to seed demo products.' }); }
});
module.exports = router;
