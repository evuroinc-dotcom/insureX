
import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className={cn("w-6 h-6", className)}
        {...props}
    >
        <path
            fill="hsl(var(--primary))"
            d="M50,0 C77.6,0 100,22.4 100,50 C100,77.6 77.6,100 50,100 C22.4,100 0,77.6 0,50 C0,22.4 22.4,0 50,0 Z"
            stroke="none"
        />
        <path
            fill="black"
            d="M50,0 C50,0 50,100 50,100 C22.4,100 0,77.6 0,50 C0,22.4 22.4,0 50,0 Z"
        />
        <path
            fill="white"
            stroke="white"
            strokeWidth="2"
            d="M25,50 C25,60 35,75 50,75 C65,75 75,60 75,50"
        />
        <path
            fill="none"
            stroke="white"
            strokeWidth="2"
            d="M20,45 Q50,20 80,45"
        />
    </svg>
);
