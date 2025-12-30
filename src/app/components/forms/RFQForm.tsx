import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

type FormData = {
    firstName: string;
    lastName: string;
    agency: string;
    email: string;
    phone: string;
    details: string;
};

export const RFQForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

    const onSubmit = (data: FormData) => {
        console.log("RFQ Submitted:", data);
        toast.success("Quote request submitted successfully. A government specialist will contact you shortly.");
        reset();
    };

    return (
        <section className="py-16 bg-white" id="contact">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Request a Custom Quote</h2>
                        <p className="text-lg text-slate-600 mb-8">
                            Need a bulk order or a specialized kit? Our team understands federal procurement cycles and requirements. 
                            We accept Purchase Cards (GPC) and Purchase Orders.
                        </p>
                        
                        <div className="space-y-6">
                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                                    <span className="text-red-600 font-bold">1</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Dedicated Account Manager</h4>
                                    <p className="text-slate-500 text-sm">Every agency gets a dedicated point of contact.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                                    <span className="text-red-600 font-bold">2</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Fast Compliance Verification</h4>
                                    <p className="text-slate-500 text-sm">We ensure TAA/Berry compliance for all items.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                                    <span className="text-red-600 font-bold">3</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">Net 30 Terms Available</h4>
                                    <p className="text-slate-500 text-sm">Approved federal agencies qualify for standard terms.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Card className="border-t-4 border-t-red-600 shadow-xl rounded-sm">
                        <CardHeader>
                            <CardTitle className="text-xl text-slate-900">Start Your Procurement</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <Input 
                                            placeholder="First Name" 
                                            {...register("firstName", { required: true })}
                                            className="bg-slate-50 border-slate-200"
                                        />
                                        {errors.firstName && <span className="text-red-500 text-xs">Required</span>}
                                    </div>
                                    <div className="space-y-1">
                                        <Input 
                                            placeholder="Last Name" 
                                            {...register("lastName", { required: true })}
                                            className="bg-slate-50 border-slate-200"
                                        />
                                        {errors.lastName && <span className="text-red-500 text-xs">Required</span>}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <Input 
                                        placeholder="Agency / Department" 
                                        {...register("agency", { required: true })}
                                        className="bg-slate-50 border-slate-200"
                                    />
                                    {errors.agency && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                                <div className="space-y-1">
                                    <Input 
                                        type="email"
                                        placeholder="Official Government Email (.gov / .mil)" 
                                        {...register("email", { required: true })}
                                        className="bg-slate-50 border-slate-200"
                                    />
                                    {errors.email && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                                <div className="space-y-1">
                                    <Input 
                                        placeholder="Phone Number" 
                                        {...register("phone")}
                                        className="bg-slate-50 border-slate-200"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Textarea 
                                        placeholder="Tell us about your requirements (Quantity, Delivery Date, NSNs)..." 
                                        {...register("details", { required: true })}
                                        className="bg-slate-50 border-slate-200 min-h-[100px]"
                                    />
                                    {errors.details && <span className="text-red-500 text-xs">Required</span>}
                                </div>
                                <Button type="submit" className="w-full bg-red-700 hover:bg-red-800 text-white rounded-sm h-11 font-semibold">
                                    Submit Request
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
};
