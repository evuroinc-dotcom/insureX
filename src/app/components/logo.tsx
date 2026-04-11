'use client';
import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
    // Simplified fallback logic: we assume logo.svg is in public folder.
    // If it's missing, the SVG path below acts as the default brand mark.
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
