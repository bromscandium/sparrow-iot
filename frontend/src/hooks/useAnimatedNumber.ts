import { useState, useEffect, useRef } from 'react';

interface UseAnimatedNumberOptions {
  duration?: number;
  decimals?: number;
}

export const useAnimatedNumber = (
  targetValue: number | null | undefined,
  options: UseAnimatedNumberOptions = {}
) => {
  const { duration = 500, decimals = 1 } = options;
  const [displayValue, setDisplayValue] = useState(targetValue ?? 0);
  const previousValue = useRef(targetValue ?? 0);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (targetValue === null || targetValue === undefined) return;

    const startValue = previousValue.current;
    const endValue = targetValue;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out cubic)
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const currentValue = startValue + (endValue - startValue) * easeOut;
      setDisplayValue(Number(currentValue.toFixed(decimals)));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        previousValue.current = endValue;
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [targetValue, duration, decimals]);

  return displayValue;
};
