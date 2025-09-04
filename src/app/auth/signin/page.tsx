"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { useAuth } from "@/contexts/AuthContext";
import AuthLayout from "@/components/layout/AuthLayout";

export default function SignInPage() {
    const router = useRouter();
    const { login, user, isLoading: authLoading } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Redirect ke dashboard jika sudah login
    useEffect(() => {
        if (user?.isLoggedIn) {
            router.push("/", { scroll: false });
        }
    }, [user, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setEmailError("");
        setPasswordError("");
        setIsLoading(true);

        // Validasi sederhana
        let hasError = false;
        if (!email) {
            setEmailError("Email harus diisi");
            hasError = true;
        }

        if (!password) {
            setPasswordError("Password harus diisi");
            hasError = true;
        }

        if (hasError) {
            setIsLoading(false);
            return;
        }

        try {
            // Gunakan fungsi login dari AuthContext
            const success = await login(email, password);

            if (!success) {
                // Simulasi error spesifik (dalam implementasi nyata, server harus memberikan informasi lebih spesifik)
                if (email !== "admin@example.com") {
                    setEmailError("Email tidak terdaftar");
                } else {
                    setPasswordError("Password salah");
                }
            }
        } catch (err) {
            setError("Terjadi kesalahan saat login");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Sign In"
            subtitle="Masukkan email dan password anda\nuntuk mengakses akun"
        >
            {/* Error message untuk kesalahan sistem */}
            {error && (
                <div className="mt-4 p-2 bg-red-100 text-red-700 text-sm rounded-md w-full text-center">
                    {error}
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="w-full">
                <div className="space-y-4">
                    {/* Email field */}
                    <div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5 text-gray-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                                    />
                                </svg>
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email"
                                className={`block w-full pl-10 pr-3 py-2 border rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none sm:text-sm ${
                                    emailError
                                        ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                                        : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                                }`}
                            />
                        </div>
                        {emailError && (
                            <p className="mt-1 text-sm text-red-500">
                                {emailError}
                            </p>
                        )}
                    </div>

                    {/* Password field */}
                    <div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5 text-gray-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    />
                                </svg>
                            </div>
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                className={`block w-full pl-10 pr-10 py-2 border rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none sm:text-sm ${
                                    passwordError
                                        ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                                        : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                                }`}
                            />
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="text-gray-400 hover:text-gray-500 focus:outline-none"
                                >
                                    {showPassword ? (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                                            />
                                        </svg>
                                    ) : (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                            />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                        {passwordError && (
                            <p className="mt-1 text-sm text-red-500">
                                {passwordError}
                            </p>
                        )}
                    </div>

                    {/* Forgot password link */}
                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() =>
                                router.push("/auth/forgot-password", {
                                    scroll: false,
                                })
                            }
                            className="text-sm text-blue-600 hover:text-blue-500 border-none bg-transparent cursor-pointer"
                        >
                            Lupa Password?
                        </button>
                    </div>

                    {/* Sign in button */}
                    <div>
                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            className="py-2"
                            disabled={isLoading}
                        >
                            {isLoading ? "Memproses..." : "Sign In"}
                        </Button>
                    </div>

                    {/* SSO button */}
                    <div>
                        <Button
                            type="button"
                            variant="outline"
                            fullWidth
                            className="py-2"
                            onClick={() =>
                                alert("SSO login belum diimplementasikan")
                            }
                        >
                            Sign in with SSO
                        </Button>
                    </div>
                </div>
            </form>
        </AuthLayout>
    );
}
