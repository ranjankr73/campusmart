import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Heart } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 group mb-4">
                            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                                C
                            </div>
                            <span className="font-heading font-bold text-2xl text-white">
                                Campus<span className="text-primary-500">Mart</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your one-stop destination for all campus essentials. Quality products, student-friendly prices, and fast delivery right to your dorm.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <SocialLink icon={<Facebook size={18} />} href="#" />
                            <SocialLink icon={<Twitter size={18} />} href="#" />
                            <SocialLink icon={<Instagram size={18} />} href="#" />
                            <SocialLink icon={<Linkedin size={18} />} href="#" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/" label="Home" />
                            <FooterLink to="/products" label="Shop All" />
                            <FooterLink to="/about" label="About Us" />
                            <FooterLink to="/contact" label="Contact" />
                            <FooterLink to="/faq" label="FAQs" />
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Support</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/login" label="My Account" />
                            <FooterLink to="/orders" label="Track Order" />
                            <FooterLink to="/cart" label="Shopping Cart" />
                            <FooterLink to="/terms" label="Terms & Conditions" />
                            <FooterLink to="/privacy" label="Privacy Policy" />
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm">
                                <MapPin className="text-primary-500 mt-1 shrink-0" size={18} />
                                <span>123 University Avenue,<br />Tech Campus, CA 90210</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Phone className="text-primary-500 shrink-0" size={18} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Mail className="text-primary-500 shrink-0" size={18} />
                                <span>support@campusmart.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {currentYear} CampusMart. All rights reserved.</p>
                    <div className="flex items-center gap-1">
                        <span>Made with</span>
                        <Heart size={14} className="text-red-500 fill-red-500" />
                        <span>for students</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialLink = ({ icon, href }) => (
    <a
        href={href}
        className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all duration-300"
    >
        {icon}
    </a>
);

const FooterLink = ({ to, label }) => (
    <li>
        <Link
            to={to}
            className="text-gray-400 hover:text-primary-400 hover:translate-x-1 transition-all duration-200 inline-block"
        >
            {label}
        </Link>
    </li>
);

export default Footer;
