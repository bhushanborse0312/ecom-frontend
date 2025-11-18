import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const TermsOfService = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow container mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>

                <div className="prose prose-gray max-w-none">
                    <p className="text-gray-600 mb-8">Last updated: April 12, 2025</p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">1. Introduction</h2>
                    <p>
                        Welcome to StyleFusion. These Terms of Service govern your use of our
                        website and the services we offer. By accessing or using our website, you
                        agree to be bound by these Terms.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">2. Definitions</h2>
                    <p>
                        "StyleFusion," "we," "us," and "our" refer to StyleFusion Inc. "Website"
                        refers to stylefusion.com and all related subdomains. "Services" refers to
                        all products, services, content, features, technologies, or functions
                        offered by StyleFusion. "User," "you," and "your" refer to the person
                        accessing or using our Services.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">3. Account Registration</h2>
                    <p>
                        To access certain features of our website, you may need to create an
                        account. You are responsible for maintaining the confidentiality of your
                        account credentials and for all activities that occur under your account.
                        You agree to provide accurate and complete information when creating an
                        account and to update your information to keep it accurate and current.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">
                        4. Product Information and Pricing
                    </h2>
                    <p>
                        We strive to provide accurate product descriptions and pricing information.
                        However, we do not warrant that product descriptions, pricing, or other
                        content on our website is accurate, complete, reliable, current, or
                        error-free. In the event of a pricing error, we reserve the right to cancel
                        any orders placed for products that were incorrectly priced.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">5. Orders and Payments</h2>
                    <p>
                        When you place an order through our website, you are making an offer to
                        purchase the products you have selected. We reserve the right to accept or
                        decline your order for any reason. After placing an order, you will receive
                        an email confirmation with your order details.
                    </p>
                    <p>
                        Payment must be made at the time of placing your order. We accept various
                        payment methods as indicated on our website. By providing payment
                        information, you represent and warrant that you have the legal right to use
                        the payment method you have selected.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">6. Shipping and Delivery</h2>
                    <p>
                        We ship to the addresses provided by customers during the checkout process.
                        Shipping times and costs vary depending on the destination and shipping
                        method selected. We are not responsible for delays caused by customs,
                        weather conditions, or other factors beyond our control.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">7. Returns and Refunds</h2>
                    <p>
                        Our return policy allows you to return eligible items within 30 days of
                        delivery. Items must be unused, unwashed, and in their original packaging
                        with all tags attached. Please refer to our Returns Policy page for detailed
                        information on how to initiate a return and our refund process.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">8. Intellectual Property</h2>
                    <p>
                        All content on our website, including text, graphics, logos, images, audio
                        clips, digital downloads, and data compilations, is the property of
                        StyleFusion or its content suppliers and is protected by international
                        copyright laws. You may not reproduce, distribute, display, or create
                        derivative works from any content on our website without our express written
                        permission.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">9. Limitation of Liability</h2>
                    <p>
                        To the fullest extent permitted by law, StyleFusion shall not be liable for
                        any indirect, incidental, special, consequential, or punitive damages, or
                        any loss of profits or revenues, whether incurred directly or indirectly, or
                        any loss of data, use, goodwill, or other intangible losses, resulting from:
                    </p>
                    <ul className="list-disc pl-5 mb-4">
                        <li>
                            Your access to or use of or inability to access or use our Services;
                        </li>
                        <li>Any conduct or content of any third party on our website;</li>
                        <li>Any content obtained from our website; or</li>
                        <li>
                            Unauthorized access, use, or alteration of your transmissions or
                            content.
                        </li>
                    </ul>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">10. Governing Law</h2>
                    <p>
                        These Terms shall be governed by and construed in accordance with the laws
                        of the State of New York, without regard to its conflict of law provisions.
                        Any legal action or proceeding arising out of or relating to these Terms
                        shall be brought exclusively in the federal or state courts located in New
                        York, New York, and you consent to the personal jurisdiction of such courts.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">11. Changes to Terms</h2>
                    <p>
                        We reserve the right to modify these Terms at any time. Any changes will be
                        effective immediately upon posting the updated Terms on our website. Your
                        continued use of our website after any such changes constitutes your
                        acceptance of the new Terms.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">12. Contact Information</h2>
                    <p>If you have any questions about these Terms, please contact us at:</p>
                    <address className="not-italic">
                        StyleFusion Inc.
                        <br />
                        123 Fashion Avenue
                        <br />
                        Suite 500
                        <br />
                        New York, NY 10001
                        <br />
                        Email: legal@stylefusion.com
                        <br />
                        Phone: +1 (800) 555-0123
                    </address>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default TermsOfService;
