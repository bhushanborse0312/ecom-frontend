import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types/product';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface RelatedProductsProps {
    products: Product[];
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ products }) => {
    if (!products || products.length === 0) return null;

    return (
        <div className="mt-16 mb-10">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">You May Also Like</h2>
                <Button variant="ghost" className="text-primary hover:text-primary/90" asChild>
                    <Link to="/products" className="flex items-center gap-1">
                        View All <ArrowRight size={16} />
                    </Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default RelatedProducts;
