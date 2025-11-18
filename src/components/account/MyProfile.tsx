import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '@/hooks/use-toast';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';

// Schema for form validation
const profileSchema = z.object({
    fullName: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    email: z.string().email({ message: 'Please enter a valid email address' }),
    phone: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const MyProfile: React.FC = () => {
    const { toast } = useToast();
    const [isEditing, setIsEditing] = useState(false);

    // Mock user data - in real app, this would come from your auth context
    const mockUserData = {
        fullName: 'Jane Smith',
        email: 'jane.smith@example.com',
        phone: '(555) 123-4567',
        avatarUrl: '',
    };

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            fullName: mockUserData.fullName,
            email: mockUserData.email,
            phone: mockUserData.phone,
        },
    });

    const onSubmit = (data: ProfileFormValues) => {
        // In a real app, this would update the user's profile in your backend
        console.log('Profile updated:', data);

        toast({
            title: 'Profile Updated',
            description: 'Your profile information has been updated successfully.',
        });

        setIsEditing(false);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>My Profile</span>
                    {!isEditing ? (
                        <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
                    ) : (
                        <Button variant="ghost" onClick={() => setIsEditing(false)}>
                            Cancel
                        </Button>
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Avatar className="h-24 w-24">
                            <AvatarImage src={mockUserData.avatarUrl} alt={mockUserData.fullName} />
                            <AvatarFallback className="text-xl">
                                {mockUserData.fullName
                                    .split(' ')
                                    .map((n) => n[0])
                                    .join('')}
                            </AvatarFallback>
                        </Avatar>
                        {isEditing && (
                            <Button variant="outline" size="sm">
                                Change Avatar
                            </Button>
                        )}
                    </div>

                    {isEditing ? (
                        <Form {...form}>
                            <form
                                onSubmit={form.handleSubmit(onSubmit)}
                                className="space-y-4 flex-1"
                            >
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name</FormLabel>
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
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone Number</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="pt-4 flex justify-end space-x-2">
                                    <Button type="submit">Save Changes</Button>
                                </div>
                            </form>
                        </Form>
                    ) : (
                        <div className="space-y-4 flex-1">
                            <div>
                                <Label className="text-muted-foreground">Full Name</Label>
                                <p className="text-lg">{mockUserData.fullName}</p>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Email Address</Label>
                                <p className="text-lg">{mockUserData.email}</p>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Phone Number</Label>
                                <p className="text-lg">{mockUserData.phone || 'Not provided'}</p>
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default MyProfile;
