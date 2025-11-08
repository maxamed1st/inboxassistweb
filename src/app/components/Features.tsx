import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Clock, Users, CheckCircle, Shield } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Save time with actionable summaries",
    description: "Get quick, actionable summaries delivered to your preferred chat.",
    gradient: "from-orange-500/20 to-amber-500/20",
    iconColor: "text-orange-400",
  },
  {
    icon: Users,
    title: "Invest in your relationships without the effort",
    description:
      "Maintain relationships without the mental overhead of drafting every reply. AI-powered drafts, ready in seconds.",
    gradient: "from-pink-500/20 to-rose-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: CheckCircle,
    title: "Inbox zero on your own terms made easy",
    description: "Spend less time on managing clutter and more on what matters.",
    gradient: "from-purple-500/20 to-fuchsia-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Shield,
    title: "Enjoy the time savings of automation without losing control",
    description:
      "You decide when to reply or organize. The assistant does the grunt work while you stay in control.",
    gradient: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
  },
];

export default function Features() {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="features" className="relative py-32 lg:py-48">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Useful Features
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Save time and keep control
        </p>
      </motion.div>

      {/* Featurs */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="mb-48 last:mb-32"
          >
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="space-y-6">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 leading-tight">
                    {feature.title}
                  </h3>

                  <p className="text-xl text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Visual Element */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="relative"
                >
                  <div
                    className={`aspect-square rounded-3xl bg-gradient-to-br ${feature.gradient} backdrop-blur-sm border border-white/5 flex items-center justify-center relative overflow-hidden`}
                  >
                    {/* Animated Gradient Overlay */}
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0 opacity-30"
                    >
                      <div
                        className={`w-full h-full bg-gradient-to-br ${feature.gradient} blur-2xl`}
                      />
                    </motion.div>

                    <feature.icon className={`w-32 h-32 ${feature.iconColor} relative z-10`} />
                  </div>

                  {/* Glow Effect */}
                  <div
                    className={`absolute inset-0 -z-10 bg-gradient-to-br ${feature.gradient} blur-3xl opacity-20 scale-110`}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-24"
        >
          <Button
            onClick={scrollToPricing}
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-12 py-7 text-lg rounded-full font-semibold shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
          >
            Take Back Control
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
