import React from 'react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Which email platforms do you support?",
        answer: "Outlook for now and we are currently working on supporting Gmail and Yahoo Email."
    },
    {
        question: "Where can I chat with Inboxassist?",
        answer: "Telegram currently. We're actively looking to support other platforms. Suggest to us your favourite: suggestions@inboxassist.me"
    },
    {
        question: "Is my data private and secure?",
        answer: "Yes! Your emails are encrypted end-to-end with industry-standard encryption."
    },
    {
        question: "Can I cancel anytime?",
        answer: "Yes! There is no notice period."
    }
];

export default function FAQSection() {
    return (
        <section id="faq" className="py-24 md:py-32 bg-slate-50 relative">
            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        FAQ
                    </h2>
                    <p className="text-lg text-slate-500">
                        Frequently asked questions
                    </p>
                </div>

                <div>
                    <Accordion
                        defaultValue={faqs.map((_, i) => `item-${i}`)}
                        type="multiple"
                        className="space-y-4"
                    >
                        {faqs.map((faq, index) => (
                            <AccordionItem 
                                key={index} 
                                value={`item-${index}`}
                                className="bg-white rounded-2xl border border-slate-100 px-6 shadow-sm hover:shadow-md transition-shadow duration-300 data-[state=open]:shadow-lg"
                            >
                                <AccordionTrigger className="text-left text-slate-900 font-medium py-5 cursor-pointer hover:no-underline">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-slate-500 pb-5 leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
