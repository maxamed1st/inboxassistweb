"use client"

import React, { useState } from 'react';
import { Mail, Clock, ArrowRight, Check, Star, MessageSquare, FolderOpen, Send } from 'lucide-react';
import FAQ from './components/Faq';
import Differentiation from './components/Differentiation';
import Footer from './components/Footer';
import WaitList from './components/Waitlist';
import Pricing from './components/Pricing';

function App() {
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
      <Pricing />

      {/* Early Access Form */}
      <WaitList />

      <FAQ />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;