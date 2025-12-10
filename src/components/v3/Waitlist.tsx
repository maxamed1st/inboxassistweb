import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Check, Loader2, X } from "lucide-react";

declare global {
  interface Window {
    plausible?: (eventName: string, options?: Record<string, any>) => void;
  }
}

export default function WaitlistForm({ size = "default" }) {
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
        headers: { "Content-Type": "application/json" },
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

      if (window.plausible) window.plausible("Waitlist Submit");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection.");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const isLarge = size === "large";

  if (status === "success" || status === "error") {
    return (
      <div className={`text-center ${isLarge ? "py-4" : "py-2"}`}>
        <p
          className={`font-medium ${status === "success" ? "text-green-600" : "text-red-600"}`}
        >
          {message}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row w-full rounded-4xl border-slate-300 border p-2"
    >
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        disabled={status === "loading"}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="flex-1 border-none p-6 focus-visible:ring-0 focus-visible:ring-offset-0"
      />

      <Button
        type="submit"
        disabled={status === "loading"}
        className="group p-6 bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white cursor-pointer rounded-4xl font-medium shadow-xl shadow-pink-500/25 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/30"
      >
        Join Waitlist
        {status !== "loading" ?
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          :
          <Loader2 className="ml-2 w-4 h-4 animate-spin"/>
        }
      </Button>
    </form>
  );
}