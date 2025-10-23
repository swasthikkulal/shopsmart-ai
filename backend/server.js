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

app.post('/api/auth/register', (req, res) => {
    
        const {name, email, password}= req.body;

        if (!name, !email, !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const user = {
    id: Date.now(),
    email,
    name,
    createdAt: new Date().toISOString()
  };
  console.log('New user registered:', user);
  res.status(201).json({ 
    message: 'User registered successfully',
    user: { id: user.id, email: user.email, name: user.name }
  });
    
})

app.post('/api/auth/login', (req, res) => {
    const {email, password}= req.body;
    if (!email, !password) {
         return res.status(400).json({ error: 'All fields are required' });
    }
if (email === 'demo@shopsmart.com' && password === 'password') {
    const user = {
      id: 1,
      email: 'demo@shopsmart.com',
      name: 'Demo User'
    };
      const token = 'mock-jwt-token-' + Date.now();
       res.json({
      message: 'Login successful',
      token,
      user
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});


app.get('/api/user/profile', (req, res) => {
  const token = req.headers.authorization;
  
  if (!token || !token.includes('mock-jwt-token')) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  res.json({
    user: {
      id: 1,
      email: 'demo@shopsmart.com',
      name: 'Demo User',
      orders: [
        { id: 1, product: 'Wireless Headphones', total: 99.99, status: 'Delivered' },
        { id: 2, product: 'Phone Case', total: 19.99, status: 'Processing' }
      ]
    }
  });
});

app.listen(PORT, () => {
    console.log(`🛍️ ShopSmart Backend running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints:`);
    console.log(`   GET /api/health`);
    console.log(`   GET /api/products`);
    console.log(`   GET /api/products/:id`);
});