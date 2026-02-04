import React from 'react';
import { Check } from "lucide-react";
import { Button } from '@/components/ui/button';

const features = [
    "Summaries to chat",
    "AI-powered drafts",
    "Inbox zero your way",
    "7-day trial",
    "Cancel anytime"
];

export default function PricingSection() {
    function handleCTA() {
      if (window.plausible) window.plausible(`CTA pricing`);
      window.open("https://t.me/inboxassistbot", "_self");
    }

    return (
        <section id="pricing" className="py-24 md:py-32 bg-white relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-pink-50/30 to-white" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Simple Pricing
                    </h2>
                    <p className="text-lg text-slate-500">
                        One plan, everything included
                    </p>
                </div>

                <div className="relative max-w-md mx-auto">
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-pink-600 rounded-[2rem] blur-lg opacity-20" />
                    
                    <div className="relative bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                        <div className="p-8 md:p-10">
                            {/* Price */}
                            <div className="text-center mb-8">
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-5xl md:text-6xl font-bold text-slate-900">$12<span className='text-lg'>.99</span></span>
                                    <span className="text-slate-500 text-lg">/month</span>
                                </div>
                            </div>

                            {/* Features */}
                            <ul className="space-y-4 mb-8">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                            <Check className="w-3 h-3 text-green-600" />
                                        </div>
                                        <span className="text-slate-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Tagline */}
                            <p className="text-center text-sm text-slate-400 mb-2 italic">
                                Built for busy professionals
                            </p>

                            {/* CTA */}
                            <Button
                              onClick={handleCTA}
                              className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-12 py-7 text-lg cursor-pointer rounded-full font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
                        >
                              Get Started Now
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
