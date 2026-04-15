import React from 'react';
import { Home, ArrowLeft, AlertCircle } from 'lucide-react';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        {/* Icon & Status Code */}
        <div className="flex justify-center">
          <div className="rounded-full bg-red-50 p-4 mb-6">
            <AlertCircle className="h-12 w-12 text-red-600" />
          </div>
        </div>
        
        <p className="text-base font-semibold text-indigo-600 tracking-wide uppercase">
          Error 404
        </p>
        
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Page not found
        </h1>
        
        <p className="mt-6 text-base leading-7 text-slate-600 max-w-lg mx-auto">
          Sorry, we couldn’t find the page you’re looking for. It might have been moved, 
          deleted, or perhaps it never existed in the first place.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Go back
          </button>
          
          <a
            href="/"
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-200"
          >
            <Home className="w-4 h-4" />
            Back to home
          </a>
        </div>

        {/* Optional: Helpful Links */}
        <div className="mt-16 border-t border-slate-200 pt-10">
          <p className="text-sm text-slate-500">Need help? Try these resources:</p>
          <div className="mt-4 flex justify-center space-x-6 text-sm font-medium text-indigo-600">
            <a href="/support" className="hover:text-indigo-500">Help Center</a>
            <span className="text-slate-300">|</span>
            <a href="/status" className="hover:text-indigo-500">System Status</a>
            <span className="text-slate-300">|</span>
            <a href="/contact" className="hover:text-indigo-500">Contact Us</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;