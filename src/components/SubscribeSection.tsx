'use client';

import { useState } from 'react';

export function SubscribeSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    
    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus('success');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 rounded-2xl border border-gray-200/60 dark:border-gray-800/60 bg-white/50 dark:bg-darkCard/50 backdrop-blur-md shadow-xl shadow-indigo-500/5 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute -right-16 -top-16 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
      <div className="absolute -left-16 -bottom-16 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-2xl"></div>

      <div className="relative text-center">
        <h3 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
          Stay in the Loop
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm md:text-base max-w-md mx-auto leading-relaxed">
          Get the latest posts, design tricks, and web development resources delivered directly to your inbox.
        </p>

        {status === 'success' ? (
          <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-400 p-4 rounded-xl text-sm font-medium animate-fade-in">
            <svg className="w-6 h-6 mx-auto mb-2 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Thank you! You have successfully subscribed to AZIBLOG.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'loading'}
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-darkBg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 disabled:opacity-50 transition-all dark:text-white"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Subscribing...
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>
            
            {status === 'error' && (
              <p className="text-rose-600 dark:text-rose-400 text-xs font-medium animate-shake">
                {errorMessage}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
