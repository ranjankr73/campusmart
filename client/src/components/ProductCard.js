import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { toast } from "react-toastify";
// import { addToCart } from "../redux/cartSlice";

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault();
        // dispatch(addToCart(product));
        toast.success("Added to cart!");
    };

    return (
        <Link
            to={`/product/${product._id}`}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-100 transition-all duration-300 flex flex-col h-full"
        >
            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                        onClick={handleAddToCart}
                        className="p-3 bg-white text-gray-900 rounded-full hover:bg-primary-500 hover:text-white transform hover:scale-110 transition-all duration-200 shadow-lg"
                        title="Add to Cart"
                    >
                        <ShoppingCart size={20} />
                    </button>
                    <div className="p-3 bg-white text-gray-900 rounded-full hover:bg-primary-500 hover:text-white transform hover:scale-110 transition-all duration-200 shadow-lg">
                        <Eye size={20} />
                    </div>
                </div>

                {/* Badges */}
                {product.discount > 0 && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                        -{product.discount}%
                    </div>
                )}
                {product.isNew && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                        NEW
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
                <div className="mb-2">
                    <p className="text-xs text-primary-600 font-semibold uppercase tracking-wider mb-1">
                        {product.category}
                    </p>
                    <h3 className="font-heading font-bold text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
                        {product.name}
                    </h3>
                </div>

                <div className="flex items-center gap-1 mb-3">
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={14}
                                fill={i < product.rating ? "currentColor" : "none"}
                                className={i < product.rating ? "" : "text-gray-300"}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-gray-500">({product.numReviews})</span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-lg text-gray-900">
                            ${product.price}
                        </span>
                        {product.oldPrice && (
                            <span className="text-sm text-gray-400 line-through">
                                ${product.oldPrice}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
