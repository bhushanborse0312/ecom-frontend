import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Edit, Trash2, Home, Building, MapPin } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    // DialogTrigger,
} from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';

// Form schema for address validation
const addressSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    street: z.string().min(5, { message: 'Street address is required' }),
    city: z.string().min(2, { message: 'City is required' }),
    state: z.string().min(2, { message: 'State is required' }),
    zipCode: z.string().min(5, { message: 'Valid ZIP code is required' }),
    isDefault: z.boolean().optional(),
    type: z.enum(['home', 'work', 'other']),
});

type Address = z.infer<typeof addressSchema>;

// Mock addresses data
const mockAddresses: Address[] = [
    {
        name: 'Home Address',
        street: '123 Main Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105',
        isDefault: true,
        type: 'home',
    },
    {
        name: 'Work Address',
        street: '456 Market Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94103',
        isDefault: false,
        type: 'work',
    },
];

const MyAddresses: React.FC = () => {
    const { toast } = useToast();
    const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);

    const form = useForm<Address>({
        resolver: zodResolver(addressSchema),
        defaultValues: {
            name: '',
            street: '',
            city: '',
            state: '',
            zipCode: '',
            isDefault: false,
            type: 'home',
        },
    });

    const handleAddAddress = () => {
        setEditingAddress(null);
        form.reset({
            name: '',
            street: '',
            city: '',
            state: '',
            zipCode: '',
            isDefault: false,
            type: 'home',
        });
        setIsDialogOpen(true);
    };

    const handleEditAddress = (address: Address) => {
        setEditingAddress(address);
        form.reset(address);
        setIsDialogOpen(true);
    };

    const handleDeleteAddress = (address: Address) => {
        // In a real app, this would make an API call
        setAddresses(addresses.filter((a) => a.name !== address.name));

        toast({
            title: 'Address Deleted',
            description: 'The address has been removed from your account.',
        });
    };

    const onSubmit = (data: Address) => {
        // In a real app, this would make an API call

        // If this is set as default, remove default from other addresses
        if (data.isDefault) {
            setAddresses(
                addresses.map((addr) => ({
                    ...addr,
                    isDefault: false,
                })),
            );
        }

        if (editingAddress) {
            // Update existing address
            setAddresses(
                addresses.map((addr) => (addr.name === editingAddress.name ? data : addr)),
            );

            toast({
                title: 'Address Updated',
                description: 'Your address has been updated successfully.',
            });
        } else {
            // Add new address
            setAddresses([...addresses, data]);

            toast({
                title: 'Address Added',
                description: 'Your new address has been added successfully.',
            });
        }

        setIsDialogOpen(false);
    };

    const getAddressIcon = (type: string) => {
        switch (type) {
            case 'home':
                return <Home className="h-5 w-5" />;
            case 'work':
                return <Building className="h-5 w-5" />;
            default:
                return <MapPin className="h-5 w-5" />;
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>My Addresses</span>
                    <Button onClick={handleAddAddress}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add New Address
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent>
                {addresses.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground mb-4">
                            You don't have any saved addresses yet.
                        </p>
                        <Button onClick={handleAddAddress}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Address
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {addresses.map((address, index) => (
                            <div key={index} className="border rounded-lg p-4 relative">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        {getAddressIcon(address.type)}
                                        <h3 className="font-semibold">{address.name}</h3>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleEditAddress(address)}
                                            className="h-8 w-8 p-0"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDeleteAddress(address)}
                                            className="h-8 w-8 p-0"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>

                                <div className="text-sm space-y-1">
                                    <p>{address.street}</p>
                                    <p>
                                        {address.city}, {address.state} {address.zipCode}
                                    </p>
                                </div>

                                {address.isDefault && (
                                    <div className="absolute top-2 right-2">
                                        <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                                            Default
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>
                                {editingAddress ? 'Edit Address' : 'Add New Address'}
                            </DialogTitle>
                        </DialogHeader>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Address Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Home, Work, etc." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="street"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Street Address</FormLabel>
                                            <FormControl>
                                                <Input placeholder="123 Main St" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="city"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>City</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="City" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="state"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>State</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="State" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="zipCode"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>ZIP Code</FormLabel>
                                            <FormControl>
                                                <Input placeholder="12345" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="type"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Address Type</FormLabel>
                                            <FormControl>
                                                <select
                                                    className="w-full border border-input bg-background px-3 py-2 rounded-md"
                                                    {...field}
                                                >
                                                    <option value="home">Home</option>
                                                    <option value="work">Work</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="isDefault"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4">
                                            <FormControl>
                                                <input
                                                    type="checkbox"
                                                    className="h-4 w-4"
                                                    checked={field.value}
                                                    onChange={field.onChange}
                                                />
                                            </FormControl>
                                            <div className="space-y-1 leading-none">
                                                <FormLabel>Set as default address</FormLabel>
                                            </div>
                                        </FormItem>
                                    )}
                                />

                                <div className="flex justify-end gap-2 pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setIsDialogOpen(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button type="submit">
                                        {editingAddress ? 'Update Address' : 'Add Address'}
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </DialogContent>
                </Dialog>
            </CardContent>
        </Card>
    );
};

export default MyAddresses;
