const express = require('express');
const cookieParser = require('cookie-parser');
const corsMiddleware = require('./middleware/cors');
const uploadImage = require('./utils/uploadImage');

const authRoutes = require('./users/user.route');
const productRoutes = require('./products/products.route');
const orderRoutes = require('./orders/orders.route');
const reviewRoutes = require('./reviews/reviews.router');
const statsRoutes = require('./stats/stats.route');

const app = express();

// Middleware
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ limit: "25mb", extended: true }));
app.use(cookieParser());
app.use(corsMiddleware);

// Routes
app.get('/', (req, res) => res.send('gallerify Ecommerce Server is Running..!'));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/stats', statsRoutes);

// Upload image route
app.post("/uploadImage", async (req, res) => {
  try {
    const url = await uploadImage(req.body.image);
    res.send(url);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

module.exports = app;
