"use client";

import React, { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, summary';

export default function CustomCursor(): React.JSX.Element | null {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    let rafId = 0;
    let isVisible = false;
    let isPressed = false;
    let isOverIframe = false;
    let isHoveringInteractive = false;

    const mouse = { x: -100, y: -100 };
    const dotPos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100, size: 34 };

    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-adyguru-cursor", "true");
    styleEl.textContent = `
      @media (pointer: fine) {
        html.ady-custom-cursor,
        html.ady-custom-cursor * {
          cursor: none !important;
        }
        html.ady-custom-cursor iframe {
          cursor: auto !important;
        }
      }
    `;
    document.head.appendChild(styleEl);
    document.documentElement.classList.add("ady-custom-cursor");

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dotPos.x = mouse.x;
        dotPos.y = mouse.y;
        ringPos.x = mouse.x;
        ringPos.y = mouse.y;
      }

      const targetEl = e.target as Element | null;
      isOverIframe = Boolean(targetEl && targetEl.tagName === "IFRAME");
      isHoveringInteractive = !isOverIframe && Boolean(targetEl?.closest(INTERACTIVE_SELECTOR));
    };

    const onMouseDown = () => {
      isPressed = true;
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      isHoveringInteractive = false;
    };

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const render = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot && ring) {
        if (!isVisible || isOverIframe) {
          dot.style.opacity = "0";
          ring.style.opacity = "0";
        } else {
          dot.style.opacity = "1";
          ring.style.opacity = "1";

          dotPos.x = lerp(dotPos.x, mouse.x, 0.5);
          dotPos.y = lerp(dotPos.y, mouse.y, 0.5);
          const dotScale = isPressed ? 0.65 : isHoveringInteractive ? 0.8 : 1;
          dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;

          const targetSize = isPressed ? 28 : isHoveringInteractive ? 44 : 34;
          ringPos.x = lerp(ringPos.x, mouse.x, 0.16);
          ringPos.y = lerp(ringPos.y, mouse.y, 0.16);
          ringPos.size = lerp(ringPos.size, targetSize, 0.18);

          ring.style.width = `${ringPos.size}px`;
          ring.style.height = `${ringPos.size}px`;
          ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;

          if (isHoveringInteractive) {
            ring.style.borderColor = "rgba(243, 217, 147, 0.85)";
            ring.style.backgroundColor = "rgba(229, 199, 122, 0.06)";
            ring.style.boxShadow = "0 0 18px rgba(212, 175, 55, 0.2)";
          } else {
            ring.style.borderColor = "rgba(229, 199, 122, 0.65)";
            ring.style.backgroundColor = "rgba(229, 199, 122, 0.02)";
            ring.style.boxShadow = "0 0 14px rgba(212, 175, 55, 0.12)";
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.classList.remove("ady-custom-cursor");
      styleEl.remove();
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Outer Champagne-Gold Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border-[1.5px] will-change-[transform,width,height] transition-[opacity,border-color,background-color,box-shadow] duration-200"
        style={{
          opacity: 0,
          width: 34,
          height: 34,
          borderColor: "rgba(229, 199, 122, 0.65)",
        }}
      />

      {/* Inner Champagne-Gold Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F3D993] shadow-[0_0_10px_rgba(229,199,122,0.85)] will-change-transform transition-opacity duration-150"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
