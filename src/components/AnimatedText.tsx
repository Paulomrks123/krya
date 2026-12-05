import { motion, Variants, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  animation?: "wave" | "bounce" | "fade" | "slide" | "scale" | "glitch" | "cyber" | "matrix" | "neon" | "scan";
  triggerOnScroll?: boolean;
}

const animationVariants: Record<string, Variants> = {
  wave: {
    hidden: { y: 20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.03,
        type: "spring" as const,
        damping: 12,
        stiffness: 200,
      },
    }),
    hover: {
      y: -8,
      color: "hsl(var(--primary))",
      transition: { duration: 0.2 },
    },
  },
  bounce: {
    hidden: { y: 50, opacity: 0, scale: 0.5 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.04,
        type: "spring" as const,
        damping: 10,
        stiffness: 150,
      },
    }),
    hover: {
      scale: 1.2,
      color: "hsl(var(--primary))",
      transition: { duration: 0.15 },
    },
  },
  fade: {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: (i: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.03,
        duration: 0.4,
      },
    }),
    hover: {
      scale: 1.1,
      textShadow: "0 0 20px hsl(var(--primary) / 0.8)",
      transition: { duration: 0.2 },
    },
  },
  slide: {
    hidden: { x: -20, opacity: 0 },
    visible: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.02,
        type: "spring" as const,
        damping: 15,
        stiffness: 200,
      },
    }),
    hover: {
      x: 3,
      color: "hsl(var(--primary))",
      transition: { duration: 0.15 },
    },
  },
  scale: {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.04,
        type: "spring" as const,
        damping: 8,
        stiffness: 200,
      },
    }),
    hover: {
      scale: 1.15,
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.3 },
    },
  },
  glitch: {
    hidden: { 
      opacity: 0, 
      x: -20,
      skewX: 20,
    },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      skewX: 0,
      transition: {
        delay: i * 0.02,
        duration: 0.3,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
    hover: {
      x: [0, -2, 2, -2, 0],
      skewX: [0, 2, -2, 2, 0],
      textShadow: [
        "0 0 0 transparent",
        "-2px 0 #ff0000, 2px 0 #00ffff",
        "2px 0 #ff0000, -2px 0 #00ffff",
        "0 0 0 transparent",
      ],
      transition: { duration: 0.3 },
    },
  },
  cyber: {
    hidden: { 
      opacity: 0,
      y: 40,
      rotateX: 90,
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
    hover: {
      y: -5,
      textShadow: "0 0 30px hsl(var(--primary)), 0 0 60px hsl(var(--primary) / 0.5)",
      transition: { duration: 0.2 },
    },
  },
  matrix: {
    hidden: { 
      opacity: 0,
      y: -50,
      filter: "blur(10px)",
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.03,
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
    hover: {
      color: "hsl(var(--primary))",
      textShadow: "0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary)), 0 0 40px hsl(var(--primary))",
      transition: { duration: 0.15 },
    },
  },
  neon: {
    hidden: { 
      opacity: 0,
      scale: 0.8,
      filter: "brightness(0)",
    },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      filter: "brightness(1)",
      transition: {
        delay: i * 0.04,
        duration: 0.4,
        ease: "easeOut",
      },
    }),
    hover: {
      scale: 1.1,
      filter: "brightness(1.3)",
      textShadow: "0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary)), 0 0 40px hsl(var(--primary)), 0 0 80px hsl(var(--primary))",
      transition: { duration: 0.15 },
    },
  },
  scan: {
    hidden: { 
      opacity: 0,
      clipPath: "inset(0 100% 0 0)",
    },
    visible: (i: number) => ({
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      transition: {
        delay: i * 0.02,
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
    hover: {
      color: "hsl(var(--primary))",
      textShadow: "0 0 15px hsl(var(--primary) / 0.8)",
      transition: { duration: 0.2 },
    },
  },
};

const AnimatedText = ({
  text,
  className = "",
  delay = 0,
  staggerDelay = 0.03,
  animation = "wave",
  triggerOnScroll = false,
}: AnimatedTextProps) => {
  const words = text.split(" ");
  const variant = animationVariants[animation];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  // Keep the complete text immediately available when the visitor requests less motion.
  if (reduceMotion) {
    return <span className={`inline ${className}`}>{text}</span>;
  }

  const shouldAnimate = triggerOnScroll ? isInView : true;

  return (
    <motion.span
      ref={ref}
      className={`inline ${className}`}
      initial="hidden"
      animate={shouldAnimate ? "visible" : "hidden"}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split("").map((letter, letterIndex) => {
            const globalIndex = words
              .slice(0, wordIndex)
              .reduce((acc, w) => acc + w.length + 1, 0) + letterIndex;
            
            return (
              <motion.span
                key={letterIndex}
                custom={globalIndex + delay / staggerDelay}
                variants={variant}
                whileHover="hover"
                className="inline-block cursor-default"
              >
                {letter}
              </motion.span>
            );
          })}
          {wordIndex < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </motion.span>
  );
};

export default AnimatedText;
