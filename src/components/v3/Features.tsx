import React from 'react';
import { Zap, Heart, Inbox, Shield } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Save Time With Actionable Summaries",
        description: "Get quick, actionable summaries delivered to your preferred chat.",
        gradient: "from-amber-500 to-orange-500"
    },
    {
        icon: Heart,
        title: "Write Emails Without Effort",
        description: "Maintain relationships without the mental overhead of drafting every reply. AI-powered drafts, ready in seconds.",
        gradient: "from-rose-500 to-pink-500"
    },
    {
        icon: Inbox,
        title: "Organize on Your Own Terms",
        description: "Spend less time on managing clutter and more on what matters. Inbox zero, your way.",
        gradient: "from-violet-500 to-purple-500"
    },
    {
        icon: Shield,
        title: "Automate Without Losing Control",
        description: "You decide when to reply or organize. The assistant does the grunt work while you stay in control.",
        gradient: "from-blue-500 to-cyan-500"
    }
];

export default function FeaturesSection() {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.plausible) window.plausible("Control CTA");
    }
  };
    return (
        <section id="features" className="py-24 md:py-32 bg-white relative">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16 md:mb-20">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Useful Features
                    </h2>
                    <p className="text-lg text-slate-500">
                        Save time and keep control
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl" 
                                 style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }} />
                            
                            <div className="relative p-8 md:p-10 rounded-3xl border border-slate-100 hover:border-slate-200 bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-500">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}
                                     style={{ boxShadow: `0 8px 32px -8px rgba(0,0,0,0.2)` }}>
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                
                                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                                    {feature.title}
                                </h3>
                                
                                <p className="text-slate-500 leading-relaxed">
                                    {feature.description}
                                    </p>
                                    </div>
                                    </div>
                                    ))}
                                    </div>

                                    <div className="text-center mt-16">
                    <button 
                        onClick={scrollToPricing}
                        className="inline-flex items-center gap-2 px-8 py-4 cursor-pointer bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/20 hover:scale-105"
                    >
                        Take Back Control
                    </button>
                    </div>
            </div>
        </section>
    );
}
