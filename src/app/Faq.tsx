import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Which email platforms are supported?",
    answer: "Currently, inboxAssist supports Gmail and Outlook accounts. Support for other providers is planned for the near future."
  },
  {
    question: "How do I interact with inboxAssist?",
    answer: "You interact with inboxAssist through a simple chat interface on Telegram. No new app to install — just chat like you would with a friend. We're exploring support for other platforms as well."
  },
  {
    question: "Do I need to share my email login?",
    answer: "No — you connect your Gmail or Outlook account securely using OAuth. We never see or store your login credentials."
  },
  {
    question: "Is my data private and secure?",
    answer: "Yes. We use industry-standard encryption and only access your email with your permission. You can disconnect at any time."
  },
  {
    question: "Can I try it for free?",
    answer: "Yes — early users get 20 free credits to experience inboxAssist before committing to anything."
  }
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Answers to the most common questions about inboxAssist.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl bg-white shadow-sm transition-all duration-200"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full text-left px-6 py-5 flex justify-between items-center hover:bg-gray-50"
              >
                <span className="text-lg font-medium text-gray-900">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-700 text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
