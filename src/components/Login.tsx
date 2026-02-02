import React from 'react';
import { useTaskStore } from '../store/useTaskStore';

export const Login: React.FC = () => {
    const { login } = useTaskStore();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login(); // Simple auto-login for now as per requirements
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background-light dark:bg-background-dark font-display p-4">
            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-[#dce2e5] dark:border-gray-700 p-8">
                <div className="flex flex-col items-center mb-8">
                    <div className="size-12 text-primary mb-4">
                        <span className="material-symbols-outlined text-5xl">check_circle</span>
                    </div>
                    <h1 className="text-2xl font-bold text-[#111518] dark:text-white">Welcome Back</h1>
                    <p className="text-[#637c88] text-center mt-2">Sign in to manage your tasks effectively.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-[#111518] dark:text-gray-200 mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="w-full h-12 px-4 rounded-lg border border-[#dce2e5] dark:border-gray-600 bg-white dark:bg-gray-900 text-[#111518] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 transition-all"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-[#111518] dark:text-gray-200 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="w-full h-12 px-4 rounded-lg border border-[#dce2e5] dark:border-gray-600 bg-white dark:bg-gray-900 text-[#111518] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 transition-all"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full h-12 bg-primary hover:bg-[#1589c4] text-white font-bold rounded-lg transition-colors shadow-md flex items-center justify-center"
                    >
                        <span className="material-symbols-outlined mr-2">login</span>
                        Sign In
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-[#637c88]">
                    Don't have an account? <a href="#" className="text-primary hover:underline">Sign up</a>
                </p>
            </div>
        </div>
    );
};
