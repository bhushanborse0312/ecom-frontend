import React from 'react';
import { Palette, Shirt, Truck, MousePointer } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Choose Your Product',
        description: 'Browse our catalog and select the perfect blank canvas for your design.',
        icon: <MousePointer size={36} strokeWidth={1.5} />,
        color: 'bg-primary-light',
    },
    {
        id: 2,
        title: 'Customize Your Design',
        description: 'Upload your artwork or use our design tool to create something unique.',
        icon: <Palette size={36} strokeWidth={1.5} />,
        color: 'bg-peach',
    },
    {
        id: 3,
        title: 'We Print & Produce',
        description: 'Our experts carefully print your design using high-quality materials.',
        icon: <Shirt size={36} strokeWidth={1.5} />,
        color: 'bg-sky',
    },
    {
        id: 4,
        title: 'Fast Delivery',
        description: 'Your custom item is shipped directly to your doorstep, ready to wear.',
        icon: <Truck size={36} strokeWidth={1.5} />,
        color: 'bg-primary-light',
    },
];

const HowItWorks = () => {
    return (
        <section className="py-16 bg-gradient-to-b from-white to-muted">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        From design to delivery, we make custom printing easy and convenient
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="flex flex-col items-center text-center card-hover p-6"
                        >
                            <div className={`${step.color} rounded-full p-5 mb-4 text-primary`}>
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                            <p className="text-gray-600">{step.description}</p>
                            <div className="mt-4 font-bold text-primary">Step {step.id}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-primary rounded-lg p-8 text-center">
                    <h3 className="text-2xl font-bold text-white mb-4">
                        Ready to Create Your Custom Design?
                    </h3>
                    <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                        Start your creative journey today and bring your unique vision to life with
                        our easy-to-use platform.
                    </p>
                    <button className="bg-white text-primary hover:bg-gray-100 font-medium py-3 px-8 rounded-md transition-colors">
                        Start Designing Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
