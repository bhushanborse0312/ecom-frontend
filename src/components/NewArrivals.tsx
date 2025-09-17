import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const newArrivals = [
    {
        id: 201,
        name: 'Floral Graphic Tee',
        price: 32.99,
        image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'T-Shirts',
        isNew: true,
        isFeatured: false,
    },
    {
        id: 202,
        name: 'Abstract Pattern Hoodie',
        price: 54.99,
        image: 'https://images.unsplash.com/photo-1579089659260-45ab1966a2e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Hoodies',
        isNew: true,
        isFeatured: true,
    },
    {
        id: 203,
        name: 'Geometric Print Dress',
        price: 64.99,
        image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Dresses',
        isNew: true,
        isFeatured: false,
    },
    {
        id: 204,
        name: 'City Skyline Wall Art',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1554224155-8d04cb21ed6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Home Decor',
        isNew: true,
        isFeatured: true,
    },
    {
        id: 205,
        name: 'Minimalist Phone Case',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Accessories',
        isNew: true,
        isFeatured: false,
    },
    {
        id: 206,
        name: 'Vintage Eco Tote Bag',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1600717535275-0b5147b726a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        category: 'Accessories',
        isNew: true,
        isFeatured: true,
    },
];

const NewArrivals = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">New Arrivals</h2>
                        <p className="text-gray-600">The latest additions to our collection</p>
                    </div>
                    <Link to="/new-arrivals">
                        <Button
                            variant="ghost"
                            className="text-primary hover:text-primary-dark hover:bg-primary-light"
                        >
                            View All <ArrowRight size={16} className="ml-1" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
                    {newArrivals.map((product) => (
                        <div key={product.id} className="group relative card-hover">
                            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-cover object-center group-hover:opacity-90 transition-opacity"
                                />
                                <div className="absolute top-0 right-0 p-2">
                                    <button className="bg-white rounded-full p-2 shadow-sm hover:bg-primary hover:text-white transition-colors">
                                        <Heart size={16} />
                                    </button>
                                </div>
                                {product.isNew && (
                                    <div className="absolute top-2 left-2 bg-primary text-white text-xs font-medium px-2 py-1 rounded">
                                        NEW
                                    </div>
                                )}
                                {product.isFeatured && (
                                    <div className="absolute bottom-2 left-2 bg-peach text-secondary text-xs font-medium px-2 py-1 rounded">
                                        FEATURED
                                    </div>
                                )}
                            </div>
                            <div className="mt-3">
                                <Link to={`/product/${product.id}`}>
                                    <h3 className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                        {product.name}
                                    </h3>
                                </Link>
                                <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                                <p className="font-medium text-gray-900">
                                    ${product.price.toFixed(2)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NewArrivals;
