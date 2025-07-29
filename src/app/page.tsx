"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="text-center space-y-8">
        {/* Animated Logo */}
        <div className="animate-pulse">
          <Image
            src="/logo.svg"
            alt="McDermott"
            width={120}
            height={120}
            className="mx-auto animate-bounce"
            priority
          />
        </div>
        
        {/* Company Name */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900 animate-fade-in">
            McDermott
          </h1>
          <p className="text-lg text-gray-600 animate-fade-in-delay">
            Investor Platform
          </p>
        </div>

        {/* Loading Indicator */}
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    </div>
  );
}
