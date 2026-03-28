"use client";

import { useEffect, useRef } from "react";

// Declare global window type for TypeScript
declare global {
  interface Window {
    __liquidApp?: any;
  }
}

export function LiquidEffectAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Prevent double-injection in React Strict Mode
    if (document.getElementById("liquid-script")) return;

    const script = document.createElement("script");
    script.id = "liquid-script";
    script.type = "module";
    
    // Loaded a reliable, dark abstract Unsplash image for a sleek effect
    script.textContent = `
      import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

      const canvas = document.getElementById('liquid-canvas');
      if (canvas) {
        const app = LiquidBackground(canvas);
        app.loadImage('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop');
        app.liquidPlane.material.metalness = 0.75;
        app.liquidPlane.material.roughness = 0.25;
        app.liquidPlane.uniforms.displacementScale.value = 5;
        app.setRain(false);
        window.__liquidApp = app;
      }
    `;

    document.body.appendChild(script);

    return () => {
      if (window.__liquidApp && typeof window.__liquidApp.dispose === 'function') {
        window.__liquidApp.dispose();
      }
      const existingScript = document.getElementById("liquid-script");
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 m-0 w-full h-full touch-none overflow-hidden -z-10 pointer-events-none">
      <canvas 
        ref={canvasRef} 
        id="liquid-canvas" 
        className="w-full h-full object-cover" 
      />
    </div>
  );
}