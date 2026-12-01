import { m } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "p";
  y?: number;
};

/** Scroll-into-view reveal. Content stays visible without JS/motion
 *  (MotionConfig reducedMotion="user" resets transforms for those users). */
export function Reveal({ children, delay = 0, className, as = "div", y = 28 }: Props) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}
