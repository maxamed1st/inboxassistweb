"use client"

import React, { useState } from 'react';
import { Mail, Clock, ArrowRight, Check, Star, MessageSquare, FolderOpen, Send, Loader2, KeyRound } from 'lucide-react';
import FAQ from './components/Faq';
import Differentiation from './components/Differentiation';

function App() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) {
      try {
        setIsLoading(true);
        setError(null);
        setIsSubmitted(false);

        const res = await fetch("/api/waitlist", {
          method: "post",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email })
        });
        
        if(!res.ok) throw("Internal server error");

        setIsSubmitted(true);
      } catch(_err) {
        setError("Something went wrong");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                inboxAssist
              </span>
            </div>
            <button
              onClick={() => document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })} 
              className="py-2 px-6 max-sm:p-2 text-white text-2xl max-sm:text-sm rounded-full max-sm:rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:scale-105 transition-all duration-200"
              aria-label="Get Early Access"
              >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-white rounded-full px-4 py-2 shadow-md mb-8 border border-gray-100">
              <Star className="h-4 w-4 text-yellow-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Early users get 20 free credits</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Reclaim Your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                Email Freedom
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Stop drowning in emails. Get AI-powered summaries, response generation, and instantly organize your inbox 
              using your favorite chat app.
            </p>

            <div className="grid justify-content-center mb-8">
              <p className="font-semibold text-3xl text-blue-600">Save hours every day</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center group"
              >
                Get Early Access
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <div className="text-sm text-gray-500 flex items-center">
                <Check className="h-4 w-4 text-green-500 mr-1" />
                No credit card required
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements 
        <div className="absolute top-20 left-10 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden lg:block animate-pulse">
          <div className="flex items-center space-x-2">
            <div className="bg-green-100 p-2 rounded-full">
              <Check className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-medium">Email Organized</div>
              <div className="text-xs text-gray-500">12 emails moved to priorities</div>
            </div>
          </div>
        </div>
        
        <div className="absolute top-40 right-10 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden lg:block animate-pulse delay-1000">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-100 p-2 rounded-full">
              <Zap className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-medium">Response Sent</div>
              <div className="text-xs text-gray-500">Meeting confirmed automatically</div>
            </div>
          </div>
        </div>
        */}
      </section>

      {/* Outcomes Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What You'll Actually Achieve
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real outcomes that transform how you work, not just features you'll forget about
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl border border-blue-200 hover:shadow-xl transition-all duration-300 group">
              <div className="bg-blue-600 p-3 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-200">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Save Hours Daily</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                No more scrolling through hundreds of emails. Get instant summaries and focus on what truly matters to your business and life.
              </p>
              <div className="text-4xl font-bold text-blue-600">Less</div>
              <div className="text-sm text-gray-600">time in your inbox</div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border border-purple-200 hover:shadow-xl transition-all duration-300 group">
              <div className="bg-purple-600 p-3 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-200">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Respond Effertlessly</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                AI composes professional responses instantly. Maintain relationships without the mental overhead of crafting every reply.
              </p>
              <div className="text-4xl font-bold text-purple-600">Frictionless</div>
              <div className="text-sm text-gray-600">response generation</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl border border-green-200 hover:shadow-xl transition-all duration-300 group">
              <div className="bg-green-600 p-3 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-200">
                <FolderOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Organized on Request</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Ask inboxAssist to move emails to specific categories and it handles the organization for you, Inbox zero on your own terms.
              </p>
              <div className="text-4xl font-bold text-green-600">Always</div>
              <div className="text-sm text-gray-600">in control of your inbox</div>
            </div>
          </div>
        </div>
      </section>

      <Differentiation />

      {/* How It Works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Three Steps to Email Mastery
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple setup, powerful results. Your personal email assistant works 24/7 in the background.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <Mail className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Smart Summaries</h3>
              <p className="text-gray-600 leading-relaxed">
                inboxAssist reads your emails and creates concise summaries, highlighting key actions and important information you need to know.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <Send className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Instant Responses</h3>
              <p className="text-gray-600 leading-relaxed">
                Request replies and inboxAssist composes professional responses in your voice, sending them upon your approval.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-r from-green-600 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <FolderOpen className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Smart Organization</h3>
              <p className="text-gray-600 leading-relaxed">
                Request emails to be moved to specific categories and inboxAssist handles it instantly. Keep your inbox organized exactly how you want it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Pay only for what you use. No subscriptions, no hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 text-sm font-semibold">
                Early Bird Special
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Free Credits</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl font-bold text-blue-600">20</span>
                  <span className="text-xl text-gray-600 ml-2">credits free</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Email summaries</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">AI-powered responses</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Instant categorization</span>
                  </li>
                </ul>
                <p className="text-sm text-gray-600">Perfect to experience the time-saving power</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border-2 border-gray-200 hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Pay As You Go</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-5xl font-bold text-gray-900">$1</span>
                <span className="text-xl text-gray-600 ml-2">for 10 credits</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Full access to Inboxassist</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Buy only when needed</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">No expiration date</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600">Scale up as your email volume grows</p>
            </div>
          </div>
        </div>
      </section>

      {/* Early Access Form */}
      <section id="signup" className="py-24 bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Reclaim Your Time?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Transform your email experience. 
              Join the waitlist.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-lg text-black"
                  placeholder="your@email.com"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 flex items-center justify-center group"
                disabled={isLoading}
              >
                Get Early Access + 20 Free Credits
                {isLoading ?
                  <Loader2 size={16} className="animate-spin" />
                  :
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                }
              </button>
              
              <p className="text-sm text-gray-600 text-center">
                No spam, ever. Unsubscribe with one click.
              </p>
            </form>

             { isSubmitted && (
              <div className="text-center py-8">
                <div className="bg-green-100 p-4 rounded-full w-fit mx-auto mb-6">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">You're In!</h3>
                <p className="text-gray-600 leading-relaxed">
                  Thanks for joining the early access list. We'll send you an invitation soon along with your 20 free credits. 
                  Get ready to transform your email experience!
                </p>
              </div>
            )}

            {error && <p className='text-sm text-red-600  pt-5'> Something went wrong, please try again! </p>}
          </div>
        </div>
      </section>

      <FAQ />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">inboxAssist</span>
            </div>
            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Your intelligent email assistant that saves time, reduces stress, and keeps you effortlessly organized — so you can focus on what truly matters.
            </p>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 inboxAssist. All rights reserved. Built for professionals who value their time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;