'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CountdownProps {
  expiresAt: number; // Unix timestamp in ms
  onComplete?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export function Countdown({ expiresAt, onComplete, size = 'md' }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(expiresAt - Date.now());

  useEffect(() => {
    if (timeLeft <= 0) {
      if (onComplete) {
        onComplete();
      }
      return;
    }

    const intervalId = setInterval(() => {
      const newTimeLeft = expiresAt - Date.now();
      if (newTimeLeft <= 0) {
        setTimeLeft(0);
        clearInterval(intervalId);
      } else {
        setTimeLeft(newTimeLeft);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [expiresAt, onComplete, timeLeft]);

  const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(
    seconds
  ).padStart(2, '0')}`;
  
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  return <p className={cn(
    "font-mono font-bold text-primary",
    sizeClasses[size],
    timeLeft < 10000 && "animate-pulse text-destructive"
  )}>{formattedTime}</p>;
}
