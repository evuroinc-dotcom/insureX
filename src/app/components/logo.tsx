'use client';
import { cn } from "@/lib/utils";
import React from "react";
import Image from 'next/image';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  variant?: 'default' | 'circular';
}

export const Logo = ({ className, width = 160, height = 48, variant = 'default' }: LogoProps) => {
    if (variant === 'circular') {
        return (
            <div className={cn(
                "relative flex items-center justify-center overflow-hidden rounded-full bg-white border-2 border-primary/10 shadow-sm", 
                className
            )} style={{ width: height, height: height }}>
                <Image 
                    src="https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/edited-1779623505726.png?alt=media&token=a4740c5a-e3c5-4722-8dd7-ff917854e4c9"
                    alt="InsureChime"
                    width={width}
                    height={height}
                    className="object-cover scale-150"
                    priority
                />
            </div>
        );
    }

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
