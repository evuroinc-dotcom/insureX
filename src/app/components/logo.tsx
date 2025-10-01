import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("w-6 h-6", className)}
        {...props}
    >
        <path d="M12.62 3.18 10.5 5.24a2 2 0 0 1-2.79.12L5.24 3.18a2 2 0 0 0-2.82.13L1.13 4.6a2 2 0 0 0-.13 2.82L3 9.88a2 2 0 0 0 2.83.13l2.47-2.16" />
        <path d="M11.38 20.82 13.5 18.76a2 2 0 0 1 2.79-.12l2.47 2.18a2 2 0 0 0 2.82-.13l1.29-1.29a2 2 0 0 0 .13-2.82L18 14.12a2 2 0 0 0-2.83-.13l-2.47 2.16" />
        <path d="m9 9 6 6" />
        <path d="M9 15c-1-1-4-1-4-4" />
        <path d="M15 9c1 1 4 1 4 4" />
        <path d="M14 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
        <path d="M10 18a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
    </svg>
);