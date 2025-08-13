const express = require("express");
const Products = require("./products.model");
const Reviews = require("../reviews/reviews.model");
const verifyAdmin = require("../middleware/verifyAdmin");
const verifyToken = require("../middleware/verifyToken");
const { createProductController, fetchAllProducts, fetchSingleProduct, updateProduct, deleteProduct, relatedProducts } = require("./products.controller");
const router = express.Router();

// post a product
router.post("/create-product", createProductController);

// Get all posts (public route)
router.get("/", fetchAllProducts);

// Get single post (public route)
router.get("/:id", fetchSingleProduct);

// update a post (protected route)
router.patch("/update-product/:id", verifyToken, verifyAdmin, updateProduct);

// delete a post with the related comment
router.delete("/:id", deleteProduct);

// related products
router.get("/related/:id", relatedProducts);

module.exports = router;
