import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Truck, ShieldCheck, Clock, CreditCard } from "lucide-react";
import ProductCard from "../components/ProductCard";

// Mock data until backend is fully connected
const mockProducts = [
    { _id: '1', name: 'Wireless Noise Cancelling Headphones', category: 'Electronics', price: 299.99, rating: 4.5, numReviews: 12, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop', discount: 15, isNew: true },
    { _id: '2', name: 'Ergonomic Office Chair', category: 'Furniture', price: 199.99, rating: 5, numReviews: 8, image: 'https://images.unsplash.com/photo-1519947486511-4613099633e6?q=80&w=1000&auto=format&fit=crop' },
    { _id: '3', name: 'Smart Fitness Watch', category: 'Wearables', price: 149.99, rating: 4, numReviews: 25, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop', isNew: true },
    { _id: '4', name: 'Mechanical Keyboard RGB', category: 'Electronics', price: 89.99, rating: 4.8, numReviews: 45, image: 'https://images.unsplash.com/photo-1587829741301-38e453c236da?q=80&w=1000&auto=format&fit=crop' },
];

const Home = () => {
    const { products } = useSelector((state) => state.products || { products: [] });
    // const dispatch = useDispatch();

    // useEffect(() => {
    //   dispatch(listProducts());
    // }, [dispatch]);

    // Use mock products if state is empty for visual demo
    const displayProducts = products.length > 0 ? products : mockProducts;

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 text-white py-20 lg:py-32 overflow-hidden">
                {/* Background blobs */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

                <div className="container-custom relative z-10">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-secondary-300 font-semibold text-sm mb-6"
                        >
                            🚀 Back to School Sale is Live!
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-5xl lg:text-7xl font-heading font-extrabold leading-tight mb-6"
                        >
                            Upgrade Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 to-primary-200">
                                Campus Life
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg"
                        >
                            Discover the latest tech, essentials, and gear designed for the modern student lifestyle. Fast shipping, student discounts, and premium quality.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex gap-4"
                        >
                            <Link to="/products" className="btn-primary px-8 py-4 text-lg bg-secondary-600 hover:bg-secondary-700 shadow-secondary-500/30">
                                Shop Now
                            </Link>
                            <Link to="/about" className="px-8 py-4 rounded-lg border border-white/30 hover:bg-white/10 transition-all font-medium backdrop-blur-sm">
                                Learn More
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-12 bg-white -mt-8 relative z-20 shadow-sm mx-4 lg:mx-12 rounded-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8">
                    <FeatureItem
                        icon={<Truck className="w-8 h-8 text-primary-600" />}
                        title="Free Shipping"
                        desc="On all orders over $50"
                    />
                    <FeatureItem
                        icon={<ShieldCheck className="w-8 h-8 text-primary-600" />}
                        title="Secure Payment"
                        desc="100% secure payment"
                    />
                    <FeatureItem
                        icon={<Clock className="w-8 h-8 text-primary-600" />}
                        title="24/7 Support"
                        desc="Dedicated support"
                    />
                    <FeatureItem
                        icon={<CreditCard className="w-8 h-8 text-primary-600" />}
                        title="Student Discount"
                        desc="Special deals for students"
                    />
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20 bg-gray-50">
                <div className="container-custom">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Featured Products</h2>
                            <p className="text-gray-600">Handpicked essentials just for you</p>
                        </div>
                        <Link to="/products" className="hidden md:flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
                            View All <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {displayProducts.map((product, index) => (
                            <motion.div
                                key={product._id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link to="/products" className="btn-secondary inline-flex items-center gap-2">
                            View All Products <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-primary-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="container-custom relative z-10 text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Stay updated with CampusMart</h2>
                    <p className="text-primary-200 mb-8">Subscribe to our newsletter to get updates on new arrivals, special offers and student discounts.</p>
                    <form className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-grow px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-400"
                        />
                        <button type="submit" className="px-8 py-4 bg-secondary-600 hover:bg-secondary-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-secondary-600/30">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

const FeatureItem = ({ icon, title, desc }) => (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
        <div className="w-14 h-14 bg-primary-50 rounded-full flex items-center justify-center shrink-0">
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">{desc}</p>
        </div>
    </div>
);

export default Home;
