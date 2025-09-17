import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductCategory from '@/components/ProductCategory';
import FeaturedCollection from '@/components/FeaturedCollection';
import NewArrivals from '@/components/NewArrivals';
import HowItWorks from '@/components/HowItWorks';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

const Index = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
                <HeroSection />
                <ProductCategory />
                <FeaturedCollection />
                <NewArrivals />
                <HowItWorks />
                <Newsletter />
            </main>
            <Footer />
        </div>
    );
};

export default Index;
