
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
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
        fill="currentColor"
      />
      <path
        d="M12 5C8.13 5 5 8.13 5 12C5 15.87 8.13 19 12 19C15.87 19 19 15.87 19 12C19 8.13 15.87 5 12 5ZM15.71 10.29L13.41 12.59L15.71 14.88C16.09 15.27 16.09 15.9 15.71 16.29C15.32 16.68 14.69 16.68 14.3 16.29L12 13.99L9.7 16.29C9.31 16.68 8.68 16.68 8.29 16.29C7.9 15.9 7.9 15.27 8.29 14.88L10.59 12.59L8.29 10.29C7.9 9.9 7.9 9.27 8.29 8.88C8.68 8.49 9.31 8.49 9.7 8.88L12 11.18L14.3 8.88C14.69 8.49 15.32 8.49 15.71 8.88C16.09 9.27 16.09 9.9 15.71 10.29Z"
        fill="currentColor"
      />
    </svg>
);
