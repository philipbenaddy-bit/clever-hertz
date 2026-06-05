// portfolio/src/components/TextScramble.tsx
import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';

interface TextScrambleProps {
  text: string;
  duration?: number;
  trigger?: 'hover' | 'scroll' | 'mount';
  className?: string;
}

export const TextScramble: React.FC<TextScrambleProps> = ({ 
  text, 
  duration = 1200, 
  trigger = 'mount',
  className = '' 
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [hasScrambled, setHasScrambled] = useState(false);

  const scramble = () => {
    if (!containerRef.current) return;
    
    const length = text.length;
    let startTime: number | null = null;
    const element = containerRef.current;

    const tick = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      let outputHtml = '';
      for (let i = 0; i < length; i++) {
        if (text[i] === ' ') {
          outputHtml += ' ';
          continue;
        }

        const charThreshold = (i / length) * 0.7 + 0.15;
        
        if (progress >= charThreshold) {
          outputHtml += `<span class="char resolved">${text[i]}</span>`;
        } else {
          const randomGlyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          outputHtml += `<span class="char scrambling">${randomGlyph}</span>`;
        }
      }
      
      element.innerHTML = outputHtml;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (trigger === 'mount') {
      scramble();
      setHasScrambled(true);
    } else if (trigger === 'scroll') {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasScrambled) {
          setTimeout(scramble, 150);
          setHasScrambled(true);
          observer.disconnect();
        }
      }, { threshold: 0.1 });
      
      if (containerRef.current) {
        observer.observe(containerRef.current);
      }
      return () => observer.disconnect();
    }
  }, [trigger, text, duration, hasScrambled]);

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      scramble();
    }
  };

  // Initial render with random glyphs if scroll triggered, otherwise the real text
  return (
    <span 
      ref={containerRef} 
      className={`scramble-text ${className}`}
      onMouseEnter={handleMouseEnter}
      dangerouslySetInnerHTML={trigger === 'scroll' && !hasScrambled ? { __html: text.split('').map(c => c === ' ' ? ' ' : `<span class="char scrambling">${GLYPHS[Math.floor(Math.random() * GLYPHS.length)]}</span>`).join('') } : undefined}
    >
      {trigger !== 'scroll' || hasScrambled ? text : null}
    </span>
  );
};
