const Order = require("../models/Order");
const Cart = require("../models/Cart");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Create order
exports.createOrder = async (req, res) => {
    try {
        const { shippingAddress, paymentMethod } = req.body;

        const cart = await Cart.findOne({ user: req.user.id }).populate(
            "items.product",
        );

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        const order = new Order({
            user: req.user.id,
            items: cart.items,
            totalAmount: cart.totalPrice,
            shippingAddress,
            paymentMethod,
        });

        await order.save();

        // Clear cart
        cart.items = [];
        cart.totalPrice = 0;
        await cart.save();

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            order,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user's orders
exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id })
            .populate("items.product")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("user")
            .populate("items.product");

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (
            order.user._id.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res
                .status(403)
                .json({ message: "Not authorized to view this order" });
        }

        res.status(200).json({
            success: true,
            order,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update order status (admin only)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status, trackingNumber } = req.body;

        let order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (status) order.status = status;
        if (trackingNumber) order.trackingNumber = trackingNumber;

        await order.save();

        res.status(200).json({
            success: true,
            message: "Order updated successfully",
            order,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all orders (admin only)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Process payment with Stripe
exports.processPayment = async (req, res) => {
    try {
        const { token, amount, orderId } = req.body;

        const charge = await stripe.charges.create({
            amount: Math.round(amount * 100),
            currency: "usd",
            source: token,
            description: `Order ${orderId}`,
        });

        const order = await Order.findById(orderId);
        order.paymentStatus = "completed";
        order.stripePaymentId = charge.id;
        order.status = "confirmed";
        await order.save();

        res.status(200).json({
            success: true,
            message: "Payment processed successfully",
            charge,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
