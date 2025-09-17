import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { z } from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// Form validation schema
const formSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    email: z.string().email({ message: 'Please enter a valid email address.' }),
    subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
    message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type FormValues = z.infer<typeof formSchema>;

const ContactUs = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Initialize form with react-hook-form and zod validation
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
            subject: '',
            message: '',
        },
    });

    const onSubmit = (values: FormValues) => {
        setIsSubmitting(true);

        // Simulate form submission with a delay
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);

            toast({
                title: 'Message Sent!',
                description: "We've received your message and will get back to you soon.",
            });

            // Reset form
            form.reset();

            // Reset success state after 3 seconds
            setTimeout(() => {
                setIsSuccess(false);
            }, 3000);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow">
                {/* Hero Section */}
                <div className="bg-gray-50 py-16 md:py-24">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            We'd love to hear from you! Reach out with questions, feedback, or
                            partnership inquiries.
                        </p>
                    </div>
                </div>

                {/* Contact Information & Form */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-3 gap-12">
                            {/* Contact Information */}
                            <div className="md:col-span-1">
                                <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>

                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-3 rounded-full mr-4">
                                            <Mail className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium mb-1">Email Us</h3>
                                            <p className="text-gray-600 mb-1">
                                                For general inquiries:
                                            </p>
                                            <a
                                                href="mailto:info@stylefusion.com"
                                                className="text-primary hover:underline"
                                            >
                                                info@stylefusion.com
                                            </a>
                                            <p className="text-gray-600 mt-2 mb-1">
                                                For customer support:
                                            </p>
                                            <a
                                                href="mailto:support@stylefusion.com"
                                                className="text-primary hover:underline"
                                            >
                                                support@stylefusion.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-3 rounded-full mr-4">
                                            <Phone className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium mb-1">Call Us</h3>
                                            <p className="text-gray-600 mb-1">Customer Service:</p>
                                            <a
                                                href="tel:+1-800-555-0123"
                                                className="text-primary hover:underline"
                                            >
                                                +1 (800) 555-0123
                                            </a>
                                            <p className="text-gray-600 mb-1 mt-2">
                                                Monday-Friday: 9am-6pm EST
                                            </p>
                                            <p className="text-gray-600">Saturday: 10am-4pm EST</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="bg-primary/10 p-3 rounded-full mr-4">
                                            <MapPin className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium mb-1">Visit Us</h3>
                                            <p className="text-gray-600 mb-1">Headquarters:</p>
                                            <address className="not-italic text-gray-700">
                                                123 Fashion Avenue
                                                <br />
                                                Suite 500
                                                <br />
                                                New York, NY 10001
                                            </address>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <h3 className="text-lg font-medium mb-4">Follow Us</h3>
                                    <div className="flex space-x-4">
                                        {['facebook', 'twitter', 'instagram', 'pinterest'].map(
                                            (social) => (
                                                <a
                                                    key={social}
                                                    href={`https://www.${social}.com`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="bg-gray-100 p-2 rounded-full hover:bg-primary/10 transition-colors"
                                                >
                                                    <img
                                                        src={`/placeholder.svg`}
                                                        alt={`${social} icon`}
                                                        className="w-5 h-5"
                                                    />
                                                </a>
                                            ),
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="md:col-span-2">
                                <div className="bg-white p-8 rounded-lg shadow-sm border">
                                    <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>

                                    {isSuccess ? (
                                        <div className="flex flex-col items-center justify-center py-8 text-center">
                                            <div className="bg-green-100 p-3 rounded-full mb-4">
                                                <CheckCircle className="h-10 w-10 text-green-600" />
                                            </div>
                                            <h3 className="text-xl font-semibold mb-2">
                                                Thank You!
                                            </h3>
                                            <p className="text-gray-600">
                                                Your message has been sent successfully. We'll get
                                                back to you soon.
                                            </p>
                                        </div>
                                    ) : (
                                        <Form {...form}>
                                            <form
                                                onSubmit={form.handleSubmit(onSubmit)}
                                                className="space-y-6"
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <FormField
                                                        control={form.control}
                                                        name="name"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Your Name</FormLabel>
                                                                <FormControl>
                                                                    <Input {...field} />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />

                                                    <FormField
                                                        control={form.control}
                                                        name="email"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Your Email</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type="email"
                                                                        {...field}
                                                                    />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>

                                                <FormField
                                                    control={form.control}
                                                    name="subject"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Subject</FormLabel>
                                                            <FormControl>
                                                                <Input {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="message"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Message</FormLabel>
                                                            <FormControl>
                                                                <Textarea rows={6} {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <Button
                                                    type="submit"
                                                    className="w-full md:w-auto"
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting ? (
                                                        <span className="flex items-center">
                                                            Sending...
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center">
                                                            Send Message{' '}
                                                            <Send className="ml-2 h-4 w-4" />
                                                        </span>
                                                    )}
                                                </Button>
                                            </form>
                                        </Form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Map Section */}
                <section className="py-8 pb-16">
                    <div className="container mx-auto px-4">
                        <div className="bg-gray-200 rounded-lg overflow-hidden h-96">
                            {/* This would be replaced with an actual map component */}
                            <div className="w-full h-full flex items-center justify-center">
                                <p className="text-gray-500">
                                    Map placeholder - integrate Google Maps or other map service
                                    here
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    );
};

export default ContactUs;
