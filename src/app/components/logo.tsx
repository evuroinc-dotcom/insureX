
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
        d="M5 5H19L17 21H7L5 5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 5L10 2H14L15 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
       <path
        d="M7 10H17"
        stroke="hsl(var(--background))"
        strokeWidth="1.5"
      />
       <path
        d="M7 15H17"
        stroke="hsl(var(--background))"
        strokeWidth="1.5"
      />
    </svg>
);
