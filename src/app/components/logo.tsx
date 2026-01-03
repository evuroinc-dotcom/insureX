
import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-auto h-auto", className)}
      {...props}
    >
        <path 
            d="M12 2C6.477 2 2 6.477 2 12V22H22V12C22 6.477 17.523 2 12 2Z" 
            stroke="currentColor" 
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.1"
        />
        <path 
            d="M9.5 14C10.88 14 12 12.88 12 11.5C12 10.12 10.88 9 9.5 9C8.12 9 7 10.12 7 11.5C7 12.88 8.12 14 9.5 14Z" 
            fill="currentColor"
        />
        <path 
            d="M16 11.5C16 10.12 14.88 9 13.5 9C12.12 9 11 10.12 11 11.5C11 12.88 12.12 14 13.5 14" 
            stroke="currentColor"
            strokeWidth="1.5"
        />
        <path 
            d="M7.5 17.5C8.96 18.88 10.88 19.5 12 19.5C13.12 19.5 15.04 18.88 16.5 17.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
        />
    </svg>
);
