"use client";

import { useRef, useState } from "react";
import { TouchWalkInput } from "@/components/motion/ExperienceContext";

interface TouchJoystickProps {
  touchWalkRef: React.MutableRefObject<TouchWalkInput>;
}

const MAX_RADIUS = 34;

/**
 * Analog virtual thumb joystick for smooth 360-degree XZ walking on mobile & tablet devices.
 */
export default function TouchJoystick({ touchWalkRef }: TouchJoystickProps) {
  const baseRef = useRef<HTMLDivElement>(null);
  const pointerIdRef = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0, active: false });

  const updateFromClient = (clientX: number, clientY: number) => {
    const el = baseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > MAX_RADIUS) {
      dx = (dx / dist) * MAX_RADIUS;
      dy = (dy / dist) * MAX_RADIUS;
    }
    setKnob({ x: dx, y: dy, active: true });
    // Normalized [-1..1]; screen -Y pushes forward
    touchWalkRef.current.forward = -(dy / MAX_RADIUS);
    touchWalkRef.current.right = dx / MAX_RADIUS;
  };

  const resetStick = () => {
    pointerIdRef.current = null;
    setKnob({ x: 0, y: 0, active: false });
    touchWalkRef.current.forward = 0;
    touchWalkRef.current.right = 0;
  };

  return (
    <div className="pointer-events-auto flex flex-col items-center gap-1 select-none md:hidden">
      <div
        ref={baseRef}
        role="application"
        aria-label="Virtual 3D Movement Joystick"
        onPointerDown={(e) => {
          e.stopPropagation();
          pointerIdRef.current = e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClient(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (pointerIdRef.current !== e.pointerId) return;
          e.stopPropagation();
          updateFromClient(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          if (pointerIdRef.current !== e.pointerId) return;
          e.stopPropagation();
          resetStick();
        }}
        onPointerCancel={resetStick}
        className="relative flex h-24 w-24 touch-none items-center justify-center rounded-full border-2 border-[#8B6240]/45 bg-[#FAF6EE]/80 shadow-lg backdrop-blur-md"
      >
        {/* Cross axes guides */}
        <span className="pointer-events-none absolute inset-x-3 h-px bg-[#8B6240]/20" />
        <span className="pointer-events-none absolute inset-y-3 w-px bg-[#8B6240]/20" />

        <div
          style={{
            transform: `translate(${knob.x}px, ${knob.y}px)`,
          }}
          className={`pointer-events-none h-10 w-10 rounded-full border-2 shadow-md transition-colors ${
            knob.active
              ? "border-[#FAF6EE] bg-[#C65D3B]"
              : "border-[#FAF6EE] bg-[#2E4F3E]"
          }`}
        />
      </div>
      <span className="rounded bg-[#FAF6EE]/90 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#1F2421]">
        Move · Drag View
      </span>
    </div>
  );
}
