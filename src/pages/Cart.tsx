import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';

const Cart = () => {
    const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [couponCode, setCouponCode] = useState('');
    const [couponApplied, setCouponApplied] = useState(false);
    const [discount, setDiscount] = useState(0);

    const handleQuantityChange = (productId: string, newQuantity: number) => {
        if (newQuantity < 1) return;
        updateQuantity(productId, newQuantity);
    };

    const handleApplyCoupon = () => {
        if (couponCode.toLowerCase() === 'discount10') {
            setDiscount(getTotalPrice() * 0.1);
            setCouponApplied(true);
            toast.success('Coupon applied successfully! 10% discount');
        } else if (couponCode.toLowerCase() === 'welcome20') {
            setDiscount(getTotalPrice() * 0.2);
            setCouponApplied(true);
            toast.success('Coupon applied successfully! 20% discount');
        } else {
            toast.error('Invalid coupon code');
        }
    };

    const handleSaveForLater = (productId: string) => {
        // In a real app, this would move the item to a "Saved for Later" list
        toast.success('Item saved for later');
    };

    const handleClearCart = () => {
        clearCart();
        toast.info('Cart cleared');
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8">
                    <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
                    <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
                    <p className="text-gray-500 mb-8">
                        Looks like you haven't added any items to your cart yet.
                    </p>
                    <Button onClick={() => navigate('/products')} className="px-8">
                        Start Shopping
                    </Button>
                </div>
                <Footer />
            </div>
        );
    }

    const finalPrice = getTotalPrice() - discount;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="container mx-auto px-4 py-12 flex-grow">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold">Shopping Cart</h1>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleClearCart}
                        className="text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Empty Cart
                    </Button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-sm border p-6">
                            <div className="hidden md:grid grid-cols-12 gap-4 mb-4 text-sm font-medium text-gray-500">
                                <div className="col-span-6">Product</div>
                                <div className="col-span-2 text-center">Price</div>
                                <div className="col-span-2 text-center">Quantity</div>
                                <div className="col-span-2 text-center">Total</div>
                            </div>

                            <Separator className="mb-6 md:hidden" />

                            {items.map((item) => (
                                <div
                                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6 items-center">
                                        <div className="col-span-6 flex items-center gap-4">
                                            <div className="w-20 h-20 rounded-md overflow-hidden border flex-shrink-0">
                                                <img
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div>
                                                <Link
                                                    to={`/product/${item.product.id}`}
                                                    className="font-medium hover:text-primary transition"
                                                >
                                                    {item.product.name}
                                                </Link>
                                                {(item.selectedColor || item.selectedSize) && (
                                                    <div className="text-sm text-gray-500 mt-1">
                                                        {item.selectedColor && (
                                                            <span>Color: {item.selectedColor}</span>
                                                        )}
                                                        {item.selectedColor &&
                                                            item.selectedSize && <span> | </span>}
                                                        {item.selectedSize && (
                                                            <span>Size: {item.selectedSize}</span>
                                                        )}
                                                    </div>
                                                )}
                                                <div className="flex space-x-3 mt-2">
                                                    <button
                                                        onClick={() => removeItem(item.product.id)}
                                                        className="flex items-center text-gray-500 hover:text-red-600 text-sm"
                                                    >
                                                        <Trash2 className="h-4 w-4 mr-1" />
                                                        Remove
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleSaveForLater(item.product.id)
                                                        }
                                                        className="flex items-center text-gray-500 hover:text-blue-600 text-sm"
                                                    >
                                                        <Heart className="h-4 w-4 mr-1" />
                                                        Save for later
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-span-2 text-center">
                                            <div className="md:hidden text-sm text-gray-500 mb-1">
                                                Price:
                                            </div>
                                            ${item.product.price.toFixed(2)}
                                        </div>

                                        <div className="col-span-2 flex items-center justify-center">
                                            <div className="flex items-center border rounded-md">
                                                <button
                                                    onClick={() =>
                                                        handleQuantityChange(
                                                            item.product.id,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                    className="px-2 py-1 text-gray-600 hover:text-primary"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </button>
                                                <span className="px-3 py-1 text-center w-10">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        handleQuantityChange(
                                                            item.product.id,
                                                            item.quantity + 1,
                                                        )
                                                    }
                                                    className="px-2 py-1 text-gray-600 hover:text-primary"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="col-span-2 text-center font-medium">
                                            <div className="md:hidden text-sm text-gray-500 mb-1">
                                                Total:
                                            </div>
                                            ${(item.product.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                    <Separator className="mb-6" />
                                </div>
                            ))}

                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-4 gap-4">
                                <Link to="/products">
                                    <Button variant="outline" className="flex items-center">
                                        <ArrowLeft className="h-4 w-4 mr-2" />
                                        Continue Shopping
                                    </Button>
                                </Link>

                                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                                    <div className="flex flex-1 md:flex-none">
                                        <Input
                                            placeholder="Coupon code"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            className="rounded-r-none"
                                            disabled={couponApplied}
                                        />
                                        <Button
                                            onClick={handleApplyCoupon}
                                            className="rounded-l-none"
                                            disabled={couponApplied || !couponCode}
                                        >
                                            Apply
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {couponApplied && (
                                <Alert className="mt-4 bg-green-50 border-green-200">
                                    <AlertDescription className="text-green-700">
                                        Coupon applied! You saved ${discount.toFixed(2)}.
                                    </AlertDescription>
                                </Alert>
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-medium">
                                        ${getTotalPrice().toFixed(2)}
                                    </span>
                                </div>

                                {couponApplied && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Discount</span>
                                        <span>-${discount.toFixed(2)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-medium">Calculated at checkout</span>
                                </div>
                            </div>

                            <Separator className="my-4" />

                            <div className="flex justify-between mb-6">
                                <span className="text-gray-800 font-semibold">Estimated Total</span>
                                <span className="font-bold">${finalPrice.toFixed(2)}</span>
                            </div>

                            <Button className="w-full" onClick={() => navigate('/checkout')}>
                                Proceed to Checkout
                            </Button>

                            <div className="mt-4 text-xs text-gray-500 text-center">
                                Taxes and shipping calculated at checkout
                            </div>

                            <div className="mt-8 flex justify-center">
                                <div className="flex items-center space-x-2">
                                    <img
                                        src="https://cdn-icons-png.flaticon.com/512/196/196578.png"
                                        alt="Visa"
                                        className="h-8"
                                    />
                                    <img
                                        src="https://cdn-icons-png.flaticon.com/512/196/196561.png"
                                        alt="Mastercard"
                                        className="h-8"
                                    />
                                    <img
                                        src="https://cdn-icons-png.flaticon.com/512/196/196539.png"
                                        alt="Amex"
                                        className="h-8"
                                    />
                                    <img
                                        src="https://cdn-icons-png.flaticon.com/512/196/196565.png"
                                        alt="PayPal"
                                        className="h-8"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Cart;
