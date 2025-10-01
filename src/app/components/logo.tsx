
import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg 
        viewBox="0 0 200 200" 
        xmlns="http://www.w3.org/2000/svg"
        className={cn("w-auto h-auto", className)}
        {...props}
    >
        {/* Background */}
        <rect width="200" height="200" fill="white"/>
        
        {/* Dog Head (Split Blue/Black) */}
        <path d="M50,50 C40,30 80,30 70,50 Q60,70 50,50" fill="hsl(var(--primary))"/>
        <path d="M70,50 C80,30 120,30 110,50 Q100,70 70,50" fill="black"/>

        {/* Dog Eyes */}
        <circle cx="60" cy="50" r="4" fill="white"/>
        <circle cx="90" cy="50" r="4" fill="white"/>

        {/* Bull Body */}
        <path d="M60,120 C50,100 150,100 140,120 Q130,140 60,120" fill="black"/>
        <path d="M60,120 C70,130 130,130 140,120" stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>

        {/* Bull Horns */}
        <path d="M60,100 Q50,80 70,90" stroke="black" strokeWidth="3" fill="none"/>
        <path d="M140,100 Q150,80 130,90" stroke="black" strokeWidth="3" fill="none"/>
    </svg>
);
