"use client"

import { Button } from '@/components/ui/button';
import Footer from '@/components/v3/Footer';
import Navbar from '@/components/v3/Navbar';
import React from 'react';

export default function GettingStarted() {
  function handleCTA() {
    if (window.plausible) window.plausible(`CTA getting-started`);
    window.open("https://t.me/inboxassistbot", "_self");
  }

  return (
    <div className="p-4 flex flex-col min-h-screen bg-white antialiased">
      <Navbar />
      <main className='flex flex-col gap-4 m-auto p-10 border-2 rounded-xl'>
        <div>
          We corrently support <b>Telegram</b> and <b>Exchange/Outlook</b>. <br />
        </div>

        <div className='text-gray-500'>
            Do you want us to support a different platform? <br />
            Contact us at <a href="mailto:feedback@inboxassist.me" target='_blank'>feedback@inboxassist.me</a>
        </div>

        <Button
          onClick={handleCTA}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white mt-6 px-12 py-7 text-lg cursor-pointer rounded-lg transition-all duration-300"
        >
          Continue to Telegram
        </Button>
      </main>
      <Footer />
    </div>
  );
}