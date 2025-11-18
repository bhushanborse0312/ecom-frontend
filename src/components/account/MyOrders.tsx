import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Eye, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// Mock order data
const mockOrders = [
    {
        id: 'ORD-2023-7845',
        date: 'April 10, 2025',
        total: '$128.75',
        status: 'Delivered',
        items: 3,
    },
    {
        id: 'ORD-2023-6543',
        date: 'March 25, 2025',
        total: '$87.50',
        status: 'Processing',
        items: 2,
    },
    {
        id: 'ORD-2023-5421',
        date: 'March 15, 2025',
        total: '$210.99',
        status: 'Shipped',
        items: 4,
    },
    {
        id: 'ORD-2023-4398',
        date: 'February 28, 2025',
        total: '$45.00',
        status: 'Delivered',
        items: 1,
    },
];

const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
        case 'delivered':
            return 'bg-green-500';
        case 'processing':
            return 'bg-blue-500';
        case 'shipped':
            return 'bg-yellow-500';
        case 'cancelled':
            return 'bg-red-500';
        default:
            return 'bg-gray-500';
    }
};

const MyOrders: React.FC = () => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Orders</CardTitle>
            </CardHeader>
            <CardContent>
                {mockOrders.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground mb-4">
                            You haven't placed any orders yet.
                        </p>
                        <Button>Start Shopping</Button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Order ID</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Items</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mockOrders.map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">{order.id}</TableCell>
                                        <TableCell>{order.date}</TableCell>
                                        <TableCell>{order.items}</TableCell>
                                        <TableCell>{order.total}</TableCell>
                                        <TableCell>
                                            <Badge className={getStatusColor(order.status)}>
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="outline" size="sm">
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    View
                                                </Button>
                                                <Button variant="outline" size="sm">
                                                    <FileText className="mr-2 h-4 w-4" />
                                                    Invoice
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default MyOrders;
