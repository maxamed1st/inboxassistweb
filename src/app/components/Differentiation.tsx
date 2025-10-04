import { Check, X } from "lucide-react"

export default function Differentiation() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    inboxAssist Keeps You In Control
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Many email assistants auto-categorize, move emails, or create folders without your knowledge. This causes confusion, extra work, lost messages.
                </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                {/* Problems Card */}
                <div className="bg-white shadow-lg rounded-xl p-8 border border-red-100">
                    <h3 className="text-2xl font-semibold text-red-600 mb-6 flex items-center">
                    <X className="h-9 w-9 mr-3" />
                    Without inboxAssist
                    </h3>
                    <ul className="space-y-5 text-gray-700 text-base">
                    <li className="flex items-center">
                        <X className="h-6 w-6 text-red-600 flex-shrink-0 mr-4" />
                        <p>Automatically moves emails without your consent, causing important messages to get lost.</p>
                    </li>
                    <li className="flex items-center">
                        <X className="h-6 w-6 text-red-600 flex-shrink-0 mr-4" />
                        <p>Creates extra categories and folders you didn’t ask for, cluttering your inbox structure.</p>
                    </li>
                    <li className="flex items-center">
                        <X className="h-6 w-6 text-red-600 flex-shrink-0 mr-4" />
                        <p>Forces changes that require manual fixes and extra time, instead of saving you effort.</p>
                    </li>
                    </ul>
                </div>

                {/* inboxAssist Card */}
                <div className="bg-white shadow-lg rounded-xl p-8 border border-green-100">
                    <h3 className="text-2xl font-semibold text-green-600 mb-6 flex items-center">
                    <Check className="h-9 w-9 mr-3 text-green-600" />
                    With inboxAssist
                    </h3>
                    <ul className="space-y-5 text-gray-700 text-base">
                    <li className="flex items-center">
                        <Check className="h-6 w-6 text-green-600 flex-shrink-0 mr-4" />
                        <p>Summarizes your emails and waits for <em>your</em> instructions, no actions without your approval.</p>
                    </li>
                    <li className="flex items-center">
                        <Check className="h-6 w-6 text-green-600 flex-shrink-0 mr-4" />
                        <p>Organizes your inbox <strong>only</strong> when you ask, no unexpected folders or categories.</p>
                    </li>
                    <li className="flex items-center">
                        <Check className="h-6 w-6 text-green-600 flex-shrink-0 mr-4" />
                        <p>Keeps you in charge, saving you time instead of creating more work.</p>
                    </li>
                    </ul>
                </div>
                </div>
            </div>
        </section>
    )
}