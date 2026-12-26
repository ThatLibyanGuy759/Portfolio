import { useEffect, useRef, useState } from 'react';

const W = 800, H = 420, SIZE = 58;
type Pt = { x: number; y: number };
const spot = (): Pt => ({ x: 90 + Math.random() * (W - 180), y: 40 + Math.random() * (H - 80) });

export default function Field() {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef<Pt | null>(null);
  const keys = useRef(new Set<string>());
  const [score, setScore] = useState(0);
  const [manual, setManual] = useState(true);
  const manualRef = useRef(false);
  manualRef.current = manual;

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bot = { x: W / 2, y: H / 2, a: 0, spin: 0 };
    const balls = Array.from({ length: 6 }, spot);
    let raf = 0, last = 0, visible = true;

    const draw = () => {
      const red = document.documentElement.dataset.alliance === 'red';
      c.fillStyle = '#4b5068'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#d92f3a'; c.fillRect(0, 0, 36, H);
      c.fillStyle = '#2f3bb0'; c.fillRect(W - 36, 0, 36, H);
      c.strokeStyle = '#ffffff55'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke();
      c.beginPath(); c.arc(W / 2, H / 2, 60, 0, Math.PI * 2); c.stroke();
      for (const b of balls) {
        c.fillStyle = '#ffc93c'; c.beginPath(); c.arc(b.x, b.y, 13, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff6'; c.beginPath(); c.arc(b.x - 4, b.y - 4, 4, 0, Math.PI * 2); c.fill();
      }
      if (target.current) {
        c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([6, 6]);
        c.beginPath(); c.moveTo(bot.x, bot.y); c.lineTo(target.current.x, target.current.y); c.stroke();
        c.setLineDash([]);
      }
      c.save(); c.translate(bot.x, bot.y); c.rotate(bot.a);
      const h = SIZE / 2;
      c.fillStyle = '#111';
      for (const [wx, wy] of [[-h - 4, -h - 4], [h - 14, -h - 4], [-h - 4, h - 6], [h - 14, h - 6]]) c.fillRect(wx, wy, 18, 10);
      c.fillStyle = red ? '#d92f3a' : '#2f3bb0'; c.strokeStyle = '#fff'; c.lineWidth = 3;
      c.beginPath(); c.roundRect(-h, -h, SIZE, SIZE, 10); c.fill(); c.stroke();
      c.fillStyle = '#c9cedd'; c.fillRect(-h + 11, -h + 11, SIZE - 22, SIZE - 22);
      c.fillStyle = '#0e1236'; c.fillRect(h - 12, -14, 8, 28);
      c.restore();
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = "900 18px 'Big Shoulders Display', sans-serif";
      c.fillText('3739', bot.x, bot.y + 6);
    };

    const step = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05); last = now;
      const k = keys.current;
      let dx = (k.has('right') ? 1 : 0) - (k.has('left') ? 1 : 0);
      let dy = (k.has('down') ? 1 : 0) - (k.has('up') ? 1 : 0);
      if (dx || dy) target.current = null;
      else {
        let goal = target.current;
        if (!goal && !manualRef.current && !still) goal = balls.reduce((a, b) => Math.hypot(a.x - bot.x, a.y - bot.y) < Math.hypot(b.x - bot.x, b.y - bot.y) ? a : b);
        if (goal) {
          const d = Math.hypot(goal.x - bot.x, goal.y - bot.y);
          if (d > 6) { dx = (goal.x - bot.x) / d; dy = (goal.y - bot.y) / d; } else target.current = null;
        }
      }
      if (dx || dy) {
        const len = Math.hypot(dx, dy), speed = manualRef.current ? 260 : 130;
        bot.x = Math.max(70, Math.min(W - 70, bot.x + (dx / len) * speed * dt));
        bot.y = Math.max(34, Math.min(H - 34, bot.y + (dy / len) * speed * dt));
        const want = Math.atan2(dy, dx);
        bot.a += Math.atan2(Math.sin(want - bot.a), Math.cos(want - bot.a)) * Math.min(1, dt * 10);
      }
      balls.forEach((b, i) => {
        if (Math.hypot(b.x - bot.x, b.y - bot.y) < 40) { balls[i] = spot(); setScore(s => s + 1); }
      });
      draw();
      raf = visible ? requestAnimationFrame(step) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(step); }
    });
    io.observe(canvas);
    canvas.focus({ preventScroll: true });
    raf = requestAnimationFrame(step);
    return () => { visible = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const names: Record<string, string> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
  const key = (e: React.KeyboardEvent, down: boolean) => {
    const n = names[e.key];
    if (!n) return;
    e.preventDefault();
    if (down) { keys.current.add(n); setManual(true); } else keys.current.delete(n);
  };

  return <div className="field">
    <div className="field-bar">
      <span className="score">Balls collected: <b>{score}</b></span>
      <span className="mode">{manual ? 'You are driving' : 'Autonomous mode'}</span>
      {manual && <button type="button" className="swap" onClick={() => { setManual(false); target.current = null; }}>Let it drive itself</button>}
    </div>
    <canvas ref={ref} width={W} height={H} tabIndex={0} aria-label="Robot driving field. Tap to send the robot somewhere, or use the arrow keys."
      onKeyDown={e => key(e, true)} onKeyUp={e => key(e, false)} onBlur={() => keys.current.clear()}
      onPointerDown={e => {
        const r = e.currentTarget.getBoundingClientRect();
        target.current = { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
        setManual(true);
        e.currentTarget.focus({ preventScroll: true });
      }} />
  </div>;
}
