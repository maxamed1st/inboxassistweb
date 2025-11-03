import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Loader2, CheckCircle, AlertCircle } from "lucide-react";

declare global {
  interface Window {
    plausible?: (eventName: string, options?: Record<string, any>) => void;
  }
}

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus("success");
        setMessage("You're on the list! Get ready to reclaim your email freedom.");
        setEmail("");
      } else {
        const data = await response.json();
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
        setTimeout(() => setStatus("idle"), 3000);
      }
      if (window.plausible) window.plausible('Waitlist Submit');
    } catch (error) {
      setStatus("error");
      setMessage("Network error. Please check your connection.");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <div id="waitlist" className="max-w-2xl mx-auto m-16">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-4 py-6"
          >
            <div className="w-16 h-16 rounded-4xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <div className="text-center">
              <p className="text-xl font-semibold text-gray-100 mb-2">You're in!</p>
              <p className="text-gray-400">{message}</p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-4xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
              
              <div className="relative flex flex-col sm:flex-row gap-3 bg-gray-900/80 backdrop-blur-sm rounded-4xl p-2 border border-gray-800 hover:border-orange-500/30 transition-colors">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading"}
                    className="pl-12 pr-4 py-6 bg-transparent border-none text-gray-100 placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={status === "loading" || !email}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-6 rounded-4xl font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    "Join Waitlist"
                  )}
                </Button>
              </div>
            </div>

            <AnimatePresence>
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 text-red-400 text-sm justify-center"
                >
                  <AlertCircle className="w-4 h-4" />
                  <span>{message}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-center text-gray-500 text-sm">
              No credit card required • Extended free trial
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}