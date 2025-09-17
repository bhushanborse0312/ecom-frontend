import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import LoginModal from '@/components/LoginModal';
import { useCart } from '@/contexts/CartContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const { getTotalItems } = useCart();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const openLoginModal = () => {
        setIsLoginModalOpen(true);
    };

    const closeLoginModal = () => {
        setIsLoginModalOpen(false);
    };

    const categories = [
        { name: 'T-Shirts', path: '/category/t-shirts' },
        { name: 'Hoodies', path: '/category/hoodies' },
        { name: 'Dresses', path: '/category/dresses' },
        { name: 'Joggers', path: '/category/joggers' },
        { name: 'Accessories', path: '/category/accessories' },
        { name: 'All Products', path: '/products' },
    ];

    // Mock login state - in a real app this would come from auth context
    const isLoggedIn = true;

    return (
        <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
            {/* Top bar with search, logo, cart */}
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex-shrink-0">
                    <h1 className="text-2xl font-display font-bold">
                        <span className="text-primary">Style</span>Fusion
                    </h1>
                </Link>

                {/* Desktop Menu - hidden on mobile */}
                <nav className="hidden md:flex space-x-8">
                    {categories.map((category) => (
                        <Link
                            key={category.name}
                            to={category.path}
                            className="text-gray-700 hover:text-primary font-medium text-sm transition-colors"
                        >
                            {category.name}
                        </Link>
                    ))}
                </nav>

                {/* Icons */}
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => setSearchOpen(!searchOpen)}
                        className="text-gray-700 hover:text-primary transition-colors"
                    >
                        <Search size={20} />
                    </button>
                    {isLoggedIn ? (
                        <Link
                            to="/my-account"
                            className="text-gray-700 hover:text-primary transition-colors"
                        >
                            <User size={20} />
                        </Link>
                    ) : (
                        <button
                            onClick={openLoginModal}
                            className="text-gray-700 hover:text-primary transition-colors"
                        >
                            <User size={20} />
                        </button>
                    )}
                    <Link
                        to="/cart"
                        className="text-gray-700 hover:text-primary transition-colors relative"
                    >
                        <ShoppingCart size={20} />
                        <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {getTotalItems()}
                        </span>
                    </Link>
                    <button
                        className="md:hidden text-gray-700 hover:text-primary transition-colors"
                        onClick={toggleMenu}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Search bar - conditionally rendered */}
            {searchOpen && (
                <div className="border-t border-gray-200 py-3 px-4 animate-fade-in">
                    <div className="container mx-auto">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search for products..."
                                className="w-full border border-gray-300 rounded-md py-2 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary">
                                <Search size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile menu - Only visible on mobile when menu is open */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 animate-fade-in">
                    <nav className="container mx-auto px-4 py-3 flex flex-col space-y-3">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                to={category.path}
                                className="text-gray-700 hover:text-primary py-2 border-b border-gray-100 last:border-0"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {category.name}
                            </Link>
                        ))}
                        <div className="pt-2 border-t border-gray-100 space-y-3">
                            <Link
                                to="/about-us"
                                className="text-gray-700 hover:text-primary py-2 block"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                About Us
                            </Link>
                            <Link
                                to="/contact-us"
                                className="text-gray-700 hover:text-primary py-2 block"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contact Us
                            </Link>
                            <Link
                                to="/my-account"
                                className="text-gray-700 hover:text-primary py-2 block"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                My Account
                            </Link>
                            <Link
                                to="/terms-of-service"
                                className="text-gray-700 hover:text-primary py-2 block"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Terms of Service
                            </Link>
                            <Link
                                to="/privacy-policy"
                                className="text-gray-700 hover:text-primary py-2 block"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Privacy Policy
                            </Link>
                        </div>
                    </nav>
                </div>
            )}

            {/* Login Modal */}
            <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
        </header>
    );
};

export default Navbar;
