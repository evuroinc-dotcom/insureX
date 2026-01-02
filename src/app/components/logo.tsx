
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
        <path d="M12 2L2 7V13C2 17.97 6.17 22.47 12 23C17.83 22.47 22 17.97 22 13V7L12 2Z" fill="currentColor"/>
    </svg>
);
