import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { HoverCard, HoverCardTrigger, HoverCardContent } from '@/components/ui/hover-card';

interface ProductImageGalleryProps {
    mainImage: string;
    hoverImage?: string;
    gallery?: string[];
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
    mainImage,
    hoverImage,
    gallery = [],
}) => {
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

    // Combine main image, hover image (if provided), and gallery images
    const allImages = [mainImage, ...(hoverImage ? [hoverImage] : []), ...(gallery || [])].filter(
        Boolean,
    );

    const handleThumbnailClick = (index: number) => {
        setSelectedImageIndex(index);
        setIsZoomed(false);
    };

    const handleMainImageClick = () => {
        setIsZoomed(!isZoomed);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isZoomed) return;

        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;

        setZoomPosition({ x, y });
    };

    const handleMouseLeave = () => {
        setIsZoomed(false);
    };

    const handlePrevious = () => {
        setSelectedImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
        setIsZoomed(false);
    };

    const handleNext = () => {
        setSelectedImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
        setIsZoomed(false);
    };

    // Function to handle thumbnail scrolling
    // const handleThumbnailScroll = (e: React.UIEvent<HTMLDivElement>) => {
    // Just using the standard scrollLeft property
    // const scrollContainer = e.currentTarget;
    // const scrollPosition = scrollContainer.scrollLeft;
    // Any additional logic you might need
    // };

    return (
        <div className="grid gap-4">
            {/* Main Image Container */}
            <div className="relative overflow-hidden border rounded-lg aspect-square bg-gray-50 group shadow-sm">
                {/* Zoom indicator */}
                <div className="absolute top-3 right-3 bg-white/80 rounded-full p-1.5 shadow-sm z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ZoomIn className="h-5 w-5 text-gray-600" />
                </div>

                {/* Main image with zoom effect */}
                <div
                    className={cn(
                        'absolute inset-0 bg-no-repeat transition-all duration-300',
                        isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in',
                    )}
                    style={{
                        backgroundImage: `url(${allImages[selectedImageIndex]})`,
                        backgroundPosition: isZoomed
                            ? `${zoomPosition.x}% ${zoomPosition.y}%`
                            : 'center',
                        backgroundSize: isZoomed ? '200%' : 'contain',
                    }}
                    onClick={handleMainImageClick}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                ></div>

                {/* Navigation Arrows - Hidden until hover */}
                <div className="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full bg-white/90 shadow-md h-10 w-10 text-gray-800 hover:bg-white transition-all duration-200 border border-gray-100"
                        onClick={handlePrevious}
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full bg-white/90 shadow-md h-10 w-10 text-gray-800 hover:bg-white transition-all duration-200 border border-gray-100"
                        onClick={handleNext}
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            {/* Thumbnails */}
            {allImages.length > 1 && (
                <div
                    className="flex gap-2 overflow-x-auto py-1 px-1 snap-x scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"
                    // onScroll={handleThumbnailScroll}
                >
                    {allImages.map((image, index) => (
                        <HoverCard key={index} openDelay={300} closeDelay={100}>
                            <HoverCardTrigger asChild>
                                <div
                                    className={cn(
                                        'relative flex-shrink-0 cursor-pointer border overflow-hidden w-20 h-20 snap-start transition-all duration-200 hover:shadow-md',
                                        index === selectedImageIndex
                                            ? 'border-primary ring-2 ring-primary/30'
                                            : 'border-gray-200 hover:border-gray-300',
                                    )}
                                    onClick={() => handleThumbnailClick(index)}
                                    style={{ borderRadius: '0.5rem' }}
                                >
                                    <img
                                        src={image}
                                        alt={`Product image ${index + 1}`}
                                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                    />
                                </div>
                            </HoverCardTrigger>
                            <HoverCardContent
                                side="top"
                                className="p-0 border-0 shadow-lg overflow-hidden w-48 h-48"
                            >
                                <img
                                    src={image}
                                    alt={`Product image ${index + 1} preview`}
                                    className="w-full h-full object-contain bg-white"
                                />
                            </HoverCardContent>
                        </HoverCard>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductImageGallery;
