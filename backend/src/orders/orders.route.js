const express = require("express");
const Order = require("./orders.model");
const { createCheckoutSessionController, confirmPaymentController, getUserOrdersController, fetchSpecificOrderController, fetchAllOrders, fetchAllOrdersController, updateOrderStatusController, deleteOrderController } = require("./orders.controllers");
const router = express.Router();
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Create Checkout Session
router.post("/create-checkout-session", createCheckoutSessionController);

// Confirm Payment
router.post("/confirm-payment", confirmPaymentController);

router.get("/:email", getUserOrdersController);

router.get("/order/:id", fetchSpecificOrderController);

// get all orders 
router.get('/', fetchAllOrdersController);

// update order status
router.patch('/update-order-status/:id', updateOrderStatusController);

// delete order
router.delete('/delete-order/:id', deleteOrderController);


module.exports = router;
