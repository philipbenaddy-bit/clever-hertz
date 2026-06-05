// portfolio/src/components/TechSphere.tsx
import React, { useEffect, useRef } from 'react';

const SKILLS = [
  'React', 'Vue.js', 'Next.js', 'TypeScript', 'JavaScript', 
  'HTML5', 'SCSS', 'Tailwind', 'Node.js', 'Python', 
  'C++', 'Docker', 'Linux', 'Splunk', 'QRadar', 
  'Wireshark', 'Nmap', 'REST APIs', 'Framer Motion', 'Three.js',
  'Git', 'CI/CD', 'Security+', 'Nessus'
];

export const TechSphere: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const radius = 180; // Radius of the sphere
    const items = itemsRef.current.filter(Boolean) as HTMLSpanElement[];
    const count = items.length;
    
    // Calculate Fibonacci sphere points
    const points: { x: number; y: number; z: number }[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2; 
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      points.push({ x: x * radius, y: y * radius, z: z * radius });
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        // Calculate mouse position relative to container center
        mouseX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        mouseY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    };

    containerRef.current.addEventListener('mousemove', handleMouseMove);
    containerRef.current.addEventListener('mouseleave', () => {
        mouseX = 0;
        mouseY = 0;
    });

    let angleX = 0;
    let angleY = 0;
    let animationFrameId: number;

    const animate = () => {
        // Smoothly interpolate towards mouse position, with a slow auto-rotation baseline
        targetX += (mouseY * 0.05 - targetX) * 0.1; 
        targetY += (-mouseX * 0.05 - targetY) * 0.1;
        
        angleX += targetX + 0.002; // Base rotation
        angleY += targetY + 0.002;

        const sinX = Math.sin(angleX);
        const cosX = Math.cos(angleX);
        const sinY = Math.sin(angleY);
        const cosY = Math.cos(angleY);

        items.forEach((item, i) => {
            const p = points[i];
            
            // Apply rotation matrix
            let rotY_x = p.x * cosY + p.z * sinY;
            let rotY_z = -p.x * sinY + p.z * cosY;
            
            let rotX_y = p.y * cosX - rotY_z * sinX;
            let rotX_z = p.y * sinX + rotY_z * cosX;

            // Calculate scale and opacity based on Z depth
            const scale = (rotX_z + radius) / (2 * radius) * 0.6 + 0.4;
            const opacity = (rotX_z + radius) / (2 * radius) * 0.8 + 0.2;

            item.style.transform = `translate3d(${rotY_x}px, ${rotX_y}px, ${rotX_z}px) scale(${scale})`;
            item.style.opacity = opacity.toString();
            // Higher z-index for items in front
            item.style.zIndex = Math.floor(rotX_z + radius).toString();
        });

        animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
        cancelAnimationFrame(animationFrameId);
        if (containerRef.current) {
             containerRef.current.removeEventListener('mousemove', handleMouseMove);
        }
    };
  }, []);

  return (
    <div 
        ref={containerRef}
        className="tech-sphere-container"
        style={{ 
            position: 'relative', 
            width: '100%', 
            height: '400px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            perspective: '1000px',
            transformStyle: 'preserve-3d'
        }}
    >
      {SKILLS.map((skill, i) => (
        <span
          key={i}
          ref={(el) => { itemsRef.current[i] = el; }}
          className="sphere-tag"
          style={{
            position: 'absolute',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--accent)',
            padding: '6px 12px',
            background: 'rgba(17, 19, 28, 0.7)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            whiteSpace: 'nowrap',
            willChange: 'transform, opacity',
            transition: 'color 0.3s, border-color 0.3s',
            cursor: 'default'
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );
};
