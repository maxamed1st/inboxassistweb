import React, { useEffect, useState } from 'react';
import { Check, Sparkles } from "lucide-react";
import { Button } from '../ui/button';

export default function HeroSection() {
    const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.plausible) window.plausible("Trial CTA");
    }
  };

  function handleCTA() {
    if (window.plausible) window.plausible(`CTA hero`);
    window.open("https://t.me/inboxassistbot", "_self");
  }

  const targets = ["Business Owners", "Consultants", "Founders"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIndex( prev => prev === 2 ? 0 : prev + 1), 2000);
    return () => clearInterval(interval);
  })
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-pink-50" />
            
            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.015]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }} />

            {/* Floating Orbs */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <div>
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100/80 backdrop-blur-sm mb-8">
                        <Sparkles className="w-4 h-4 text-pink-600" />
                        <span className="text-sm font-medium text-pink-700">AI-Powered Email Assistant</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-old text-slate-900 leading-tight tracking-tight mb-12">
                        Email assistant for
                        <br />
                        <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                            {
                                targets.map( (v, i) =>
                                <span key={i} className={`${i === index ? "inline" : "hidden"}`}>
                                {v}
                                </span>)
                            }
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-16 leading-relaxed">
                        Manage your entire email workflow from your preferred chat platform.
                        Get summaries in chat. Draft replies with AI. Retain full control over tone and content.
                        Organize your inbox exactly how you want.
                    </p>

                    <Button
                        onClick={handleCTA}
                        className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-12 py-7 text-lg cursor-pointer rounded-full font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
                        >
                        Get Your Free Trial
                    </Button>

                    <p className="flex gap-2 items-center justify-center mt-6 text-sm text-slate-500">
                        No credit card required
                        <Check className='text-green-500 w-5 h-5' />
                    </p>
                </div>
            </div>
        </section>
    );
}
