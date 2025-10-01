import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("w-6 h-6", className)}
        {...props}
    >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="hsl(var(--primary))" stroke="none" />
        <path d="M12 7c-1.5 0-2.5 1.5-2.5 3s1 3 2.5 3 2.5-1.5 2.5-3-1-3-2.5-3z" fill="black" />
        <path d="M8 14s-1.5 1.5-1.5 3h11c0-1.5-1.5-3-1.5-3" stroke="black" strokeWidth="1.5" />
        <path d="M8.5 9.5C9.5 8 11 7 12 7s2.5 1 3.5 2.5" fill="none" stroke="hsl(var(--primary-foreground))" strokeWidth="1" />
    </svg>
);