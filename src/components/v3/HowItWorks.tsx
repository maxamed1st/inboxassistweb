import React from 'react';
import { MessageSquare, MousePointer, PenTool, Send } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: MessageSquare,
        title: "Get Smart Summaries",
        description: "Summary of a new email with all key details is delivered to your preferred chat.",
        color: "violet"
    },
    {
        number: "02",
        icon: MousePointer,
        title: "You're In Control",
        description: "You decide how you want to proceed. Categorize, respond or just leave it be.",
        color: "blue"
    },
    {
        number: "03",
        icon: PenTool,
        title: "AI Drafts Your Reply",
        description: "If you decide to reply, inboxAssist follows your lead and sends you a draft based on your message and the email.",
        color: "indigo"
    },
    {
        number: "04",
        icon: Send,
        title: "Review & Send",
        description: "You can approve the draft and it's sent. You can also edit it with a simple message.",
        color: "purple"
    }
];

const colorMap = {
    violet: { bg: "bg-orange-100", text: "text-orange-600", gradient: "from-orange-500 to-orange-600" },
    blue: { bg: "bg-pink-100", text: "text-pink-600", gradient: "from-pink-500 to-pink-600" },
    indigo: { bg: "bg-orange-100", text: "text-orange-600", gradient: "from-orange-500 to-orange-600" },
    purple: { bg: "bg-pink-100", text: "text-pink-600", gradient: "from-pink-500 to-pink-600" }
};

export default function HowItWorksSection() {
    return (
        <section id="how-it-works" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-1/4 -left-48 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50" />
                <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16 md:mb-20">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        How It Works
                    </h2>
                    <p className="text-lg text-slate-500 max-w-xl mx-auto">
                        Four simple steps to transform your email workflow
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => {
                      const colors = colorMap[step.color as keyof typeof colorMap];
                      return (
                        <div
                            key={index}
                            className="relative"
                        >
                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-slate-200 to-transparent" />
                            )}

                            <div className="relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 h-full">
                                {/* Step Number */}
                                <span className="absolute -top-3 -right-3 text-6xl font-bold text-slate-100 select-none">
                                    {step.number}
                                </span>

                                <div className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center mb-6 relative z-10`}>
                                    <step.icon className={`w-8 h-8 ${colors.text}`} />
                                </div>

                                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                                    {step.title}
                                </h3>

                                <p className="text-slate-500 leading-relaxed">
                                    {step.description}
                                    </p>
                                    </div>
                                    </div>
                                    )})}
                                    </div>
            </div>
        </section>
    );
}
