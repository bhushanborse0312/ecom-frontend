import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Package, MapPin, Share } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MyProfile from '@/components/account/MyProfile';
import MyOrders from '@/components/account/MyOrders';
import MyAddresses from '@/components/account/MyAddresses';
import MyReferrals from '@/components/account/MyReferrals';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const MyAccount: React.FC = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const { toast } = useToast();
    const navigate = useNavigate();

    // In a real app, you would check if the user is logged in
    // and redirect to login if not
    const isLoggedIn = true; // Mock login state

    if (!isLoggedIn) {
        // Redirect to login in a real implementation
        toast({
            title: 'Not authenticated',
            description: 'Please login to access your account',
            variant: 'destructive',
        });
        navigate('/');
        return null;
    }

    return (
        <>
            <Navbar />
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <h1 className="text-3xl font-bold mb-8">My Account</h1>

                <Tabs
                    defaultValue="profile"
                    value={activeTab}
                    onValueChange={setActiveTab}
                    className="w-full"
                >
                    <TabsList className="grid grid-cols-4 mb-8">
                        <TabsTrigger value="profile" className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span className="hidden sm:inline">My Profile</span>
                        </TabsTrigger>
                        <TabsTrigger value="orders" className="flex items-center gap-2">
                            <Package className="h-4 w-4" />
                            <span className="hidden sm:inline">My Orders</span>
                        </TabsTrigger>
                        <TabsTrigger value="addresses" className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span className="hidden sm:inline">My Addresses</span>
                        </TabsTrigger>
                        <TabsTrigger value="referrals" className="flex items-center gap-2">
                            <Share className="h-4 w-4" />
                            <span className="hidden sm:inline">Referrals</span>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="profile">
                        <MyProfile />
                    </TabsContent>

                    <TabsContent value="orders">
                        <MyOrders />
                    </TabsContent>

                    <TabsContent value="addresses">
                        <MyAddresses />
                    </TabsContent>

                    <TabsContent value="referrals">
                        <MyReferrals />
                    </TabsContent>
                </Tabs>
            </div>
            <Footer />
        </>
    );
};

export default MyAccount;
