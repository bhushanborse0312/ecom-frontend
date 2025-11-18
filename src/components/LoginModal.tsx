import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
    const [isLoginView, setIsLoginView] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // This is a mock authentication - in a real app, you would integrate with a backend
        if (isLoginView) {
            // Login logic
            toast({
                title: 'Login Successful',
                description: 'Welcome back!',
            });
        } else {
            // Register logic
            toast({
                title: 'Registration Successful',
                description: 'Your account has been created. Please log in.',
            });
            setIsLoginView(true);
        }

        // Reset form
        setEmail('');
        setPassword('');
        setName('');
        onClose();
    };

    const toggleView = () => {
        setIsLoginView(!isLoginView);
        setEmail('');
        setPassword('');
        setName('');
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {isLoginView ? 'Login to Your Account' : 'Create an Account'}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    {!isLoginView && (
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                required={!isLoginView}
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    {isLoginView && (
                        <div className="text-sm">
                            <a href="#" className="text-primary hover:underline">
                                Forgot password?
                            </a>
                        </div>
                    )}

                    <div className="pt-4">
                        <Button type="submit" className="w-full">
                            {isLoginView ? 'Login' : 'Create Account'}
                        </Button>
                    </div>

                    <div className="text-center text-sm">
                        <span>
                            {isLoginView ? "Don't have an account? " : 'Already have an account? '}
                            <Button variant="link" className="p-0" onClick={toggleView}>
                                {isLoginView ? 'Sign up' : 'Login'}
                            </Button>
                        </span>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default LoginModal;
