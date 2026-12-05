import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/** A lightweight pointer-reactive light field. Disabled for touch and reduced-motion users. */
const CinematicAtmosphere = () => {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(-600);
  const pointerY = useMotionValue(-600);
  const x = useSpring(pointerX, { stiffness: 55, damping: 24, mass: 0.7 });
  const y = useSpring(pointerY, { stiffness: 55, damping: 24, mass: 0.7 });

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [pointerX, pointerY, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="krya-cursor-light"
      style={{ x, y }}
    />
  );
};

export default CinematicAtmosphere;
