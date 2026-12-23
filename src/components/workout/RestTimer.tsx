import { useEffect, useState, useRef } from 'react';

interface RestTimerProps {
  seconds: number;
  onComplete?: () => void;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function RestTimer({ seconds, onComplete }: RestTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(seconds);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setTimeRemaining(seconds);
    
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          if (onComplete) onComplete();
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [seconds, onComplete]);

  // Progress circle
  const progress = seconds > 0 ? (timeRemaining / seconds) * 100 : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-64 h-64 sm:w-80 h-80 rounded-full border-2 border-(--border) flex items-center justify-center bg-(--bg) shadow-xl">
        {/* Circular Progress */}
        <svg className="absolute -top-1 -left-1 w-66 h-66 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="49"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="2"
          />
          <circle
            cx="50"
            cy="50"
            r="49"
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="2"
            strokeDasharray={310}
            strokeDashoffset={310 * (1 - progress / 100)}
            strokeLinecap="round"
          />
        </svg>

        {/* Content */}
        <div className="relative z-10 text-center">
          <div className="text-3xl sm:text-4xl font-bold text-(--text) mb-2">
            {formatTime(timeRemaining)}
          </div>
          <div className="text-sm text-muted-foreground">
            Riposo
          </div>
        </div>
      </div>
    </div>
  );
}