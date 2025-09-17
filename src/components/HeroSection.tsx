import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
    return (
        <div className="relative bg-gradient-to-r from-primary-light to-sky py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 space-y-6 md:pr-12 mb-8 md:mb-0">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-secondary">
                            Design Your <span className="text-primary">Perfect</span> Style
                        </h1>
                        <p className="text-lg text-gray-700 max-w-lg">
                            Customize unique fashion pieces that reflect your personality. Premium
                            quality, on-demand printing, and fast shipping worldwide.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <Button className="btn-primary">
                                Shop Now <ArrowRight size={16} className="ml-2" />
                            </Button>
                            <Button variant="outline" className="btn-secondary">
                                Create Custom Design
                            </Button>
                        </div>
                    </div>
                    <div className="md:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="rounded-lg overflow-hidden shadow-lg card-hover">
                                    <img
                                        src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                                        alt="Custom t-shirt"
                                        className="w-full h-64 object-cover"
                                    />
                                </div>
                                <div className="rounded-lg overflow-hidden shadow-lg card-hover mt-4 md:mt-8">
                                    <img
                                        src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                                        alt="Custom hoodie"
                                        className="w-full h-48 object-cover"
                                    />
                                </div>
                            </div>
                            <div className="space-y-4 mt-8">
                                <div className="rounded-lg overflow-hidden shadow-lg card-hover">
                                    <img
                                        src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                                        alt="Custom dress"
                                        className="w-full h-48 object-cover"
                                    />
                                </div>
                                <div className="rounded-lg overflow-hidden shadow-lg card-hover mt-4 md:mt-8">
                                    <img
                                        src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                                        alt="Custom accessory"
                                        className="w-full h-64 object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
