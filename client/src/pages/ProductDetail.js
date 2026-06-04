import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Star, ShoppingCart, Heart, Truck, RefreshCw, Shield, Minus, Plus } from "lucide-react";
import { toast } from "react-toastify";
// import { listProductDetails, createProductReview } from "../redux/productSlice";
// import { addToCart } from "../redux/cartSlice";

const ProductDetail = () => {
    const { id } = useParams();
    const [qty, setQty] = useState(1);

    // Mock product for visual demo since backend might not be serving this ID
    const product = {
        _id: id,
        name: "Wireless Noise Cancelling Headphones",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
        description: "Experience premium sound quality with our latest noise cancelling headphones. Designed for comfort and long listening sessions, these headphones feature active noise cancellation, 30-hour battery life, and crystal clear audio profile perfect for students and audiophiles alike.",
        brand: "Sony",
        category: "Electronics",
        price: 299.99,
        countInStock: 10,
        rating: 4.5,
        numReviews: 12,
        reviews: [],
    };

    const dispatch = useDispatch();

    const addToCartHandler = () => {
        // dispatch(addToCart(product._id, qty));
        toast.success("Added to cart");
    };

    return (
        <div className="bg-gray-50 min-h-screen pt-28 pb-12">
            <div className="container-custom">
                {/* Breadcrumb */}
                <nav className="text-sm text-gray-500 mb-8">
                    <Link to="/" className="hover:text-primary-600">Home</Link> /
                    <Link to="/products" className="hover:text-primary-600 mx-1">Products</Link> /
                    <span className="text-gray-900 mx-1 font-medium">{product.name}</span>
                </nav>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Product Image */}
                        <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 flex items-center justify-center bg-white">
                            <div className="relative w-full max-w-md aspect-square bg-gray-50 rounded-2xl overflow-hidden group">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-8 lg:p-12 flex flex-col">
                            <div className="mb-6">
                                <h1 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-2">{product.name}</h1>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="flex items-center text-yellow-400">
                                        <span className="text-gray-900 font-bold mr-2">{product.rating}</span>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "" : "text-gray-300"} />
                                        ))}
                                    </div>
                                    <span className="text-gray-400">|</span>
                                    <span className="text-gray-500">{product.numReviews} Reviews</span>
                                    <span className="text-gray-400">|</span>
                                    <span className="text-green-600 font-medium">In Stock</span>
                                </div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-bold text-primary-600">${product.price}</span>
                                    <span className="text-lg text-gray-400 line-through">${(product.price * 1.2).toFixed(2)}</span>
                                </div>
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-8">
                                {product.description}
                            </p>

                            <div className="border-t border-b border-gray-100 py-6 mb-8 space-y-4">
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Truck className="text-primary-600" size={20} />
                                    <span>Free shipping on all orders over $50</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <RefreshCw className="text-primary-600" size={20} />
                                    <span>30 days return policy</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Shield className="text-primary-600" size={20} />
                                    <span>1 year warranty included</span>
                                </div>
                            </div>

                            <div className="mt-auto">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                                        <button
                                            onClick={() => setQty(Math.max(1, qty - 1))}
                                            className="p-3 text-gray-600 hover:text-primary-600 transition-colors"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="font-bold text-gray-900 w-8 text-center">{qty}</span>
                                        <button
                                            onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                                            className="p-3 text-gray-600 hover:text-primary-600 transition-colors"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <button
                                        className="p-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-red-500 transition-colors"
                                        title="Add to Wishlist"
                                    >
                                        <Heart size={20} />
                                    </button>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={addToCartHandler}
                                        className="flex-1 btn-primary py-4 text-lg flex items-center justify-center gap-2"
                                        disabled={product.countInStock === 0}
                                    >
                                        <ShoppingCart size={20} />
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
