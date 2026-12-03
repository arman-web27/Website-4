"use client";

import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export function PointerHighlight({
  children,
  rectangleClassName,
  pointerClassName,
  containerClassName,
  delay = 0,
}: {
  children: React.ReactNode;
  rectangleClassName?: string;
  pointerClassName?: string;
  containerClassName?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [hasSettled, setHasSettled] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      setDimensions({ width: el.offsetWidth, height: el.offsetHeight });
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });

    resizeObserver.observe(el);
    window.addEventListener("resize", updateSize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  useEffect(() => {
    if (!isInView || dimensions.width === 0 || hasSettled) return;
    const timer = setTimeout(() => {
      setHasSettled(true);
    }, (delay + 1.05) * 1000);
    return () => clearTimeout(timer);
  }, [isInView, dimensions.width, delay, hasSettled]);

  return (
    <div
      className={cn("relative w-fit", containerClassName)}
      ref={containerRef}
    >
      {children}
      {dimensions.width > 0 && dimensions.height > 0 && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 0.95, originX: 0, originY: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5, delay, ease: "easeOut" }}
        >
          {hasSettled ? (
            <>
              <div
                className={cn(
                  "absolute inset-0 w-full h-full border border-neutral-800 dark:border-neutral-200",
                  rectangleClassName,
                )}
              />
              <div
                className="pointer-events-none absolute"
                style={{
                  left: "calc(100% + 4px)",
                  top: "calc(100% + 4px)",
                  transform: "rotate(-90deg)",
                }}
              >
                <Pointer
                  className={cn("h-5 w-5 text-blue-500", pointerClassName)}
                />
              </div>
            </>
          ) : (
            <>
              <motion.div
                className={cn(
                  "absolute inset-0 border border-neutral-800 dark:border-neutral-200",
                  rectangleClassName,
                )}
                initial={{
                  width: 0,
                  height: 0,
                }}
                animate={
                  isInView
                    ? {
                        width: dimensions.width,
                        height: dimensions.height,
                      }
                    : { width: 0, height: 0 }
                }
                transition={{
                  duration: 1,
                  delay,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="pointer-events-none absolute left-0 top-0"
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        x: dimensions.width + 4,
                        y: dimensions.height + 4,
                      }
                    : { opacity: 0, x: 0, y: 0 }
                }
                style={{
                  rotate: -90,
                }}
                transition={{
                  opacity: { duration: 0.1, delay, ease: "easeInOut" },
                  duration: 1,
                  delay,
                  ease: "easeInOut",
                }}
              >
                <Pointer
                  className={cn("h-5 w-5 text-blue-500", pointerClassName)}
                />
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}

const Pointer = ({ ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z"></path>
    </svg>
  );
};
