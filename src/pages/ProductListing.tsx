import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductFilter from '@/components/ProductFilter';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';
import { ChevronDown, Filter, SlidersHorizontal } from 'lucide-react';
import { Product } from '@/types/product';
import { productsData } from '@/data/products';

const ProductListing = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState<string>(
        searchParams.get('category') || 'all',
    );
    const [sortOption, setSortOption] = useState('featured');

    const itemsPerPage = 12;

    // Get category from URL if present
    useEffect(() => {
        const category = searchParams.get('category');
        if (category) {
            setSelectedCategory(category);
        }

        // Initialize with mock data
        setProducts(productsData);
    }, [searchParams]);

    // Apply filters and sorting
    useEffect(() => {
        let result = [...products];

        // Apply category filter
        if (selectedCategory && selectedCategory !== 'all') {
            result = result.filter((product) => product.category === selectedCategory);
        }

        // Apply sorting
        switch (sortOption) {
            case 'price-low-high':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high-low':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                result.sort(
                    (a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime(),
                );
                break;
            case 'bestselling':
                result.sort((a, b) => b.sold - a.sold);
                break;
            default:
                // 'featured' is default, use original order
                break;
        }

        setFilteredProducts(result);
        setCurrentPage(1); // Reset to first page whenever filters change
    }, [products, selectedCategory, sortOption]);

    // Get current products for pagination
    const indexOfLastProduct = currentPage * itemsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleFilter = () => {
        setIsFilterVisible(!isFilterVisible);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow bg-gray-50">
                {/* Category Header */}
                <div className="bg-white py-8 border-b">
                    <div className="container mx-auto px-4">
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
                            {selectedCategory === 'all' ? 'All Products' : selectedCategory}
                        </h1>
                        <div className="flex items-center text-sm text-gray-600 mt-2">
                            <span>Home</span>
                            <span className="mx-2">/</span>
                            <span className="font-medium text-gray-900">Products</span>
                            {selectedCategory !== 'all' && (
                                <>
                                    <span className="mx-2">/</span>
                                    <span className="font-medium text-gray-900">
                                        {selectedCategory}
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Filter and Sort Controls */}
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={toggleFilter}
                                className="flex items-center gap-2"
                            >
                                <Filter size={16} />
                                Filter
                                <ChevronDown
                                    size={16}
                                    className={`transition-transform ${isFilterVisible ? 'rotate-180' : ''}`}
                                />
                            </Button>
                            <div className="text-sm text-gray-600">
                                {filteredProducts.length} products
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Sort by:</span>
                            <Select
                                value={sortOption}
                                onValueChange={(value) => setSortOption(value)}
                            >
                                <SelectTrigger className="w-[180px] h-9 text-sm">
                                    <SelectValue placeholder="Featured" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="featured">Featured</SelectItem>
                                    <SelectItem value="price-low-high">
                                        Price: Low to High
                                    </SelectItem>
                                    <SelectItem value="price-high-low">
                                        Price: High to Low
                                    </SelectItem>
                                    <SelectItem value="newest">Newest</SelectItem>
                                    <SelectItem value="bestselling">Best Selling</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Filter Panel - Collapsible */}
                    {isFilterVisible && (
                        <div className="bg-white p-4 rounded-md shadow-sm mb-6 animate-fade-in">
                            <ProductFilter
                                selectedCategory={selectedCategory}
                                onCategoryChange={(category) => setSelectedCategory(category)}
                            />
                        </div>
                    )}
                </div>

                {/* Product Grid */}
                <div className="container mx-auto px-4 py-6">
                    {currentProducts.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                            {currentProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <h3 className="text-xl font-medium text-gray-900 mb-2">
                                No products found
                            </h3>
                            <p className="text-gray-600">Try adjusting your filter criteria</p>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => {
                                    setSelectedCategory('all');
                                    setSortOption('featured');
                                }}
                            >
                                Reset Filters
                            </Button>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {filteredProducts.length > itemsPerPage && (
                    <div className="container mx-auto px-4 py-8">
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious
                                        onClick={() =>
                                            handlePageChange(Math.max(1, currentPage - 1))
                                        }
                                        className={
                                            currentPage === 1
                                                ? 'pointer-events-none opacity-50'
                                                : ''
                                        }
                                    />
                                </PaginationItem>

                                {Array.from({ length: totalPages }, (_, i) => i + 1)
                                    .filter((page) => {
                                        // Show first page, last page, current page, and pages around current page
                                        return (
                                            page === 1 ||
                                            page === totalPages ||
                                            (page >= currentPage - 1 && page <= currentPage + 1)
                                        );
                                    })
                                    .map((page, index, array) => {
                                        // If there's a gap in the sequence, show ellipsis
                                        const showEllipsisBefore =
                                            index > 0 && page > array[index - 1] + 1;
                                        const showEllipsisAfter =
                                            index < array.length - 1 && page < array[index + 1] - 1;

                                        return (
                                            <React.Fragment key={page}>
                                                {showEllipsisBefore && (
                                                    <PaginationItem>
                                                        <span className="px-4">...</span>
                                                    </PaginationItem>
                                                )}

                                                <PaginationItem>
                                                    <PaginationLink
                                                        isActive={page === currentPage}
                                                        onClick={() => handlePageChange(page)}
                                                    >
                                                        {page}
                                                    </PaginationLink>
                                                </PaginationItem>

                                                {showEllipsisAfter && (
                                                    <PaginationItem>
                                                        <span className="px-4">...</span>
                                                    </PaginationItem>
                                                )}
                                            </React.Fragment>
                                        );
                                    })}

                                <PaginationItem>
                                    <PaginationNext
                                        onClick={() =>
                                            handlePageChange(Math.min(totalPages, currentPage + 1))
                                        }
                                        className={
                                            currentPage === totalPages
                                                ? 'pointer-events-none opacity-50'
                                                : ''
                                        }
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default ProductListing;
