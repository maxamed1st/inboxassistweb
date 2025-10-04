import { Check } from 'lucide-react';

export default function Pricing() {
  return (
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
  )
}