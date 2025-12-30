import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Star, ShoppingCart } from 'lucide-react';

interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    image: string;
    compliance: string[];
    nsn?: string;
}

const products: Product[] = [
    {
        id: '1',
        name: 'Ergonomic Mesh Task Chair - High Back',
        category: 'Office Furniture',
        price: 349.00,
        image: 'https://images.unsplash.com/photo-1757194455393-8e3134d4ce19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcmdvbm9taWMlMjBvZmZpY2UlMjBjaGFpciUyMGJsYWNrJTIwbWVzaHxlbnwxfHx8fDE3NjcxMjUxMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        compliance: ['TAA', 'GSA Schedule'],
        nsn: '7110-01-555-1234'
    },
    {
        id: '2',
        name: 'Executive Conference Table (12ft)',
        category: 'Office Furniture',
        price: 2499.00,
        image: 'https://images.unsplash.com/photo-1758711516684-e7a87556015e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25mZXJlbmNlJTIwdGFibGUlMjBvZmZpY2V8ZW58MXx8fHwxNzY3MTI1MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        compliance: ['Made in USA', 'TAA'],
        nsn: '7110-00-123-4567'
    },
    {
        id: '3',
        name: 'High-Security Paper Shredder (P-4)',
        category: 'Office Equipment',
        price: 425.00,
        image: 'https://images.unsplash.com/photo-1628297167427-597e677e4a41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBwYXBlciUyMHNocmVkZGVyfGVufDF8fHx8MTc2NzEyNTEwMHww&ixlib=rb-4.1.0&q=80&w=1080',
        compliance: ['TAA', 'Energy Star'],
        nsn: '7490-01-444-5555'
    },
    {
        id: '4',
        name: 'Steel Vertical Filing Cabinet (4-Drawer)',
        category: 'Storage Solutions',
        price: 289.00,
        image: 'https://images.unsplash.com/photo-1707185792575-5c4afd1ff186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBmaWxpbmclMjBjYWJpbmV0JTIwc3RlZWx8ZW58MXx8fHwxNzY3MTI1MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        compliance: ['Made in USA', 'GSA Schedule'],
        nsn: '7110-01-999-8888'
    }
];

export const ProductGrid = () => {
    return (
        <section className="py-16 bg-slate-50" id="catalog">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Office Supplies & Furniture</h2>
                        <p className="text-slate-500">Popular items available for immediate delivery via GSA Advantage!</p>
                    </div>
                    <Button variant="outline" className="hidden md:flex">View Full Catalog</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <Card key={product.id} className="bg-white border-slate-200 rounded-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
                            <div className="h-48 overflow-hidden relative">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
                                    {product.compliance.map(tag => (
                                        <Badge key={tag} className="bg-slate-900/90 hover:bg-slate-900 text-[10px] rounded-sm backdrop-blur-sm">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                            <CardHeader className="p-4 pb-2">
                                <div className="flex justify-between items-start">
                                    <p className="text-xs font-semibold text-red-600 uppercase tracking-wide">{product.category}</p>
                                    {product.nsn && <p className="text-[10px] text-slate-400 font-mono">NSN: {product.nsn}</p>}
                                </div>
                                <h3 className="font-bold text-slate-900 line-clamp-2 leading-tight min-h-[2.5rem]">{product.name}</h3>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                                <div className="flex items-center gap-1 mb-2">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                    ))}
                                    <span className="text-xs text-slate-400 ml-1">(5.0)</span>
                                </div>
                                <div className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</div>
                            </CardContent>
                            <CardFooter className="p-4 pt-0">
                                <Button className="w-full bg-slate-900 hover:bg-slate-800 rounded-sm">
                                    <ShoppingCart className="w-4 h-4 mr-2" />
                                    Add to Quote
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
                 <div className="mt-8 md:hidden">
                    <Button variant="outline" className="w-full">View Full Catalog</Button>
                </div>
            </div>
        </section>
    );
};
