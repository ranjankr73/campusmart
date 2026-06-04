const express = require("express");
const router = express.Router();
const { auth, isAdmin } = require("../middleware/auth");
const {
    addReview,
    getProductReviews,
    getUserReviews,
    deleteReview,
} = require("../controllers/reviewController");

// Public routes
router.get("/product/:productId", getProductReviews);

// Protected routes
router.post("/", auth, addReview);
router.get("/user/my-reviews", auth, getUserReviews);
router.delete("/:id", auth, deleteReview);

module.exports = router;
