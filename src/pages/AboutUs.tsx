import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const AboutUs = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow">
                {/* Hero Section */}
                <div className="bg-gray-50 py-16 md:py-24">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">About StyleFusion</h1>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            We're on a mission to help you express yourself through fashion that's
                            both stylish and sustainable.
                        </p>
                    </div>
                </div>

                {/* Our Story */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1">
                                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                                <p className="text-gray-600 mb-4">
                                    StyleFusion was founded in 2018 with a simple yet powerful
                                    vision: to create fashion that empowers individuals to express
                                    their unique identity while promoting sustainable practices.
                                </p>
                                <p className="text-gray-600 mb-4">
                                    What began as a small collection of eco-friendly basics has
                                    evolved into a comprehensive range of contemporary apparel
                                    designed for those who care about both style and substance.
                                </p>
                                <p className="text-gray-600">
                                    Today, we're proud to offer a diverse selection of clothing that
                                    combines trendsetting designs with responsible manufacturing,
                                    ensuring that looking good and doing good go hand in hand.
                                </p>
                            </div>
                            <div className="order-1 md:order-2">
                                <img
                                    src="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
                                    alt="Our team at work"
                                    className="rounded-lg shadow-lg w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Values */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-white p-8 rounded-lg shadow-sm border text-center">
                                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 text-primary"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3">Sustainability</h3>
                                <p className="text-gray-600">
                                    We're committed to reducing our environmental footprint through
                                    sustainable materials, ethical manufacturing, and eco-friendly
                                    packaging.
                                </p>
                            </div>

                            <div className="bg-white p-8 rounded-lg shadow-sm border text-center">
                                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 text-primary"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3">Inclusivity</h3>
                                <p className="text-gray-600">
                                    We believe fashion should be for everyone. Our designs celebrate
                                    diversity and are created to make all people feel confident and
                                    represented.
                                </p>
                            </div>

                            <div className="bg-white p-8 rounded-lg shadow-sm border text-center">
                                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 text-primary"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 10V3L4 14h7v7l9-11h-7z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3">Innovation</h3>
                                <p className="text-gray-600">
                                    We push boundaries through creative designs, innovative
                                    materials, and cutting-edge production techniques that minimize
                                    waste.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Meet the Team */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold mb-12 text-center">Meet Our Team</h2>
                        <div className="grid md:grid-cols-4 gap-8">
                            {[
                                {
                                    name: 'Sarah Johnson',
                                    role: 'Founder & Creative Director',
                                    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
                                },
                                {
                                    name: 'David Chen',
                                    role: 'Head of Design',
                                    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
                                },
                                {
                                    name: 'Aisha Patel',
                                    role: 'Sustainability Officer',
                                    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
                                },
                                {
                                    name: 'Michael Rodriguez',
                                    role: 'Operations Manager',
                                    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
                                },
                            ].map((member, index) => (
                                <div key={index} className="text-center">
                                    <div className="mb-4 relative mx-auto w-48 h-48 rounded-full overflow-hidden">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                    <p className="text-gray-600">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    );
};

export default AboutUs;
