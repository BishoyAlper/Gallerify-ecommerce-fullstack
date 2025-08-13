const express = require("express");
const User = require("../users/user.model");
const Order = require("../orders/orders.model");
const Reviews = require("../reviews/reviews.model");
const Products = require("../products/products.model");
const { userStatsController, adminStatsController } = require("./stats.controller");
const router = express.Router();

router.get("/user-stats/:email", userStatsController);

router.get('/admin-stats', adminStatsController);

module.exports = router;
