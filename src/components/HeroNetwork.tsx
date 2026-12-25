import { useEffect, useRef } from "react";

type Dot = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

type Pointer = {
  x: number;
  y: number;
  strength: number;
  fades: boolean;
};

function resolveScene(canvas: HTMLCanvasElement | null) {
  if (!canvas) {
    return null;
  }

  const hero = canvas.parentElement;
  const context = canvas.getContext("2d");
  if (!hero || !context) {
    return null;
  }

  return { canvas, hero, context };
}

function HeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const scene = resolveScene(canvasRef.current);
    if (!scene) {
      return;
    }
    const { canvas, hero, context } = scene;

    const theme = window.getComputedStyle(hero);
    const primaryColor = theme.getPropertyValue("--primary").trim();
    const accentColor = theme.getPropertyValue("--accent").trim();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const touchInput = window.matchMedia("(hover: none)").matches;
    const dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frame = 0;
    let isVisible = false;
    let pointer: Pointer | null = null;

    function resize() {
      const bounds = hero.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(84, Math.max(28, Math.round((width * height) / 12500)));
      dots.length = 0;
      for (let index = 0; index < count; index += 1) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          radius: 1 + Math.random() * 1.2,
        });
      }

      draw();
    }

    function draw() {
      if (width === 0 || height === 0) {
        return;
      }

      context.clearRect(0, 0, width, height);
      const positions = dots.map((dot) => {
        if (!reducedMotion) {
          dot.x += dot.vx;
          dot.y += dot.vy;
          if (dot.x < 0 || dot.x > width) dot.vx *= -1;
          if (dot.y < 0 || dot.y > height) dot.vy *= -1;
          dot.x = Math.max(0, Math.min(width, dot.x));
          dot.y = Math.max(0, Math.min(height, dot.y));
        }

        if (!pointer || pointer.strength <= 0) {
          return { x: dot.x, y: dot.y, dot };
        }

        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / 150) * pointer.strength;
        const displacement = influence * 18;

        return {
          x: dot.x + (distance ? (dx / distance) * displacement : 0),
          y: dot.y + (distance ? (dy / distance) * displacement : 0),
          dot,
        };
      });

      for (let first = 0; first < positions.length; first += 1) {
        const start = positions[first];
        for (let second = first + 1; second < positions.length; second += 1) {
          const end = positions[second];
          const distance = Math.hypot(start.x - end.x, start.y - end.y);
          if (distance < 126) {
            context.beginPath();
            context.moveTo(start.x, start.y);
            context.lineTo(end.x, end.y);
            context.strokeStyle = primaryColor;
            context.globalAlpha = (1 - distance / 126) * 0.2;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      }

      context.globalAlpha = 0.64;
      positions.forEach(({ x, y, dot }) => {
        context.beginPath();
        context.arc(x, y, dot.radius, 0, Math.PI * 2);
        context.fillStyle = accentColor;
        context.fill();
      });
      context.globalAlpha = 1;

      if (pointer?.fades) {
        pointer.strength *= 0.94;
        if (pointer.strength < 0.025) {
          pointer = null;
          hero.style.setProperty("--spotlight-opacity", "0");
        }
      }
    }

    function animate() {
      frame = 0;
      if (!isVisible || document.hidden || reducedMotion) {
        return;
      }

      draw();
      frame = window.requestAnimationFrame(animate);
    }

    function start() {
      if (!isVisible || document.hidden || reducedMotion || frame) {
        return;
      }
      frame = window.requestAnimationFrame(animate);
    }

    function stop() {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    }

    function setPointer(clientX: number, clientY: number, fades: boolean) {
      const bounds = hero.getBoundingClientRect();
      pointer = {
        x: clientX - bounds.left,
        y: clientY - bounds.top,
        strength: 1,
        fades,
      };
      hero.style.setProperty("--spot-x", `${pointer.x}px`);
      hero.style.setProperty("--spot-y", `${pointer.y}px`);
      hero.style.setProperty("--spotlight-opacity", "1");
    }

    function handlePointerMove(event: PointerEvent) {
      if (!reducedMotion && event.pointerType === "mouse") {
        setPointer(event.clientX, event.clientY, false);
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!reducedMotion && event.pointerType !== "mouse") {
        setPointer(event.clientX, event.clientY, true);
      }
    }

    function handlePointerLeave(event: PointerEvent) {
      if (event.pointerType === "mouse") {
        pointer = null;
        hero.style.setProperty("--spotlight-opacity", "0");
      }
    }

    function handleScroll() {
      if (!touchInput || reducedMotion || !isVisible) {
        return;
      }

      const bounds = hero.getBoundingClientRect();
      const y = Math.max(0, Math.min(height, window.innerHeight / 2 - bounds.top));
      pointer = { x: width / 2, y, strength: 0.42, fades: true };
      hero.style.setProperty("--spot-x", `${pointer.x}px`);
      hero.style.setProperty("--spot-y", `${pointer.y}px`);
      hero.style.setProperty("--spotlight-opacity", "1");
    }

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        start();
      } else {
        stop();
      }
    });

    resizeObserver.observe(hero);
    visibilityObserver.observe(hero);
    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("pointerdown", handlePointerDown);
    hero.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerdown", handlePointerDown);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    };
  }, []);

  return <canvas aria-hidden="true" className="hero-network" ref={canvasRef} />;
}

export default HeroNetwork;
