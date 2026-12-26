// Fades sections in as they scroll into view and counts the home page numbers up.
export function addMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const frames: number[] = [];
  const count = (el: HTMLElement) => {
    const full = el.dataset.full ?? (el.dataset.full = el.textContent ?? '');
    if (!full.includes("%")) return;
    const m = full.match(/\d+/);
    if (!m) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      el.textContent = full.replace(m[0], String(Math.round(Number(m[0]) * (1 - (1 - p) ** 3))));
      if (p < 1) frames.push(requestAnimationFrame(tick));
    };
    frames.push(requestAnimationFrame(tick));
  };
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll<HTMLElement>('.dark .stats b, :scope.stats b').forEach(count);
    io.unobserve(e.target);
  }), { threshold: 0.08 });
  const targets = document.querySelectorAll('main section > .wrap');
  targets.forEach(t => { t.classList.add('reveal'); io.observe(t); });
  return () => {
    io.disconnect();
    frames.forEach(cancelAnimationFrame);
    document.querySelectorAll<HTMLElement>('[data-full]').forEach(el => { el.textContent = el.dataset.full!; });
  };
}
