import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-100">
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Logo */}
                    <div className="text-xl font-semibold tracking-tight text-orange-500">
                        inboxAssist
                    </div>

                    {/* Copyright */}
                    <p className="text-sm text-slate-400">
                        © 2025-2026 inboxAssist. All rights reserved
                    </p>

                    {/* Links */}
                    <div className="flex items-center gap-8">
                        { <a 
                            href="/terms" 
                            className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200"
                        >
                            Terms of Use
                        </a> }
                        <a 
                            href="/privacy" 
                            className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200"
                        >
                            Privacy Policy
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
