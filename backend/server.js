const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json())

const products = [
    { id: 1, name: "Wireless Headphones", price: 99.99, category: "electronics", inStock: true },
    { id: 2, name: "Smart Watch", price: 199.99, category: "electronics", inStock: true },
    { id: 3, name: "Laptop Backpack", price: 49.99, category: "accessories", inStock: true },
    { id: 4, name: "Bluetooth Speaker", price: 79.99, category: "electronics", inStock: false },
    { id: 5, name: "Phone Case", price: 19.99, category: "accessories", inStock: true }
];

app.get('/api/health', (req, res) => {
    res.json({ status: 'Backend is running!', timestamp: new Date().toISOString() });
});

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id))
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
       
    }
     res.json(product);
});
app.listen(PORT, () => {
    console.log(`🛍️ ShopSmart Backend running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints:`);
    console.log(`   GET /api/health`);
    console.log(`   GET /api/products`);
    console.log(`   GET /api/products/:id`);
});