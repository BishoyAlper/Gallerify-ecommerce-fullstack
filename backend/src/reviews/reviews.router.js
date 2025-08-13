const express = require("express");
const Reviews = require("./reviews.model");
const Products = require("../products/products.model");
const { postNewReviewController, fetchTotalReviewsController, getReviewByUserController } = require("./reviews.controller");
const router = express.Router();

// post a new review or update a existing review
router.post('/post-review', postNewReviewController);
// total review count
router.get("/total-reviews", fetchTotalReviewsController);

// get reviews by user
router.get("/:userId", getReviewByUserController);

module.exports = router;
