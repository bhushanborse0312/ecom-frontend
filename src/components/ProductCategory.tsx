import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
    {
        id: 1,
        name: 'T-Shirts',
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        path: '/category/tshirts',
    },
    {
        id: 2,
        name: 'Hoodies',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        path: '/category/hoodies',
    },
    {
        id: 3,
        name: 'Dresses',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        path: '/category/dresses',
    },
    {
        id: 4,
        name: 'Home Decor',
        image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        path: '/category/home-decor',
    },
    {
        id: 5,
        name: 'Accessories',
        image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        path: '/category/accessories',
    },
    {
        id: 6,
        name: 'Collections',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        path: '/collections',
    },
];

const ProductCategory = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop By Category</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Discover our premium selection of customizable products in various
                        categories
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
                    {categories.map((category) => (
                        <Link to={category.path} key={category.id} className="group">
                            <div className="relative rounded-lg overflow-hidden card-hover mb-3">
                                <div className="aspect-square w-full">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
                            </div>
                            <h3 className="text-center font-medium text-secondary group-hover:text-primary transition-colors">
                                {category.name}
                            </h3>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductCategory;
