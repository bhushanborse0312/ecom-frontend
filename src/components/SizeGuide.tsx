import React from 'react';
import { Ruler } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

const SizeGuide = () => {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="ghost"
                    className="p-0 h-auto text-sm text-primary flex items-center gap-1.5 hover:text-primary/80 hover:bg-transparent"
                >
                    <Ruler size={14} />
                    Size Guide
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-96 p-0">
                <div className="p-5">
                    <h3 className="font-semibold text-lg mb-3">Size Chart</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-2 px-3 text-left font-medium">Size</th>
                                    <th className="py-2 px-3 text-left font-medium">Chest (in)</th>
                                    <th className="py-2 px-3 text-left font-medium">Waist (in)</th>
                                    <th className="py-2 px-3 text-left font-medium">Hip (in)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-200">
                                    <td className="py-2 px-3">S</td>
                                    <td className="py-2 px-3">36-38</td>
                                    <td className="py-2 px-3">28-30</td>
                                    <td className="py-2 px-3">36-38</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                    <td className="py-2 px-3">M</td>
                                    <td className="py-2 px-3">38-40</td>
                                    <td className="py-2 px-3">30-32</td>
                                    <td className="py-2 px-3">38-40</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                    <td className="py-2 px-3">L</td>
                                    <td className="py-2 px-3">40-42</td>
                                    <td className="py-2 px-3">32-34</td>
                                    <td className="py-2 px-3">40-42</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                    <td className="py-2 px-3">XL</td>
                                    <td className="py-2 px-3">42-44</td>
                                    <td className="py-2 px-3">34-36</td>
                                    <td className="py-2 px-3">42-44</td>
                                </tr>
                                <tr>
                                    <td className="py-2 px-3">XXL</td>
                                    <td className="py-2 px-3">44-46</td>
                                    <td className="py-2 px-3">36-38</td>
                                    <td className="py-2 px-3">44-46</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4 text-xs text-gray-500">
                        <p>These measurements are for reference only. Actual fit may vary.</p>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default SizeGuide;
