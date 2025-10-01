
import { cn } from "@/lib/utils";
import React from "react";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className={cn("w-auto h-auto", className)}
        {...props}
    >
        <g transform="translate(-10, 0) scale(1.2)">
            {/* EVURO Text */}
            <text 
                x="-5" 
                y="65" 
                fill="#3341C4" 
                fontFamily="Arial, sans-serif" 
                fontSize="14" 
                fontWeight="bold" 
                transform="rotate(-90 20 60)"
            >
                EVURO
            </text>
            
            {/* Dog Head */}
            <g transform="translate(25, 10)">
                {/* Black part of the head */}
                <path 
                    d="M48,15 C45,12 40,15 40,15 C38,18 39,25 42,28 C43,24 45,22 48,20 C55,15 65,20 65,20 C60,15 52,15 48,15 Z M50,30 C48,32 45,38 45,38 C45,38 48,39 50,37 C52,35 53,32 53,32 C53,32 52,28 50,30 Z M44,40 C43.5,42 43,45 43,45 C43,45 45,46 46,44 C47,42 47,40 47,40 C47,40 44.5,38 44,40 Z"
                    fill="black"
                />
                <path 
                    d="M50,29 C50,29 40,50 40,55 C40,60 55,62 60,55 C65,48 55,35 50,29 Z" 
                    fill="black" 
                />
                 <path 
                    d="M48,20 C55,15 65,20 65,20 C65,20 68,35 60,45 C55,50 45,48 42,45 C40,43 40,35 42,28 C43,24 45,22 48,20 Z"
                    fill="black"
                />

                {/* Blue part of the head */}
                <path 
                    d="M40,15 C40,15 35,12 32,15 C28,20 30,30 35,35 C38,38 40,35 40,35 L40,15 Z"
                    fill="#3341C4"
                />
                <path 
                    d="M42,28 C40,35 40,43 42,45 C42.5,46 43,45 43,45 C43,45 43.5,42 44,40 C44.5,38 47,40 47,40 C47,40 47,42 46,44 C45,46 43,45 43,45 C43,45 38,50 40,55 C40,50 50,29 50,29 C55,35 65,48 60,55 C60.5,55.5 61,55 61,54 C68,45 65,20 65,20 C65,20 40,10 32,15 C35,12 40,15 40,15 L42,28 Z"
                    fill="#3341C4"
                />
                <path
                    d="M39,25 C38,18 40,15 40,15 L42,28 C40,35 40,43 42,45 C40,43 40,35 42,28"
                    fill="#3341C4"
                />
                <path
                    d="M35,35 C34,36 33,36 33,35 C32,32 33,30 35,30 C37,30 38,32 37,35 C36.5,36 36,36 35,35 Z"
                    fill="white"
                />
                 <path
                    d="M37,25 C36,26 35,26 35,25 C34,22 35,20 37,20 C39,20 40,22 39,25 C38.5,26 38,26 37,25 Z"
                    fill="white"
                />

                {/* Swirls */}
                <path 
                    d="M30,65 C40,55 60,58 70,68 C60,75 40,78 30,65 Z"
                    fill="black"
                />
                 <path 
                    d="M30,65 C25,70 28,80 35,82 C45,85 60,82 70,75 C70,75 60,75 50,72 C40,70 35,68 30,65 Z"
                    fill="url(#grad1)"
                />
                 <path 
                    d="M70,68 C75,65 80,70 80,75 C75,80 70,80 70,75 C70,72 70,70 70,68 Z"
                    fill="black"
                />

            </g>
        </g>
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: "rgba(51, 65, 196, 0.4)", stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: "rgba(255, 255, 255, 0)", stopOpacity: 1}} />
            </linearGradient>
        </defs>
    </svg>
);
