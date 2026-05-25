'use client';
import { cn } from "@/lib/utils";
import React from "react";
import Image from 'next/image';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export const Logo = ({ className, width = 160, height = 48 }: LogoProps) => {
    return (
        <div className={cn("relative flex items-center", className)}>
            <Image 
                src="https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/edited-1779623505726.png?alt=media&token=a4740c5a-e3c5-4722-8dd7-ff917854e4c9"
                alt="InsureChime Logo"
                width={width}
                height={height}
                className="object-contain"
                priority
            />
        </div>
    );
};
