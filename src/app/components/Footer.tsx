import { Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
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
          <div className="mt-4">
            <Link href="/privacy" className="text-gray-400 hover:text-white underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}