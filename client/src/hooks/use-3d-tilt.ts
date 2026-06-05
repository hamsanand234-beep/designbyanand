import { useRef, useCallback } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export function use3DTilt(factor = 12) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawY, { stiffness: 220, damping: 28 });
  const rotateY = useSpring(rawX, { stiffness: 220, damping: 28 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      rawX.set(((e.clientX - cx) / (rect.width / 2)) * factor);
      rawY.set(-((e.clientY - cy) / (rect.height / 2)) * factor);
    },
    [factor, rawX, rawY]
  );

  const onMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { ref, rotateX, rotateY, onMouseMove, onMouseLeave };
}
