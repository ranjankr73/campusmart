import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ShoppingBag, User, Search, Menu, X, LogOut, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

    const { user } = useSelector((state) => state.auth || {});
    const { cartItems } = useSelector((state) => state.cart || { cartItems: [] });
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const logoutHandler = () => {
        // dispatch(logout()); // Assuming logout action exists
        navigate("/login");
        setIsProfileDropdownOpen(false);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? "bg-white/80 backdrop-blur-md shadow-md py-3"
                    : "bg-transparent py-5"
                }`}
        >
            <div className="container-custom flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                        C
                    </div>
                    <span className={`font-heading font-bold text-2xl ${isScrolled ? "text-gray-900" : "text-gray-900" // Always dark for visibility on light bg, change if hero is dark
                        }`}>
                        Campus<span className="text-primary-600">Mart</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link to="/" className="font-medium text-gray-600 hover:text-primary-600 transition-colors">
                        Home
                    </Link>
                    <Link to="/products" className="font-medium text-gray-600 hover:text-primary-600 transition-colors">
                        Shop
                    </Link>
                    <Link to="/about" className="font-medium text-gray-600 hover:text-primary-600 transition-colors">
                        About
                    </Link>
                    <Link to="/contact" className="font-medium text-gray-600 hover:text-primary-600 transition-colors">
                        Contact
                    </Link>
                </nav>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <button className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-all">
                        <Search className="w-5 h-5" />
                    </button>

                    <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-all group">
                        <ShoppingBag className="w-5 h-5" />
                        {cartItems.length > 0 && (
                            <span className="absolute top-0 right-0 w-4 h-4 bg-secondary-500 text-white text-xs font-bold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                {cartItems.length}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="relative">
                            <button
                                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                                className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-full border border-gray-200 hover:border-primary-200 transition-all bg-white"
                            >
                                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-sm">
                                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                                </div>
                                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {isProfileDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                                    >
                                        <Link to="/profile" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                                            <User className="w-4 h-4" /> Profile
                                        </Link>
                                        {user.isAdmin && (
                                            <Link to="/admin" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                                                <div className="w-4 h-4 font-bold text-xs flex items-center justify-center border border-current rounded">A</div> Dashboard
                                            </Link>
                                        )}
                                        <button
                                            onClick={logoutHandler}
                                            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                        >
                                            <LogOut className="w-4 h-4" /> Logout
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Link to="/login" className="btn-primary flex items-center gap-2">
                            Login
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-600"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 top-[72px] bg-white z-40 md:hidden flex flex-col p-6 gap-4 border-t border-gray-100"
                    >
                        <Link
                            to="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
                        >
                            Home
                        </Link>
                        <Link
                            to="/products"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
                        >
                            Shop
                        </Link>
                        <Link
                            to="/cart"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100 flex justify-between items-center"
                        >
                            Cart
                            <span className="bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full text-sm font-bold">{cartItems.length}</span>
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    to="/profile"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
                                >
                                    My Profile
                                </Link>
                                <button
                                    onClick={logoutHandler}
                                    className="text-lg font-medium text-red-600 py-2 text-left"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="btn-primary text-center mt-4"
                            >
                                Login / Register
                            </Link>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
