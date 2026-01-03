
'use client';
import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";
import Image from 'next/image';

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
    const [logoUrl, setLogoUrl] = useState('/logo.svg');
    const [logoExists, setLogoExists] = useState(false);

    useEffect(() => {
        // Check if the custom logo exists
        fetch('/logo.svg')
            .then(res => {
                if (res.ok) {
                    // If it exists, update the state to re-render
                    setLogoExists(true);
                     // Add a cache-busting query parameter
                    setLogoUrl(`/logo.svg?t=${new Date().getTime()}`);
                }
            })
            .catch(() => {
                // Doesn't exist, will fallback to default SVG
            });
    }, []);

    if (logoExists) {
        return <Image src={logoUrl} alt="Custom Logo" width={100} height={100} className={cn("w-auto h-auto", className)} />;
    }

    // Fallback to default SVG
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn("w-auto h-auto", className)}
            {...props}
        >
             <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="50" cy="50" r="40" fill="transparent" />
                <path d="M50,10 C60,20 70,35 70,50 C70,65 60,80 50,90" />
                <path d="M50,10 C40,20 30,35 30,50 C30,65 40,80 50,90" />
                <path d="M20,50 H80" />
            </g>
        </svg>
    );
};
