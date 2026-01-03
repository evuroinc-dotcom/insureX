
import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-auto h-auto", className)}
      {...props}
    >
        <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            {/* Head outline */}
            <path d="M30 70 C10 50, 10 20, 40 10 C60 5, 85 20, 90 45 C95 70, 80 95, 50 90 C20 85, 30 70, 30 70" fill="currentColor" fillOpacity="0.05" />

            {/* Left Ear */}
            <path d="M40 10 C30 15, 25 30, 32 40" fill="currentColor" fillOpacity="0.1"/>

            {/* Right Ear */}
            <path d="M78 28 C 88 32, 95 50, 88 55" />

            {/* Eyes */}
            <circle cx="48" cy="48" r="3" fill="currentColor" />
            <circle cx="70" cy="52" r="3.5" fill="currentColor" />

            {/* Nose */}
            <path d="M68 75 C 65 80, 60 82, 58 78 C 56 74, 58 70, 62 70" fill="currentColor" />

            {/* Mouth */}
            <path d="M50 82 C 55 88, 65 88, 70 82" />
        </g>
    </svg>
);
