"use client";

import * as React from "react";
import { motion, useInView, type Variants } from "motion/react";

type Tag = "div" | "span" | "p" | "h1" | "h2" | "h3" | "h4" | "section" | "li" | "ul";

export interface TimelineContentProps {
  as?: Tag;
  /** Index passed to the variants as `custom`, usually used to stagger delays. */
  animationNum: number;
  /** The element whose visibility triggers the animation. */
  timelineRef: React.RefObject<HTMLElement | null>;
  customVariants?: Variants;
  className?: string;
  children?: React.ReactNode;
}

const defaultVariants: Variants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: i * 0.2, duration: 0.5 },
  }),
  hidden: { y: -20, opacity: 0, filter: "blur(10px)" },
};

export function TimelineContent({
  as = "div",
  animationNum,
  timelineRef,
  customVariants,
  className,
  children,
}: TimelineContentProps) {
  const inView = useInView(timelineRef, { once: true, amount: 0.15 });
  const MotionTag = motion[as] as React.ElementType;

  return (
    <MotionTag
      className={className}
      custom={animationNum}
      variants={customVariants ?? defaultVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </MotionTag>
  );
}

export default TimelineContent;
