import { useEffect, useRef } from 'react';

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const characters =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/~';
    const fontSize = 16;

    let columns = 0;
    let drops: number[] = [];

    const initDrops = (colCount: number) => {
      drops = Array.from({ length: colCount }, () => Math.floor(Math.random() * -40));
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;

      const nextColumns = Math.max(1, Math.floor(canvas.width / fontSize));
      if (nextColumns !== columns) {
        columns = nextColumns;
        initDrops(columns);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationFrameId: number;
    let lastTime = 0;
    const fps = 20;
    const interval = 1000 / fps;

    const draw = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;

      if (deltaTime > interval) {
        // Pudarkan jejak karakter sebelumnya secara bertahap tanpa menambah kotak gelap solid
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();

        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
          const char = characters[Math.floor(Math.random() * characters.length)];
          const brightness = (Math.random() * 0.45 + 0.25).toFixed(2);

          // Warna ungu/lavender lembut agar selaras dengan aksen Skills & Expertise
          ctx.fillStyle = `rgba(192, 132, 252, ${brightness})`;

          const x = i * fontSize;
          const y = drops[i] * fontSize;
          ctx.fillText(char, x, y);

          if (y > canvas.height && Math.random() > 0.96) {
            drops[i] = Math.floor(Math.random() * -15);
          }

          drops[i]++;
        }

        lastTime = currentTime;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-35 pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    />
  );
}