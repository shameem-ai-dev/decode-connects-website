import React, { useRef, useEffect } from 'react';

export default function ThreeDCard({ src, isVideo = false, title = 'Decode Connects' }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefReduced) return;

    function onMove(e) {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const rx = (dy / rect.height) * -12;
      const ry = (dx / rect.width) * 12;
      el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }

    function onLeave() {
      el.style.transform = `rotateX(0deg) rotateY(0deg)`;
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="relative perspective-1000">
        <div
          ref={cardRef}
          className="rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 transition-transform duration-200"
          style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}
        >
          <div className="h-60 bg-black/60">
            {isVideo ? (
              <video src={src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
            ) : (
              <img src={src} alt="" className="w-full h-full object-cover" />
            )}
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold">{title}</div>
                <div className="text-xs text-slate-400">Cinematic • Growth • Automation</div>
              </div>
              <div className="text-xs text-slate-400">Live</div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 px-3 py-2 rounded-lg bg-emerald-400 text-slate-900 font-semibold">Message</button>
              <button className="px-3 py-2 rounded-lg border border-slate-700">Demo</button>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="w-full h-full rounded-2xl" style={{ filter: 'blur(24px)', background: 'linear-gradient(135deg,#06b6d4aa,#10b98155)' }} />
        </div>
      </div>
    </div>
  );
}
