'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center animate-fade-in">
            {/* Error icon */}
            <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-6 text-4xl"
                style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    boxShadow: '0 0 30px rgba(239, 68, 68, 0.15)',
                }}
            >
                ⚠️
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-100 mb-3">
                Something went wrong!
            </h1>
            <p className="text-gray-400 mb-8 max-w-sm">
                An unexpected error occurred. You can try again or return to the home page.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                    onClick={() => reset()}
                    className="btn-primary inline-flex items-center gap-2"
                    style={{
                        background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                        boxShadow: '0 4px 20px rgba(220, 38, 38, 0.3)',
                    }}
                >
                    ↺ Try Again
                </button>
                <Link
                    href="/"
                    className="px-6 py-3 rounded-xl font-semibold text-gray-300 border border-white/10 hover:border-white/20 hover:text-white transition-all duration-200"
                >
                    🏠 Go Home
                </Link>
            </div>
        </div>
    );
}