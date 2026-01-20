import Link from 'next/link';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 px-4">
            <div className="text-center space-y-6 max-w-md">
                <div className="relative w-24 h-24 mx-auto bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-12 h-12 text-red-500 dark:text-red-400" />
                    <div className="absolute inset-0 rounded-full border border-red-200 dark:border-red-800 animate-ping opacity-75"></div>
                </div>

                <div className="space-y-2">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Page Not Found</h1>
                    <p className="text-gray-500 dark:text-gray-400">
                        Oops! The page you are looking for does not exist or has been moved.
                    </p>
                </div>

                <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40"
                >
                    <Home className="w-5 h-5" />
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
