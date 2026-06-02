import { useEffect, useRef, useState } from "react";

export function Scene3D() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden bg-background"
    >
      {/* 
        1. Architectural Grid 
        Une grille très fine qui rappelle l'aspect "Architectes" et la rigueur d'ingénierie.
        Elle s'estompe vers les bords pour rester subtile.
      */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--foreground) 1px, transparent 1px),
            linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem',
          maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
        }}
      />

      {/* 
        2. Dynamic Glow Orbs 
        Des halos lumineux (flous) qui suivent légèrement la souris, 
        représentant les "flux", la scalabilité et l'énergie du cloud.
      */}
      <div 
        className="absolute inset-0 transition-transform duration-1000 ease-out opacity-40 mix-blend-screen"
        style={{
          background: `
            radial-gradient(circle 800px at ${mousePos.x * 100}% ${mousePos.y * 100}%, var(--primary-glow), transparent 60%),
            radial-gradient(circle 600px at ${(1 - mousePos.x) * 100}% ${(1 - mousePos.y) * 100}%, var(--accent), transparent 50%)
          `,
        }}
      />

      {/* 
        3. Glass/Noise Overlay 
        Un grain très fin pour donner une texture "premium" et "matériau", 
        cassant l'aspect trop lisse du digital.
      */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* 
        4. Vignette
        Assombrit les bords pour concentrer le regard au centre (sur le texte)
      */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_100%)] pointer-events-none" />
    </div>
  );
}