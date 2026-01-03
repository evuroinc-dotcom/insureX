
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
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path 
                d="M45 20 C25 22, 20 40, 20 55 C20 70, 30 85, 48 85 C60 85, 70 75, 70 65 C70 55, 60 50, 50 50"
                fill="currentColor"
                fillOpacity="0.1"
            />
            <path d="M70 65 C75 60, 80 55, 80 40 C80 25, 70 15, 55 15" />
            <path d="M55 15 C40 15, 30 25, 30 40 C30 50, 35 55, 45 58" />
            
            {/* Headdress Stripes */}
            <path d="M30 40 L25 45" />
            <path d="M35 32 L30 37" />
            <path d="M42 25 L37 30" />
            <path d="M50 20 L45 25" />
            <path d="M60 20 L55 25" />
            <path d="M70 25 L65 30" />
            <path d="M75 32 L70 37" />
            <path d="M79 40 L74 45" />
            
            {/* Ear */}
            <path d="M70 45 C 65 55, 65 65, 72 68 C 78 65, 75 55, 70 45" fill="currentColor"/>

            {/* Eye */}
            <circle cx="58" cy="56" r="2" fill="currentColor" />

            {/* Nose */}
             <path d="M48 85 C45 83, 42 80, 43 77 C 44 74, 47 73, 50 75" fill="currentColor" />

            {/* Spots */}
            <circle cx="35" cy="65" r="3" fill="currentColor" />
            <circle cx="55" cy="75" r="2.5" fill="currentColor" />
            <circle cx="65" cy="38" r="2" fill="currentColor" />
        </g>
    </svg>
);
