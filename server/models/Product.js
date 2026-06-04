const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please provide a product name"],
        trim: true,
    },
    description: {
        type: String,
        required: [true, "Please provide a description"],
    },
    price: {
        type: Number,
        required: [true, "Please provide a price"],
        min: 0,
    },
    discount: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    finalPrice: {
        type: Number,
    },
    category: {
        type: String,
        required: [true, "Please provide a category"],
        enum: [
            "Electronics",
            "Books",
            "Clothing",
            "Home",
            "Sports",
            "Accessories",
        ],
    },
    stock: {
        type: Number,
        required: [true, "Please provide stock quantity"],
        default: 0,
    },
    image: {
        type: String,
        default: "",
    },
    images: [String],
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

// Calculate final price with discount
productSchema.pre("save", function (next) {
    this.finalPrice = this.price - (this.price * this.discount) / 100;
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model("Product", productSchema);
