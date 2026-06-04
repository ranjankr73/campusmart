const express = require("express");
const router = express.Router();
const { auth, isAdmin } = require("../middleware/auth");
const {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrderStatus,
    getAllOrders,
    processPayment,
} = require("../controllers/orderController");

// Protected routes
router.post("/", auth, createOrder);
router.get("/my-orders", auth, getUserOrders);
router.get("/:id", auth, getOrderById);
router.post("/payment", auth, processPayment);

// Admin routes
router.put("/:id", auth, isAdmin, updateOrderStatus);
router.get("/", auth, isAdmin, getAllOrders);

module.exports = router;
