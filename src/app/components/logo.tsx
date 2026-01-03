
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
            {/* Head */}
            <circle cx="50" cy="50" r="40" fill="currentColor" fillOpacity="0.05" />

            {/* Left Ear */}
            <path d="M15 45 C 5 55, 5 75, 18 75 C 30 75, 30 60, 15 45" />
            
            {/* Right Ear */}
            <path d="M85 45 C 95 55, 95 75, 82 75 C 70 75, 70 60, 85 45" />

            {/* Eyes */}
            <circle cx="38" cy="48" r="3" fill="currentColor" />
            <circle cx="62" cy="48" r="3" fill="currentColor" />
            
            {/* Nose */}
            <circle cx="50" cy="62" r="4" fill="currentColor" />

            {/* Mouth */}
            <path d="M35 75 Q 50 85, 65 75" />
        </g>
    </svg>
);
