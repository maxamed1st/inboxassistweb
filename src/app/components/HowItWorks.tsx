import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Edit3, Send } from "lucide-react";

const steps = [
  {
    icon: Mail,
    title: "Get Smart Summaries",
    description:
      "Summary of a new email with all key details is delivered to your preferred chat.",
    color: "orange",
  },
  {
    icon: MessageSquare,
    title: "You're In Control",
    description:
      "You decide how you want to proceed. Categorize, respond or just leave it be.",
    color: "pink",
  },
  {
    icon: Edit3,
    title: "AI Drafts Your Reply",
    description:
      "Inboxassist follows your lead. If you decide to reply, it sends you a draft based on your message and the email.",
    color: "purple",
  },
  {
    icon: Send,
    title: "Review & Send",
    description:
      "You can approve the draft and it's sent. You can also edit it with a simple message.",
    color: "amber",
  },
];

const colorMap = {
  orange: {
    bg: "from-orange-500/20 to-amber-500/20",
    icon: "text-orange-400",
    glow: "bg-orange-500/20",
  },
  pink: {
    bg: "from-pink-500/20 to-rose-500/20",
    icon: "text-pink-400",
    glow: "bg-pink-500/20",
  },
  purple: {
    bg: "from-purple-500/20 to-fuchsia-500/20",
    icon: "text-purple-400",
    glow: "bg-purple-500/20",
  },
  amber: {
    bg: "from-amber-500/20 to-orange-500/20",
    icon: "text-amber-400",
    glow: "bg-amber-500/20",
  },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 lg:py-48">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-32"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Four simple steps to transform your email workflow
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-48">
          {steps.map((step, index) => {
            const colors = colorMap[step.color as keyof typeof colorMap];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  {/* Number & Content */}
                  <div className={isEven ? "" : "lg:order-2"}>
                    <div className="space-y-6">
                      {/* Step Number */}
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="inline-flex items-center gap-4"
                      >
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.bg} backdrop-blur-sm border border-white/5 flex items-center justify-center`}
                        >
                          <span className={`text-3xl font-bold ${colors.icon}`}>
                            {index + 1}
                          </span>
                        </div>
                      </motion.div>

                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 leading-tight">
                        {step.title}
                      </h3>

                      <p className="text-xl text-gray-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Icon Visual */}
                  <div className={isEven ? "" : "lg:order-1"}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="relative"
                    >
                      <div
                        className={`aspect-square rounded-3xl bg-gradient-to-br ${colors.bg} backdrop-blur-sm border border-white/5 flex items-center justify-center relative overflow-hidden`}
                      >
                        {/* Animated Background */}
                        <motion.div
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className={`absolute inset-0 ${colors.glow} blur-3xl`}
                        />

                        <step.icon className={`w-40 h-40 ${colors.icon} relative z-10`} />
                      </div>

                      {/* Glow Effect */}
                      <div
                        className={`absolute inset-0 -z-10 bg-gradient-to-br ${colors.bg} blur-3xl opacity-30 scale-110`}
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="absolute left-1/2 -translate-x-1/2 bottom-0 w-px h-32 bg-gradient-to-b from-orange-500/50 to-transparent origin-top"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
