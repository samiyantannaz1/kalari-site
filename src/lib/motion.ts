export const isPaused = () => document.documentElement.classList.contains("paused");

export function scramble(el: HTMLElement, text: string, dur = 650) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/<>#*";
  const st = performance.now();
  const frame = (now: number) => {
    const p = Math.min(1, (now - st) / dur);
    const r = Math.floor(p * text.length);
    let out = "";
    for (let i = 0; i < text.length; i++) out += text[i] === " " || i < r ? text[i] : chars[(Math.random() * chars.length) | 0];
    el.textContent = out;
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}