import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        className={cn("w-6 h-6", className)}
        {...props}
    >
        <path fill="currentColor" d="M168,88a40,40,0,1,1-40-40,40,40,0,0,1,40,40" />
        <path
            fill="currentColor"
            d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32M128,204a76,76,0,1,1,76-76,76,76,0,0,1-76,76"
        />
        <path
            fill="currentColor"
            d="M128,68a60,60,0,1,0,60,60,60,60,0,0,0-60-60m0,104a44,44,0,1,1,44-44,44,44,0,0,1-44,44"
        />
    </svg>
);
