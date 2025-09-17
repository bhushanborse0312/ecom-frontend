import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import {
    Heart,
    Share2,
    Truck,
    Shield,
    ArrowLeft,
    Star,
    StarHalf,
    Minus,
    Plus,
    ShoppingBag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { productsData } from '@/data/products';
import { Product } from '@/types/product';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductImageGallery from '@/components/ProductImageGallery';
import SizeGuide from '@/components/SizeGuide';
import RelatedProducts from '@/components/RelatedProducts';

const ProductDetail = () => {
    const { productId } = useParams<{ productId: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
    const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);
    const [activeTab, setActiveTab] = useState('description');
    const { toast } = useToast();

    useEffect(() => {
        // Find the product from the data
        const foundProduct = productsData.find((p) => p.id === productId);
        if (foundProduct) {
            setProduct(foundProduct);

            // Set default selected variant if available
            if (foundProduct.variants && foundProduct.variants.length > 0) {
                setSelectedVariant(foundProduct.variants[0].name);
            }

            // Find related products in the same category
            const related = productsData
                .filter((p) => p.category === foundProduct.category && p.id !== foundProduct.id)
                .slice(0, 4);
            setRelatedProducts(related);
        }
    }, [productId]);

    const handleQuantityChange = (action: 'increment' | 'decrement') => {
        if (action === 'increment') {
            setQuantity((prev) => prev + 1);
        } else if (action === 'decrement' && quantity > 1) {
            setQuantity((prev) => prev - 1);
        }
    };

    const handleAddToCart = () => {
        toast({
            title: 'Added to Cart',
            description: `${product?.name} x ${quantity} has been added to your cart.`,
        });
    };

    const handleAddToWishlist = () => {
        setIsFavorite(!isFavorite);
        toast({
            title: isFavorite ? 'Removed from Wishlist' : 'Added to Wishlist',
            description: isFavorite
                ? `${product?.name} has been removed from your wishlist.`
                : `${product?.name} has been added to your wishlist.`,
        });
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        toast({
            title: 'Link Copied',
            description: 'Product link has been copied to clipboard.',
        });
    };

    const renderRatingStars = (rating: number = 0) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <Star key={`star-${i}`} className="fill-yellow-400 text-yellow-400" size={18} />,
            );
        }

        if (hasHalfStar) {
            stars.push(
                <StarHalf key="half-star" className="fill-yellow-400 text-yellow-400" size={18} />,
            );
        }

        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<Star key={`empty-star-${i}`} className="text-gray-300" size={18} />);
        }

        return stars;
    };

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="container mx-auto px-4 py-20 min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
                        <p className="text-gray-600 mb-8">
                            The product you're looking for doesn't exist or has been removed.
                        </p>
                        <Button asChild>
                            <Link to="/products">Browse All Products</Link>
                        </Button>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    const discountPercentage = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <>
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="mb-6 flex items-center text-sm text-gray-500">
                    <Link to="/" className="hover:text-primary transition-colors">
                        Home
                    </Link>
                    <span className="mx-2">/</span>
                    <Link
                        to={`/category/${product.category}`}
                        className="hover:text-primary transition-colors capitalize"
                    >
                        {product.category}
                    </Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-700 truncate">{product.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Product Images */}
                    <div className="sticky top-24">
                        <ProductImageGallery
                            mainImage={product.image}
                            hoverImage={product.hoverImage}
                            gallery={product.gallery}
                        />
                    </div>

                    {/* Product Details */}
                    <div>
                        <div className="mb-6">
                            <h1 className="text-3xl font-display font-bold text-gray-900 mb-3">
                                {product.name}
                            </h1>

                            <div className="flex items-center gap-3 mb-4">
                                {product.rating && (
                                    <div className="flex items-center gap-1">
                                        {renderRatingStars(product.rating)}
                                        <span className="text-sm text-gray-500 ml-2">
                                            {product.rating.toFixed(1)} ({product.reviews || 0}{' '}
                                            reviews)
                                        </span>
                                    </div>
                                )}

                                {product.sold > 0 && (
                                    <>
                                        <span className="text-gray-300">|</span>
                                        <span className="text-sm text-gray-500">
                                            {product.sold} sold
                                        </span>
                                    </>
                                )}
                            </div>

                            <div className="flex items-center gap-2 mb-5">
                                <span className="text-2xl font-bold text-gray-900">
                                    ₹{product.price.toLocaleString()}
                                </span>

                                {product.originalPrice && (
                                    <>
                                        <span className="text-gray-500 line-through text-lg">
                                            ₹{product.originalPrice.toLocaleString()}
                                        </span>
                                        <span className="text-red-500 text-sm font-medium bg-red-50 px-2 py-1 rounded">
                                            {discountPercentage}% OFF
                                        </span>
                                    </>
                                )}

                                {product.isNew && (
                                    <span className="text-primary text-sm font-medium bg-primary/10 px-2 py-1 rounded ml-2">
                                        New Arrival
                                    </span>
                                )}
                            </div>

                            <p className="text-gray-600 mb-6">{product.description}</p>

                            <Separator className="my-6" />
                        </div>

                        {/* Color Variants */}
                        {product.variants && product.variants.length > 0 && (
                            <div className="mb-6">
                                <h3 className="text-gray-700 font-medium mb-3">
                                    Color: <span className="font-normal">{selectedVariant}</span>
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {product.variants.map((variant, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedVariant(variant.name)}
                                            className={`w-12 h-12 rounded-full flex items-center justify-center border-2 p-0.5 ${
                                                selectedVariant === variant.name
                                                    ? 'border-primary'
                                                    : 'border-transparent hover:border-gray-300'
                                            }`}
                                            title={variant.name}
                                        >
                                            <span
                                                className="w-full h-full rounded-full"
                                                style={{ backgroundColor: variant.color }}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Size Selection */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-gray-700 font-medium">Size</h3>
                                <SizeGuide />
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`h-10 min-w-[3rem] px-3 border rounded-md flex items-center justify-center transition-colors ${
                                            selectedSize === size
                                                ? 'border-primary bg-primary/5 text-primary'
                                                : 'border-gray-300 hover:border-gray-400 text-gray-700'
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity and Add to Cart */}
                        <div className="mb-6">
                            <h3 className="text-gray-700 font-medium mb-3">Quantity</h3>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-gray-300 rounded-md">
                                    <button
                                        onClick={() => handleQuantityChange('decrement')}
                                        className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-800 disabled:opacity-50"
                                        disabled={quantity <= 1}
                                    >
                                        <Minus size={18} />
                                    </button>
                                    <span className="w-12 text-center">{quantity}</span>
                                    <button
                                        onClick={() => handleQuantityChange('increment')}
                                        className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-800"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>

                                <Button
                                    onClick={handleAddToCart}
                                    className="w-full py-6 text-base bg-primary hover:bg-primary/90 gap-2"
                                >
                                    <ShoppingBag size={18} />
                                    Add to Cart
                                </Button>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={handleAddToWishlist}
                                    className={`h-12 w-12 ${isFavorite ? 'text-red-500 border-red-200 hover:border-red-300 hover:text-red-600' : ''}`}
                                >
                                    <Heart className={isFavorite ? 'fill-red-500' : ''} size={20} />
                                </Button>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={handleShare}
                                    className="h-12 w-12"
                                >
                                    <Share2 size={20} />
                                </Button>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="mb-6 bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center gap-3 mb-3 text-gray-700">
                                <Truck size={18} />
                                <span>Free shipping on orders over ₹999</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700">
                                <Shield size={18} />
                                <span>30-day easy returns</span>
                            </div>
                        </div>

                        {/* Description Tabs */}
                        <div className="border-b border-gray-200 mb-6">
                            <div className="flex space-x-8">
                                <button
                                    onClick={() => setActiveTab('description')}
                                    className={`py-4 border-b-2 font-medium text-sm ${
                                        activeTab === 'description'
                                            ? 'border-primary text-primary'
                                            : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    Description
                                </button>
                                <button
                                    onClick={() => setActiveTab('details')}
                                    className={`py-4 border-b-2 font-medium text-sm ${
                                        activeTab === 'details'
                                            ? 'border-primary text-primary'
                                            : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    Product Details
                                </button>
                                <button
                                    onClick={() => setActiveTab('reviews')}
                                    className={`py-4 border-b-2 font-medium text-sm ${
                                        activeTab === 'reviews'
                                            ? 'border-primary text-primary'
                                            : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    Reviews
                                </button>
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="mb-10">
                            {activeTab === 'description' && (
                                <div className="prose max-w-none text-gray-600">
                                    <p>{product.description}</p>
                                    <p className="mt-4">
                                        Experience the perfect blend of style and comfort with our
                                        premium quality product. Made with high-quality materials,
                                        this product is designed to last and provide exceptional
                                        comfort.
                                    </p>
                                </div>
                            )}

                            {activeTab === 'details' && (
                                <div className="text-gray-600">
                                    <h3 className="font-medium text-gray-800 mb-2">
                                        Product Specifications
                                    </h3>
                                    <ul className="space-y-2">
                                        <li>
                                            <span className="font-medium">Material:</span> Premium
                                            Cotton
                                        </li>
                                        <li>
                                            <span className="font-medium">Fit Type:</span> Regular
                                            Fit
                                        </li>
                                        <li>
                                            <span className="font-medium">Care Instructions:</span>{' '}
                                            Machine Wash
                                        </li>
                                        <li>
                                            <span className="font-medium">Country of Origin:</span>{' '}
                                            India
                                        </li>
                                        <li>
                                            <span className="font-medium">SKU:</span> {product.id}
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="text-gray-600">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="flex">
                                            {renderRatingStars(product.rating || 4.5)}
                                        </div>
                                        <span className="text-xl font-medium text-gray-800">
                                            {product.rating || 4.5}
                                        </span>
                                        <span className="text-gray-500">
                                            Based on {product.reviews || 24} reviews
                                        </span>
                                    </div>

                                    <Button variant="outline" className="mb-6">
                                        Write a Review
                                    </Button>

                                    <div className="space-y-6">
                                        <div className="border-b pb-6">
                                            <div className="flex justify-between mb-2">
                                                <span className="font-medium text-gray-800">
                                                    Rahul S.
                                                </span>
                                                <span className="text-gray-500 text-sm">
                                                    2 weeks ago
                                                </span>
                                            </div>
                                            <div className="flex mb-2">{renderRatingStars(5)}</div>
                                            <p>
                                                Great product, exactly as described. The material is
                                                very comfortable and the fit is perfect.
                                            </p>
                                        </div>

                                        <div className="border-b pb-6">
                                            <div className="flex justify-between mb-2">
                                                <span className="font-medium text-gray-800">
                                                    Priya M.
                                                </span>
                                                <span className="text-gray-500 text-sm">
                                                    1 month ago
                                                </span>
                                            </div>
                                            <div className="flex mb-2">{renderRatingStars(4)}</div>
                                            <p>
                                                Very satisfied with the quality. Shipping was fast
                                                and the product looks great!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <RelatedProducts products={relatedProducts} />
            </div>
            <Footer />
        </>
    );
};

export default ProductDetail;
