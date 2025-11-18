import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary text-white">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-display font-bold mb-4">
                            <span className="text-primary">Style</span>Fusion
                        </h3>
                        <p className="text-gray-300 mb-4">
                            Premium quality custom printed products. Express your unique style with
                            our personalized fashion items and home decor.
                        </p>
                        <div className="flex space-x-3">
                            <a
                                href="#"
                                className="text-gray-300 hover:text-primary transition-colors"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-300 hover:text-primary transition-colors"
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-300 hover:text-primary transition-colors"
                            >
                                <Twitter size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-300 hover:text-primary transition-colors"
                            >
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/about"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/products"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/collections"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Collections
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/blog"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/contact"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Customer Service</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/faq"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    FAQs
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/shipping"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Shipping & Returns
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/privacy"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/terms"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/size-guide"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    Size Guide
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <MapPin size={18} className="mr-2 mt-1 text-primary" />
                                <span className="text-gray-300">
                                    123 Design Street, Fashion City, FC 10001
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={18} className="mr-2 text-primary" />
                                <span className="text-gray-300">(555) 123-4567</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={18} className="mr-2 text-primary" />
                                <a
                                    href="mailto:info@stylefusion.com"
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    info@stylefusion.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-400 mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} StyleFusion. All rights reserved.
                    </p>
                    <div className="flex space-x-4">
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/196/196578.png"
                            alt="Visa"
                            className="h-8 w-auto"
                        />
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/196/196561.png"
                            alt="Mastercard"
                            className="h-8 w-auto"
                        />
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/196/196565.png"
                            alt="PayPal"
                            className="h-8 w-auto"
                        />
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/196/196539.png"
                            alt="American Express"
                            className="h-8 w-auto"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
