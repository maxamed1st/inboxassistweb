import React, { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';

declare global {
  interface Window {
    plausible?: (eventName: string, options?: Record<string, any>) => void;
  }
}

export default function WaitList() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');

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

        if (window.plausible) window.plausible('Waitlist Submit');
        setIsSubmitted(true);
      } catch(_err) {
        setError("Something went wrong");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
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
              By joining the waitlist you agree to our  <a href="/privacy" target='_blank' className='underline' >Privacy Policy</a>.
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
  )
}