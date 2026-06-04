const Review = require("../models/Review");
const Product = require("../models/Product");

// Add review
exports.addReview = async (req, res) => {
    try {
        const { productId, rating, title, comment } = req.body;

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Check if user already reviewed this product
        let existingReview = await Review.findOne({
            product: productId,
            user: req.user.id,
        });

        if (existingReview) {
            existingReview.rating = rating;
            existingReview.title = title;
            existingReview.comment = comment;
            await existingReview.save();

            // Update product rating
            const reviews = await Review.find({ product: productId });
            const avgRating =
                reviews.reduce((acc, rev) => acc + rev.rating, 0) /
                reviews.length;
            product.rating = avgRating;
            await product.save();

            return res.status(200).json({
                success: true,
                message: "Review updated successfully",
                review: existingReview,
            });
        }

        const review = new Review({
            product: productId,
            user: req.user.id,
            rating,
            title,
            comment,
        });

        await review.save();

        // Update product with review reference
        product.reviews.push(review._id);

        // Update product rating
        const reviews = await Review.find({ product: productId });
        const avgRating =
            reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length;
        product.rating = avgRating;
        await product.save();

        res.status(201).json({
            success: true,
            message: "Review added successfully",
            review,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get reviews for a product
exports.getProductReviews = async (req, res) => {
    try {
        const { productId } = req.params;

        const reviews = await Review.find({ product: productId }).populate(
            "user",
            "name",
        );

        res.status(200).json({
            success: true,
            count: reviews.length,
            reviews,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user's reviews
exports.getUserReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ user: req.user.id }).populate(
            "product",
            "name",
        );

        res.status(200).json({
            success: true,
            count: reviews.length,
            reviews,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete review
exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        if (
            review.user.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res
                .status(403)
                .json({ message: "Not authorized to delete this review" });
        }

        await Review.findByIdAndRemove(req.params.id);

        // Update product rating
        const reviews = await Review.find({ product: review.product });
        const product = await Product.findById(review.product);
        if (reviews.length > 0) {
            const avgRating =
                reviews.reduce((acc, rev) => acc + rev.rating, 0) /
                reviews.length;
            product.rating = avgRating;
        } else {
            product.rating = 0;
        }
        await product.save();

        res.status(200).json({
            success: true,
            message: "Review deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
