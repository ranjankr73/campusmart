const Product = require("../models/Product");

// Get all products
exports.getAllProducts = async (req, res) => {
    try {
        const { category, minPrice, maxPrice, search } = req.query;
        let filter = { isActive: true };

        if (category) filter.category = category;
        if (search) filter.name = { $regex: search, $options: "i" };
        if (minPrice || maxPrice) {
            filter.finalPrice = {};
            if (minPrice) filter.finalPrice.$gte = minPrice;
            if (maxPrice) filter.finalPrice.$lte = maxPrice;
        }

        const products = await Product.find(filter)
            .populate("seller", "name")
            .populate("reviews");

        res.status(200).json({
            success: true,
            count: products.length,
            products,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get product by ID
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate("seller", "name email")
            .populate({
                path: "reviews",
                populate: { path: "user", select: "name" },
            });

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            success: true,
            product,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create product (admin/seller only)
exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, discount, category, stock, image } =
            req.body;

        const product = new Product({
            name,
            description,
            price,
            discount,
            category,
            stock,
            image,
            seller: req.user.id,
        });

        await product.save();

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update product (admin/seller only)
exports.updateProduct = async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (
            product.seller.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res
                .status(403)
                .json({ message: "Not authorized to update this product" });
        }

        product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete product (admin/seller only)
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (
            product.seller.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res
                .status(403)
                .json({ message: "Not authorized to delete this product" });
        }

        await Product.findByIdAndRemove(req.params.id);

        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get products by category
exports.getProductsByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const products = await Product.find({ category, isActive: true })
            .populate("seller", "name")
            .populate("reviews");

        res.status(200).json({
            success: true,
            count: products.length,
            products,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
