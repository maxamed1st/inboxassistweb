"use client"

import React from 'react';
import ReactMarkdown from 'react-markdown';
import Navbar from './Navbar';
import Footer from './Footer';

export default function PrivacyPolicyComponent({ content }: { content: string }) {
    return (
        <div>
          <Navbar />
          <main className="max-w-4xl mx-auto px-6 py-16 mt-7">
            <ReactMarkdown 
                components={{
                    h1: ({ children }) => (
                        <h1 className="text-4xl font-bold text-slate-900 mb-8">{children}</h1>
                    ),
                    h2: ({ children }) => (
                        <h2 className="text-2xl font-semibold text-slate-900 mt-12 mb-4">{children}</h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className="text-xl font-semibold text-slate-900 mt-8 mb-3">{children}</h3>
                    ),
                    p: ({ children }) => (
                        <p className="text-slate-600 leading-relaxed mb-4">{children}</p>
                    ),
                    ul: ({ children }) => (
                        <ul className="list-disc list-inside text-slate-600 mb-4 space-y-2">{children}</ul>
                    ),
                    ol: ({ children }) => (
                        <ol className="list-decimal list-inside text-slate-600 mb-4 space-y-2">{children}</ol>
                    ),
                    li: ({ children }) => (
                        <li className="ml-4">{children}</li>
                    ),
                    a: ({ children, href }) => (
                        <a href={href} className="text-pink-600 hover:text-pink-700 underline" target="_blank" rel="noopener noreferrer">
                            {children}
                        </a>
                    ),
                    strong: ({ children }) => (
                        <strong className="font-semibold text-slate-900">{children}</strong>
                    ),
                    blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-pink-500 pl-4 italic text-slate-600 my-4">
                            {children}
                        </blockquote>
                    ),
                }}
            >
                {content}
            </ReactMarkdown>
          </main>
          <Footer />
        </div>
    );
}