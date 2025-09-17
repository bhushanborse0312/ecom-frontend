import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow container mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

                <div className="prose prose-gray max-w-none">
                    <p className="text-gray-600 mb-8">Last updated: April 12, 2025</p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">1. Introduction</h2>
                    <p>
                        At StyleFusion, we take your privacy seriously. This Privacy Policy explains
                        how we collect, use, disclose, and safeguard your information when you visit
                        our website or make a purchase. Please read this policy carefully to
                        understand our practices regarding your personal data and how we will treat
                        it.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">2. Information We Collect</h2>
                    <p>
                        We collect several types of information from and about users of our website,
                        including:
                    </p>
                    <ul className="list-disc pl-5 mb-4">
                        <li>
                            <strong>Personal Information:</strong> This includes your name, email
                            address, postal address, phone number, and payment information when you
                            create an account, place an order, or subscribe to our newsletter.
                        </li>
                        <li>
                            <strong>Usage Information:</strong> We collect information about how you
                            interact with our website, such as the pages you visit, the time and
                            date of your visits, the time spent on those pages, and the websites you
                            visited before and after visiting our site.
                        </li>
                        <li>
                            <strong>Device Information:</strong> We collect information about the
                            device you use to access our website, including the hardware model,
                            operating system, unique device identifiers, and mobile network
                            information.
                        </li>
                        <li>
                            <strong>Location Information:</strong> We may collect information about
                            your approximate location as determined by your IP address.
                        </li>
                    </ul>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">
                        3. How We Collect Information
                    </h2>
                    <p>We collect information in several ways:</p>
                    <ul className="list-disc pl-5 mb-4">
                        <li>
                            <strong>Directly from You:</strong> When you provide information to us
                            when creating an account, placing an order, contacting our customer
                            service, or subscribing to our newsletter.
                        </li>
                        <li>
                            <strong>Automatically:</strong> We collect certain information
                            automatically as you navigate through our website using cookies, web
                            beacons, and other tracking technologies.
                        </li>
                        <li>
                            <strong>From Third Parties:</strong> We may receive information about
                            you from third parties, such as social media platforms, payment
                            processors, and marketing partners.
                        </li>
                    </ul>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">
                        4. How We Use Your Information
                    </h2>
                    <p>We use the information we collect to:</p>
                    <ul className="list-disc pl-5 mb-4">
                        <li>Process and fulfill your orders and manage your account.</li>
                        <li>Provide customer service and respond to your inquiries.</li>
                        <li>Send you order confirmations, updates, and promotional messages.</li>
                        <li>Analyze website usage and improve our products and services.</li>
                        <li>
                            Personalize your experience and deliver content and product offerings
                            relevant to your interests.
                        </li>
                        <li>
                            Protect against, identify, and prevent fraud and other illegal
                            activities.
                        </li>
                        <li>Comply with our legal obligations.</li>
                    </ul>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">
                        5. How We Share Your Information
                    </h2>
                    <p>We may share your information with:</p>
                    <ul className="list-disc pl-5 mb-4">
                        <li>
                            <strong>Service Providers:</strong> We share information with service
                            providers who perform services on our behalf, such as payment
                            processing, data analysis, email delivery, hosting services, and
                            customer service.
                        </li>
                        <li>
                            <strong>Business Partners:</strong> We may share information with
                            business partners to offer you certain products, services, or
                            promotions.
                        </li>
                        <li>
                            <strong>Legal Requirements:</strong> We may disclose your information to
                            comply with applicable laws and regulations, to respond to a subpoena,
                            search warrant, or other lawful request for information we receive, or
                            to otherwise protect our rights.
                        </li>
                    </ul>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">
                        6. Cookies and Tracking Technologies
                    </h2>
                    <p>
                        We use cookies and similar tracking technologies to track activity on our
                        website and hold certain information. Cookies are files with a small amount
                        of data that may include an anonymous unique identifier. You can instruct
                        your browser to refuse all cookies or to indicate when a cookie is being
                        sent. However, if you do not accept cookies, you may not be able to use some
                        portions of our website.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">7. Your Privacy Rights</h2>
                    <p>
                        Depending on where you reside, you may have certain rights regarding your
                        personal information, such as:
                    </p>
                    <ul className="list-disc pl-5 mb-4">
                        <li>The right to access personal information we hold about you.</li>
                        <li>The right to request correction of inaccurate personal information.</li>
                        <li>The right to request deletion of your personal information.</li>
                        <li>The right to restrict processing of your personal information.</li>
                        <li>The right to data portability.</li>
                        <li>The right to object to the processing of your personal information.</li>
                    </ul>
                    <p>
                        To exercise any of these rights, please contact us using the information
                        provided in the "Contact Us" section below.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">8. Data Security</h2>
                    <p>
                        We have implemented appropriate technical and organizational measures to
                        protect the security of your personal information. However, please be aware
                        that no method of transmission over the internet or electronic storage is
                        100% secure, and we cannot guarantee the absolute security of your data.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">9. Children's Privacy</h2>
                    <p>
                        Our website is not intended for children under the age of 13. We do not
                        knowingly collect personal information from children under 13. If you are a
                        parent or guardian and you are aware that your child has provided us with
                        personal information, please contact us, and we will take steps to delete
                        that information.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">
                        10. Changes to This Privacy Policy
                    </h2>
                    <p>
                        We may update our Privacy Policy from time to time. We will notify you of
                        any changes by posting the new Privacy Policy on this page and updating the
                        "Last updated" date at the top. You are advised to review this Privacy
                        Policy periodically for any changes.
                    </p>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">11. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at:
                    </p>
                    <address className="not-italic">
                        StyleFusion Inc.
                        <br />
                        123 Fashion Avenue
                        <br />
                        Suite 500
                        <br />
                        New York, NY 10001
                        <br />
                        Email: privacy@stylefusion.com
                        <br />
                        Phone: +1 (800) 555-0123
                    </address>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PrivacyPolicy;
