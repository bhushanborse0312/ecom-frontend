import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Product } from '@/types/product';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const { toast } = useToast();

    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsFavorite(!isFavorite);

        toast({
            title: !isFavorite ? 'Added to Wishlist' : 'Removed from Wishlist',
            description: !isFavorite
                ? `${product.name} has been added to your wishlist.`
                : `${product.name} has been removed from your wishlist.`,
        });
    };

    const handleQuickAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        toast({
            title: 'Added to Cart',
            description: `${product.name} has been added to your cart.`,
        });
    };

    // Calculate discount percentage
    const discountPercentage = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <div
            className="group card-hover bg-white rounded-md overflow-hidden border border-gray-200"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link to={`/product/${product.id}`} className="block">
                <div className="relative pt-[125%] overflow-hidden">
                    {/* Product image */}
                    <img
                        src={isHovered && product.hoverImage ? product.hoverImage : product.image}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Discount tag */}
                    {discountPercentage > 0 && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                            {discountPercentage}% OFF
                        </span>
                    )}

                    {/* Favorite button */}
                    <button
                        onClick={handleFavoriteClick}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center transition-colors"
                    >
                        <Heart
                            size={18}
                            className={cn(
                                'transition-colors',
                                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600',
                            )}
                        />
                    </button>

                    {/* Quick add button - appears on hover */}
                    <div
                        className={`absolute bottom-0 left-0 right-0 bg-white bg-opacity-95 p-3 transform transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}
                    >
                        <Button
                            onClick={handleQuickAddToCart}
                            className="w-full h-10 bg-primary hover:bg-primary/90 text-sm"
                        >
                            Add to Cart
                        </Button>
                    </div>
                </div>

                <div className="p-4">
                    {/* Product details */}
                    <div className="text-sm text-gray-500 mb-1">{product.category}</div>
                    <h3 className="font-medium mb-1 line-clamp-2 h-12">{product.name}</h3>

                    <div className="flex items-center mt-2">
                        <span className="font-bold text-gray-900">
                            ₹{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                            <span className="ml-2 text-gray-500 line-through text-sm">
                                ₹{product.originalPrice.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Variants preview */}
                    {product.variants && product.variants.length > 0 && (
                        <div className="flex mt-3 gap-1">
                            {product.variants.slice(0, 4).map((variant, index) => (
                                <div
                                    key={index}
                                    className="w-5 h-5 rounded-full border border-gray-300"
                                    style={{ backgroundColor: variant.color }}
                                    title={variant.name}
                                />
                            ))}
                            {product.variants.length > 4 && (
                                <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-xs text-gray-500">
                                    +{product.variants.length - 4}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;
