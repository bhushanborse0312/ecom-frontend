import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Check, MapPin, Truck, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';

const Checkout = () => {
    const { items, getTotalPrice, clearCart } = useCart();
    const { toast } = useToast();
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('credit-card');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmitOrder = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate order processing
        setTimeout(() => {
            setIsSubmitting(false);
            clearCart();
            toast({
                title: 'Order Placed Successfully!',
                description:
                    "Thank you for your purchase. We'll send you a confirmation email shortly.",
            });
            navigate('/');
        }, 1500);
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="container mx-auto px-4 py-12 flex-grow flex flex-col items-center justify-center">
                    <AlertCircle className="h-16 w-16 text-gray-300 mb-4" />
                    <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
                    <p className="text-gray-500 mb-8">
                        You need to add items to your cart before checkout.
                    </p>
                    <Button onClick={() => navigate('/products')} className="px-8">
                        Start Shopping
                    </Button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="container mx-auto px-4 py-12 flex-grow">
                <h1 className="text-3xl font-bold mb-8">Checkout</h1>

                <form onSubmit={handleSubmitOrder}>
                    <div className="grid lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-8 space-y-8">
                            {/* Shipping Address */}
                            <div className="bg-white rounded-lg shadow-sm border p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <MapPin className="h-5 w-5 text-primary" />
                                    <h2 className="text-xl font-bold">Shipping Address</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input id="firstName" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input id="lastName" required />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input id="address" required />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <Label htmlFor="apartment">
                                            Apartment, suite, etc. (optional)
                                        </Label>
                                        <Input id="apartment" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="state">State</Label>
                                        <Select defaultValue="CA">
                                            <SelectTrigger id="state">
                                                <SelectValue placeholder="Select state" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="AL">Alabama</SelectItem>
                                                <SelectItem value="AK">Alaska</SelectItem>
                                                <SelectItem value="AZ">Arizona</SelectItem>
                                                <SelectItem value="CA">California</SelectItem>
                                                <SelectItem value="CO">Colorado</SelectItem>
                                                <SelectItem value="NY">New York</SelectItem>
                                                <SelectItem value="TX">Texas</SelectItem>
                                                {/* Add more states as needed */}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="zipCode">ZIP Code</Label>
                                        <Input id="zipCode" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone</Label>
                                        <Input id="phone" type="tel" required />
                                    </div>
                                </div>
                            </div>

                            {/* Shipping Method */}
                            <div className="bg-white rounded-lg shadow-sm border p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <Truck className="h-5 w-5 text-primary" />
                                    <h2 className="text-xl font-bold">Shipping Method</h2>
                                </div>

                                <RadioGroup defaultValue="standard" className="space-y-4">
                                    <div className="flex items-center justify-between border rounded-lg p-4">
                                        <div className="flex items-center gap-2">
                                            <RadioGroupItem value="standard" id="standard" />
                                            <Label htmlFor="standard" className="cursor-pointer">
                                                <span className="font-medium">
                                                    Standard Shipping
                                                </span>
                                                <p className="text-sm text-gray-500">
                                                    Delivery in 5-7 business days
                                                </p>
                                            </Label>
                                        </div>
                                        <div className="font-medium">Free</div>
                                    </div>

                                    <div className="flex items-center justify-between border rounded-lg p-4">
                                        <div className="flex items-center gap-2">
                                            <RadioGroupItem value="express" id="express" />
                                            <Label htmlFor="express" className="cursor-pointer">
                                                <span className="font-medium">
                                                    Express Shipping
                                                </span>
                                                <p className="text-sm text-gray-500">
                                                    Delivery in 2-3 business days
                                                </p>
                                            </Label>
                                        </div>
                                        <div className="font-medium">$12.99</div>
                                    </div>

                                    <div className="flex items-center justify-between border rounded-lg p-4">
                                        <div className="flex items-center gap-2">
                                            <RadioGroupItem value="overnight" id="overnight" />
                                            <Label htmlFor="overnight" className="cursor-pointer">
                                                <span className="font-medium">
                                                    Overnight Shipping
                                                </span>
                                                <p className="text-sm text-gray-500">
                                                    Next business day delivery
                                                </p>
                                            </Label>
                                        </div>
                                        <div className="font-medium">$24.99</div>
                                    </div>
                                </RadioGroup>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-lg shadow-sm border p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <CreditCard className="h-5 w-5 text-primary" />
                                    <h2 className="text-xl font-bold">Payment Method</h2>
                                </div>

                                <Tabs
                                    value={paymentMethod}
                                    onValueChange={setPaymentMethod}
                                    className="w-full"
                                >
                                    <TabsList className="grid grid-cols-2 mb-6">
                                        <TabsTrigger value="credit-card">Credit Card</TabsTrigger>
                                        <TabsTrigger value="paypal">PayPal</TabsTrigger>
                                    </TabsList>

                                    <TabsContent value="credit-card" className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="cardName">Cardholder Name</Label>
                                            <Input
                                                id="cardName"
                                                placeholder="Name as it appears on card"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="cardNumber">Card Number</Label>
                                            <Input
                                                id="cardNumber"
                                                placeholder="1234 5678 9012 3456"
                                                required
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="expiryDate">Expiry Date</Label>
                                                <Input
                                                    id="expiryDate"
                                                    placeholder="MM/YY"
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="cvc">CVC</Label>
                                                <Input id="cvc" placeholder="123" required />
                                            </div>
                                        </div>

                                        <Alert className="bg-gray-50 border-gray-200">
                                            <AlertDescription className="text-sm text-gray-600">
                                                Your payment information is encrypted and secure. We
                                                never store your full credit card details.
                                            </AlertDescription>
                                        </Alert>
                                    </TabsContent>

                                    <TabsContent value="paypal">
                                        <Alert className="bg-blue-50 border-blue-200 mb-4">
                                            <AlertDescription className="text-sm">
                                                You will be redirected to PayPal to complete your
                                                payment securely.
                                            </AlertDescription>
                                        </Alert>

                                        <div className="flex justify-center p-8">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="w-full max-w-md"
                                                disabled={isSubmitting}
                                            >
                                                Continue with PayPal
                                            </Button>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-4">
                            <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-24">
                                <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                                <div className="max-h-64 overflow-y-auto mb-4 pr-2">
                                    {items.map((item) => (
                                        <div
                                            key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                                            className="flex gap-3 mb-4"
                                        >
                                            <div className="w-16 h-16 rounded-md overflow-hidden border flex-shrink-0">
                                                <img
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-grow">
                                                <div className="font-medium">
                                                    {item.product.name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {item.selectedSize && (
                                                        <span>Size: {item.selectedSize}</span>
                                                    )}
                                                    {item.selectedSize && item.selectedColor && (
                                                        <span> / </span>
                                                    )}
                                                    {item.selectedColor && (
                                                        <span>Color: {item.selectedColor}</span>
                                                    )}
                                                </div>
                                                <div className="flex justify-between mt-1">
                                                    <span className="text-sm">
                                                        {item.quantity} × $
                                                        {item.product.price.toFixed(2)}
                                                    </span>
                                                    <span className="font-medium">
                                                        $
                                                        {(
                                                            item.quantity * item.product.price
                                                        ).toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Separator className="my-4" />

                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="font-medium">
                                            ${getTotalPrice().toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Shipping</span>
                                        <span className="font-medium">Free</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tax</span>
                                        <span className="font-medium">
                                            ${(getTotalPrice() * 0.07).toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div className="flex justify-between mb-6">
                                    <span className="text-gray-800 font-semibold">Total</span>
                                    <span className="font-bold">
                                        ${(getTotalPrice() + getTotalPrice() * 0.07).toFixed(2)}
                                    </span>
                                </div>

                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <span className="flex items-center">Processing...</span>
                                    ) : (
                                        <span className="flex items-center">
                                            Complete Order <Check className="ml-2 h-4 w-4" />
                                        </span>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <Footer />
        </div>
    );
};

export default Checkout;
