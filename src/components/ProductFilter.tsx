import React, { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';

interface ProductFilterProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
}

const ProductFilter: React.FC<ProductFilterProps> = ({ selectedCategory, onCategoryChange }) => {
    const [priceRange, setPriceRange] = useState<[number, number]>([500, 5000]);
    const [openSections, setOpenSections] = useState({
        categories: true,
        price: true,
        sizes: true,
        colors: true,
        material: false,
        occasion: false,
    });

    const toggleSection = (section: keyof typeof openSections) => {
        setOpenSections({
            ...openSections,
            [section]: !openSections[section],
        });
    };

    const categories = ['All Products', 'T-Shirts', 'Hoodies', 'Joggers', 'Dresses', 'Accessories'];

    const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

    const colors = [
        { name: 'Black', hex: '#000000' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Red', hex: '#FF0000' },
        { name: 'Blue', hex: '#0000FF' },
        { name: 'Green', hex: '#00FF00' },
        { name: 'Yellow', hex: '#FFFF00' },
    ];

    const materials = ['Cotton', 'Polyester', 'Linen', 'Silk', 'Wool'];

    // const occasions = ['Casual', 'Formal', 'Sports', 'Party', 'Beach'];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Categories */}
            <div className="filter-section">
                <Collapsible open={openSections.categories}>
                    <CollapsibleTrigger
                        className="flex items-center justify-between w-full font-medium text-gray-900 mb-2"
                        onClick={() => toggleSection('categories')}
                    >
                        Categories
                        <ChevronDown
                            size={18}
                            className={`transition-transform ${openSections.categories ? 'rotate-180' : ''}`}
                        />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-2">
                        {categories.map((category) => (
                            <div key={category} className="flex items-center space-x-2">
                                <Checkbox
                                    id={`category-${category}`}
                                    checked={selectedCategory === category.toLowerCase()}
                                    onCheckedChange={() => onCategoryChange(category.toLowerCase())}
                                />
                                <label
                                    htmlFor={`category-${category}`}
                                    className="text-sm cursor-pointer"
                                >
                                    {category}
                                </label>
                            </div>
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            </div>

            {/* Price Range */}
            <div className="filter-section">
                <Collapsible open={openSections.price}>
                    <CollapsibleTrigger
                        className="flex items-center justify-between w-full font-medium text-gray-900 mb-2"
                        onClick={() => toggleSection('price')}
                    >
                        Price Range
                        <ChevronDown
                            size={18}
                            className={`transition-transform ${openSections.price ? 'rotate-180' : ''}`}
                        />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <div className="pt-4 pb-2">
                            <Slider
                                defaultValue={[priceRange[0], priceRange[1]]}
                                max={10000}
                                min={0}
                                step={100}
                                onValueChange={(value) => setPriceRange([value[0], value[1]])}
                            />
                        </div>
                        <div className="flex justify-between items-center mt-4">
                            <div className="w-[45%]">
                                <Input
                                    type="number"
                                    min={0}
                                    value={priceRange[0]}
                                    onChange={(e) =>
                                        setPriceRange([Number(e.target.value), priceRange[1]])
                                    }
                                    className="text-sm h-8"
                                />
                            </div>
                            <span className="text-gray-400">to</span>
                            <div className="w-[45%]">
                                <Input
                                    type="number"
                                    min={0}
                                    value={priceRange[1]}
                                    onChange={(e) =>
                                        setPriceRange([priceRange[0], Number(e.target.value)])
                                    }
                                    className="text-sm h-8"
                                />
                            </div>
                        </div>
                    </CollapsibleContent>
                </Collapsible>
            </div>

            {/* Sizes */}
            <div className="filter-section">
                <Collapsible open={openSections.sizes}>
                    <CollapsibleTrigger
                        className="flex items-center justify-between w-full font-medium text-gray-900 mb-2"
                        onClick={() => toggleSection('sizes')}
                    >
                        Sizes
                        <ChevronDown
                            size={18}
                            className={`transition-transform ${openSections.sizes ? 'rotate-180' : ''}`}
                        />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <div className="grid grid-cols-3 gap-2 mt-2">
                            {sizes.map((size) => (
                                <Button key={size} variant="outline" className="h-9 text-sm">
                                    {size}
                                </Button>
                            ))}
                        </div>
                    </CollapsibleContent>
                </Collapsible>
            </div>

            {/* Colors */}
            <div className="filter-section">
                <Collapsible open={openSections.colors}>
                    <CollapsibleTrigger
                        className="flex items-center justify-between w-full font-medium text-gray-900 mb-2"
                        onClick={() => toggleSection('colors')}
                    >
                        Colors
                        <ChevronDown
                            size={18}
                            className={`transition-transform ${openSections.colors ? 'rotate-180' : ''}`}
                        />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {colors.map((color) => (
                                <button
                                    key={color.name}
                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:scale-110 transition-transform"
                                    title={color.name}
                                    style={{ backgroundColor: color.hex }}
                                >
                                    {color.name === 'White' && (
                                        <div className="w-6 h-6 rounded-full border border-gray-300"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </CollapsibleContent>
                </Collapsible>
            </div>

            {/* Material */}
            <div className="filter-section">
                <Collapsible open={openSections.material}>
                    <CollapsibleTrigger
                        className="flex items-center justify-between w-full font-medium text-gray-900 mb-2"
                        onClick={() => toggleSection('material')}
                    >
                        Material
                        <ChevronDown
                            size={18}
                            className={`transition-transform ${openSections.material ? 'rotate-180' : ''}`}
                        />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-2">
                        {materials.map((material) => (
                            <div key={material} className="flex items-center space-x-2">
                                <Checkbox id={`material-${material}`} />
                                <label
                                    htmlFor={`material-${material}`}
                                    className="text-sm cursor-pointer"
                                >
                                    {material}
                                </label>
                            </div>
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            </div>

            {/* Apply Filter Button - Visible on mobile */}
            <div className="md:hidden mt-4 col-span-full">
                <Button className="w-full">Apply Filters</Button>
            </div>
        </div>
    );
};

export default ProductFilter;
