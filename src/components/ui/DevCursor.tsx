import React, { useEffect, useRef, useState } from "react";

export type DevCursorMode =
  | "idle"
  | "action"
  | "orbit"
  | "inspect"
  | "terminal"
  | "hidden";

export interface CursorZoneState {
  mode: DevCursorMode;
  label: string;
}

export function resolveCursorZone(target: EventTarget | null): CursorZoneState {
  if (!(target instanceof Element)) {
    return { mode: "idle", label: "" };
  }

  // Keep native I-beam totally unobstructed over inputs, code blocks, and long-form prose
  if (
    target.closest(
      "input, textarea, select, [contenteditable='true'], [data-cursor='prose'], pre code",
    )
  ) {
    return { mode: "hidden", label: "" };
  }

  const inspectHost = target.closest<HTMLElement>("[data-cursor='inspect']");
  if (inspectHost) {
    const customLabel = inspectHost.getAttribute("data-cursor-label")?.trim();
    return {
      mode: "inspect",
      label: customLabel || "VIEW",
    };
  }

  // Controls inside interactive stages/terminals should snap cleanly to action state
  if (
    target.closest(
      "button, a, summary, [role='tab'], [role='button'], [data-cursor='action']",
    )
  ) {
    return { mode: "action", label: "" };
  }

  if (target.closest("[data-cursor='orbit']")) {
    return { mode: "orbit", label: "ORBIT" };
  }

  if (target.closest("[data-cursor='terminal']")) {
    return { mode: "terminal", label: ">_ SH" };
  }

  return { mode: "idle", label: "" };
}

function isFinePointerSupported(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return fine && !reduced;
}

const DevCursor: React.FC = () => {
  const [enabled, setEnabled] = useState<boolean>(isFinePointerSupported);
  const [visible, setVisible] = useState<boolean>(false);
  const [pressed, setPressed] = useState<boolean>(false);
  const [zone, setZone] = useState<CursorZoneState>({ mode: "idle", label: "" });

  const reticleRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const hasMovedRef = useRef(false);
  const visibleRef = useRef(false);
  const pressedRef = useRef(false);
  const zoneRef = useRef<CursorZoneState>({ mode: "idle", label: "" });
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    const pointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateSupport = () => {
      const next = pointerMq.matches && !motionMq.matches;
      setEnabled(next);
      if (!next) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    updateSupport();
    pointerMq.addEventListener?.("change", updateSupport);
    motionMq.addEventListener?.("change", updateSupport);
    return () => {
      pointerMq.removeEventListener?.("change", updateSupport);
      motionMq.removeEventListener?.("change", updateSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const applyTransform = (x: number, y: number) => {
      const node = reticleRef.current;
      if (!node) return;
      node.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };

    const tick = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        currentPos.current.x = targetPos.current.x;
        currentPos.current.y = targetPos.current.y;
        applyTransform(currentPos.current.x, currentPos.current.y);
        rafIdRef.current = 0;
        return;
      }

      currentPos.current.x += dx * 0.26;
      currentPos.current.y += dy * 0.26;
      applyTransform(currentPos.current.x, currentPos.current.y);
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        if (visibleRef.current) {
          visibleRef.current = false;
          setVisible(false);
        }
        return;
      }

      if (Number.isFinite(e.clientX) && Number.isFinite(e.clientY)) {
        targetPos.current.x = e.clientX;
        targetPos.current.y = e.clientY;

        if (!hasMovedRef.current) {
          hasMovedRef.current = true;
          currentPos.current.x = e.clientX;
          currentPos.current.y = e.clientY;
          applyTransform(e.clientX, e.clientY);
        } else {
          ensureLoop();
        }
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const nextZone = resolveCursorZone(e.target);
      if (
        nextZone.mode !== zoneRef.current.mode ||
        nextZone.label !== zoneRef.current.label
      ) {
        zoneRef.current = nextZone;
        setZone(nextZone);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!pressedRef.current) {
        pressedRef.current = true;
        setPressed(true);
      }
    };

    const handlePointerUp = () => {
      if (pressedRef.current) {
        pressedRef.current = false;
        setPressed(false);
      }
    };

    const handleHide = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
      if (pressedRef.current) {
        pressedRef.current = false;
        setPressed(false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleHide);
    window.addEventListener("blur", handleHide);

    return () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      document.removeEventListener("mouseleave", handleHide);
      window.removeEventListener("blur", handleHide);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  const isVisible = visible && zone.mode !== "hidden";
  const badgeText =
    zone.mode === "orbit" && pressed ? "DRAG" : zone.label;

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      data-testid="dev-cursor"
      data-mode={zone.mode}
      data-pressed={pressed ? "true" : "false"}
      className={`dev-cursor ${isVisible ? "dev-cursor-visible" : ""}`}
    >
      {/* 4 Architectural Corner Brackets */}
      <span className="dev-cursor-frame">
        <i className="dev-cursor-corner dev-cursor-tl" />
        <i className="dev-cursor-corner dev-cursor-tr" />
        <i className="dev-cursor-corner dev-cursor-bl" />
        <i className="dev-cursor-corner dev-cursor-br" />
      </span>

      {/* Area-Aware Context Tag (offset below-right so native pointer never obscures it) */}
      {badgeText && (
        <span className="dev-cursor-badge">{badgeText}</span>
      )}
    </div>
  );
};

export default DevCursor;
