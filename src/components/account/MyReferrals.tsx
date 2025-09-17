import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Share2, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const MyReferrals: React.FC = () => {
    const { toast } = useToast();
    // Mock referral data
    const [referralStats] = useState({
        invitesSent: 5,
        signUps: 2,
        pointsEarned: 200,
        referralCode: 'JANE25',
        referralLink: 'https://stylefusion.com/ref/JANE25',
    });

    const copyToClipboard = (text: string, type: 'link' | 'code') => {
        navigator.clipboard.writeText(text);
        toast({
            title: `${type === 'link' ? 'Referral Link' : 'Referral Code'} Copied!`,
            description: 'Ready to share with your friends.',
        });
    };

    const shareReferral = () => {
        // In a real app, this would open a native share dialog
        if (navigator.share) {
            navigator
                .share({
                    title: 'Join StyleFusion',
                    text: 'Check out StyleFusion! Use my referral code for a discount on your first purchase.',
                    url: referralStats.referralLink,
                })
                .catch(console.error);
        } else {
            copyToClipboard(referralStats.referralLink, 'link');
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Refer Friends & Earn Rewards</CardTitle>
                <CardDescription>
                    Share your referral code with friends and earn points when they sign up.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                    <div className="space-y-6">
                        <div className="bg-muted/50 p-6 rounded-lg text-center">
                            <h3 className="font-semibold mb-4">Your Referral Stats</h3>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <p className="text-3xl font-bold text-primary">
                                        {referralStats.invitesSent}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Invites Sent</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-primary">
                                        {referralStats.signUps}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Sign Ups</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-primary">
                                        {referralStats.pointsEarned}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Points Earned</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-2">How it Works</h3>
                            <ol className="ml-5 space-y-2 list-decimal">
                                <li>Share your unique referral code with friends & family</li>
                                <li>Friends sign up using your code and get 15% off</li>
                                <li>You earn 100 points for each friend who makes a purchase</li>
                                <li>Redeem your points for exclusive rewards</li>
                            </ol>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold mb-3">Your Referral Code</h3>
                            <div className="flex gap-2">
                                <Input
                                    value={referralStats.referralCode}
                                    readOnly
                                    className="font-mono text-lg"
                                />
                                <Button
                                    variant="outline"
                                    onClick={() =>
                                        copyToClipboard(referralStats.referralCode, 'code')
                                    }
                                >
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3">Your Referral Link</h3>
                            <div className="flex gap-2">
                                <Input value={referralStats.referralLink} readOnly />
                                <Button
                                    variant="outline"
                                    onClick={() =>
                                        copyToClipboard(referralStats.referralLink, 'link')
                                    }
                                >
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="flex gap-2 mt-4">
                                <Button onClick={shareReferral} className="flex-1">
                                    <Share2 className="mr-2 h-4 w-4" />
                                    Share Link
                                </Button>
                                <Button variant="outline" className="flex-1" asChild>
                                    <a
                                        href={referralStats.referralLink}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <ExternalLink className="mr-2 h-4 w-4" />
                                        Visit Link
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default MyReferrals;
