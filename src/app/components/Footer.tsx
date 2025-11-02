import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          {/* Logo */}
          <div className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
            inboxAssist
          </div>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-gray-400 hover:text-orange-400 transition-colors duration-300"
            >
              Terms of Use
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-orange-400 transition-colors duration-300"
            >
              Privacy Policy
            </a>
          </div>

          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            © 2025 inboxAssist. All rights reserved
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
    </footer>
  );
}