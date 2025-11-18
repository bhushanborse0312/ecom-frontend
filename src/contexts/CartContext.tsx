import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/types/product';
import { toast } from 'sonner';
import { productsData } from '@/data/products';

interface CartItem {
    product: Product;
    quantity: number;
    selectedSize?: string;
    selectedColor?: string;
}

interface CartContextType {
    items: CartItem[];
    addItem: (
        product: Product,
        quantity: number,
        selectedSize?: string,
        selectedColor?: string,
    ) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Define default cart items outside of the component
const getDefaultCartItems = (): CartItem[] => {
    // Select a few products from productsData to use as dummy items
    return [
        {
            product: productsData[0],
            quantity: 2,
            selectedSize: 'M',
            selectedColor: 'Black',
        },
        {
            product: productsData[1],
            quantity: 1,
            selectedSize: 'L',
            selectedColor: 'Gray',
        },
    ];
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<CartItem[]>(() => {
        // Check localStorage first
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                const parsedCart = JSON.parse(savedCart);
                return parsedCart.length > 0 ? parsedCart : getDefaultCartItems();
            } catch (error) {
                console.error('Failed to parse cart from localStorage:', error);
                return getDefaultCartItems();
            }
        }
        return getDefaultCartItems();
    });

    // Load cart from localStorage on component mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                const parsedCart = JSON.parse(savedCart);
                if (parsedCart.length > 0) {
                    setItems(parsedCart);
                }
            } catch (error) {
                console.error('Failed to parse cart from localStorage:', error);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items));
    }, [items]);

    const addItem = (
        product: Product,
        quantity: number,
        selectedSize?: string,
        selectedColor?: string,
    ) => {
        setItems((prevItems) => {
            // Check if item already exists in cart
            const existingItemIndex = prevItems.findIndex(
                (item) =>
                    item.product.id === product.id &&
                    item.selectedSize === selectedSize &&
                    item.selectedColor === selectedColor,
            );

            if (existingItemIndex > -1) {
                // Update existing item
                const updatedItems = [...prevItems];
                updatedItems[existingItemIndex].quantity += quantity;
                toast.success(`Updated quantity in cart!`);
                return updatedItems;
            } else {
                // Add new item
                toast.success(`${product.name} added to cart!`);
                return [...prevItems, { product, quantity, selectedSize, selectedColor }];
            }
        });
    };

    const removeItem = (productId: string) => {
        setItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
        toast.info('Item removed from cart');
    };

    const updateQuantity = (productId: string, quantity: number) => {
        setItems((prevItems) =>
            prevItems.map((item) => (item.product.id === productId ? { ...item, quantity } : item)),
        );
    };

    const clearCart = () => {
        setItems([]);
        toast.info('Cart cleared');
    };

    const getTotalItems = () => {
        return items.reduce((total, item) => total + item.quantity, 0);
    };

    const getTotalPrice = () => {
        return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
    };

    return (
        <CartContext.Provider
            value={{
                items,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                getTotalItems,
                getTotalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
