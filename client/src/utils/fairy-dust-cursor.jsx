import { useEffect, useRef } from "react";

export default function FairyDustCursor() {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const possibleColors = [
      "#FFF6A3", // firefly yellow
      "#FFE07A", // gold
      "#A8F0D6", // mint
      "#8FE8FF", // cyan
      "#C98BA8", // dress pink
      "#B8A1D9", // lavender
      "#F6F2E6", // cream white
    ];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let cursor = { x: width / 2, y: height / 2 };
    let particles = [];
    let animationFrameId;
    let lastParticleTime = 0;
    const MAX_PARTICLES = 150;

    function onWindowResize() {
      width = window.innerWidth;
      height = window.innerHeight;
    }

    function onTouchMove(e) {
      const now = Date.now();

      if (now - lastParticleTime < 30) {
        return;
      }

      if (e.touches.length > 0) {
        for (let i = 0; i < e.touches.length; i++) {
          addParticle(
            e.touches[i].clientX,
            e.touches[i].clientY,
            possibleColors[Math.floor(Math.random() * possibleColors.length)],
          );
        }
      }
    }

    function onMouseMove(e) {
      if (Math.random() > 0.2) return;

      cursor.x = e.clientX;
      cursor.y = e.clientY;

      addParticle(
        cursor.x,
        cursor.y,
        possibleColors[Math.floor(Math.random() * possibleColors.length)],
      );
    }

    function addParticle(x, y, color) {
      if (particles.length >= MAX_PARTICLES) {
        return;
      }

      const particle = new Particle();
      particle.init(x, y, color);
      particles.push(particle);
    }

    function updateParticles() {
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        if (particles[i].lifeSpan < 0) {
          particles[i].die();
          particles.splice(i, 1);
        }
      }
    }

    function loop() {
      animationFrameId = requestAnimationFrame(loop);
      updateParticles();
    }

    function Particle() {
      this.character = "*";
      this.lifeSpan = 120;
      this.initialStyles = {
        position: "absolute",
        display: "block",
        pointerEvents: "none",
        zIndex: "9999999",
        fontSize: "2.5rem",
        willChange: "transform",
      };

      this.init = function (x, y, color) {
        this.velocity = {
          x: (Math.random() < 0.5 ? -1 : 1) * (Math.random() / 2),
          y: 1,
        };

        this.position = { x: x - 10, y: y - 20 };
        this.initialStyles.color = color;

        this.element = document.createElement("span");
        this.element.innerHTML = this.character;
        applyProperties(this.element, this.initialStyles);
        this.update();

        if (containerRef.current) {
          containerRef.current.appendChild(this.element);
        }
      };

      this.update = function () {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
        this.lifeSpan--;

        this.element.style.transform = `translate3d(${this.position.x}px, ${this.position.y}px, 0) scale(${this.lifeSpan / 120})`;
      };

      this.die = function () {
        if (this.element.parentNode) {
          this.element.parentNode.removeChild(this.element);
        }
      };
    }

    function applyProperties(target, properties) {
      for (const key in properties) {
        target.style[key] = properties[key];
      }
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("resize", onWindowResize);

    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("resize", onWindowResize);

      particles.forEach((particle) => particle.die());
      particles = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="container"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 9999999,
      }}
    />
  );
}
