import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const collections = [
    {
        id: 1,
        name: 'Summer Vibes',
        description: 'Vibrant designs perfect for the summer season',
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        path: '/collections/summer-vibes',
    },
    {
        id: 2,
        name: 'Urban Style',
        description: 'Modern street fashion with unique designs',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        path: '/collections/urban-style',
    },
    {
        id: 3,
        name: 'Artistic Patterns',
        description: 'Abstract and artistic designs for the creative soul',
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        path: '/collections/artistic-patterns',
    },
];

const ProductCard = ({
    product,
}: {
    product: {
        id: number;
        name: string;
        price: number;
        image: string;
        category: string;
        rating: number;
        reviewCount: number;
    };
}) => {
    return (
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="relative group">
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button
                        variant="secondary"
                        className="bg-white text-primary hover:bg-primary-light"
                    >
                        <ShoppingCart size={18} className="mr-2" /> Quick View
                    </Button>
                </div>
            </div>
            <div className="p-4">
                <Link
                    to={`/product/${product.id}`}
                    className="hover:text-primary transition-colors"
                >
                    <h3 className="font-medium text-lg mb-1">{product.name}</h3>
                </Link>
                <p className="text-gray-600 text-sm mb-3">{product.category}</p>
                <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
                    <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                                key={star}
                                className={`w-4 h-4 ${star <= product.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                        <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Sample products for each collection
const featuredProducts = [
    {
        id: 101,
        name: 'Sunset Graphic Tee',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'T-Shirts',
        rating: 4,
        reviewCount: 24,
    },
    {
        id: 102,
        name: 'Street Art Hoodie',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Hoodies',
        rating: 5,
        reviewCount: 12,
    },
    {
        id: 103,
        name: 'Watercolor Dress',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Dresses',
        rating: 4,
        reviewCount: 18,
    },
    {
        id: 104,
        name: 'Urban Skyline Pillow',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Home Decor',
        rating: 3,
        reviewCount: 7,
    },
];

const FeaturedCollection = () => {
    return (
        <section className="py-16 bg-muted">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Collections</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore our curated collections of trending designs and styles
                    </p>
                </div>

                {/* Featured Collections */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {collections.map((collection) => (
                        <Link
                            to={collection.path}
                            key={collection.id}
                            className="group relative overflow-hidden rounded-lg h-80 flex items-end justify-start text-left bg-cover bg-center card-hover"
                            style={{ backgroundImage: `url(${collection.image})` }}
                        >
                            <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-300"></div>
                            <div className="relative w-full p-6 text-white">
                                <h3 className="text-2xl font-bold mb-2">{collection.name}</h3>
                                <p className="text-sm mb-4">{collection.description}</p>
                                <Button className="bg-white text-primary hover:bg-gray-100 transition-colors">
                                    View Collection <ArrowRight size={16} className="ml-2" />
                                </Button>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Featured Products */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-2xl font-bold">Popular Products</h3>
                        <Link
                            to="/products"
                            className="text-primary hover:text-primary-dark flex items-center transition-colors"
                        >
                            View All <ArrowRight size={16} className="ml-1" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedCollection;
