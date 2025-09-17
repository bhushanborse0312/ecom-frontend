import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const { toast } = useToast();

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        // This would normally send the email to a backend service
        toast({
            title: 'Thanks for subscribing!',
            description: "You've been added to our newsletter list.",
        });

        setEmail('');
    };

    return (
        <section className="py-16 bg-peach">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
                        Join Our Community
                    </h2>
                    <p className="text-gray-700 mb-8">
                        Subscribe to get updates on new collections, special offers, and design
                        inspiration
                    </p>

                    <form
                        onSubmit={handleSubscribe}
                        className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                    >
                        <Input
                            type="email"
                            placeholder="Your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 px-4 py-3 bg-white border-gray-200 focus:border-primary focus:ring-primary"
                            required
                        />
                        <Button type="submit" className="btn-primary whitespace-nowrap">
                            Subscribe
                        </Button>
                    </form>

                    <p className="text-sm text-gray-600 mt-4">
                        By subscribing, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
