import { useEffect, useRef, useState } from "react";
import { GAMES } from "../data.js";
import { calm, media } from "./hooks.js";

const TAGS = [
  ["snow", GAMES.snowball],
  ["hide", GAMES.ollichu],
  ["cricket", GAMES.cricket],
  ["football", GAMES.panthukali],
  ["pens", GAMES.pen],
];

// How the village sits in its box: wide beside the words on a computer, alone below them on a phone.
const WIDE = { dist: 43, x: 0, y: 1.2, z: 1.2, fov: 24, fit: 1.98, shift: [0.187, 0.045] };
const TALL = { dist: 43, x: 0.1, y: 1.6, z: 1.7, fov: 24, fit: 1.23, shift: [0, 0] };

const has3d = () => {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
};

export function Village() {
  const box = useRef(null);
  const canvas = useRef(null);
  const tags = useRef(null);
  const [state, setState] = useState("wait"); // wait, live or still

  useEffect(() => {
    if (calm() || !has3d() || navigator.connection?.saveData) {
      setState("still");
      return;
    }
    let api,
      raf = 0,
      last = 0,
      seen = true,
      gone = false,
      slow = 0,
      count = 0,
      dpr = Math.min(devicePixelRatio || 1, 2),
      held = null;
    const el = box.current,
      cv = canvas.current;
    const size = () => {
      const { clientWidth: w, clientHeight: h } = el;
      Object.assign(api.view, w / h > 1.25 ? WIDE : TALL);
      api.resize(w, h, dpr);
    };
    const place = () => {
      const { clientWidth: w, clientHeight: h } = el;
      for (const a of tags.current.children) {
        const [x, y] = api.spot(a.dataset.spot),
          half = a.offsetWidth / 2 + 8;
        const px = Math.min(Math.max(x * w, half), w - half);
        a.style.transform = `translate(${px.toFixed(1)}px, ${Math.min(y * h, h - 8).toFixed(1)}px) translate(-50%, -100%)`;
      }
    };
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // draw fewer pixels when the device can't keep up
      if (api.time > 2 && now - last < 1) {
        count += 1;
        slow += dt;
        if (count === 50) {
          if (slow / count > 0.024 && dpr > 1) {
            dpr = Math.max(1, dpr - 0.35);
            size();
          }
          count = slow = 0;
        }
      }
      api.step(dt);
      api.render();
      place();
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!api || gone || !seen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      run();
    });
    const ro = new ResizeObserver(() => api && size());
    const move = (e) => {
      if (!api) return;
      if (held) api.drag(held.from + ((e.clientX - held.x) / el.clientWidth) * 2.2);
      else if (e.pointerType === "mouse")
        api.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    };
    const down = (e) => {
      if (api) held = { x: e.clientX, from: api.angle };
    };
    const up = () => {
      held = null;
    };
    import("../village/scene.js")
      .then(({ createVillage }) => {
        if (gone) return;
        api = createVillage(cv, { quality: innerWidth < 700 ? 0.5 : 1 });
        size();
        io.observe(el);
        ro.observe(el);
        setState("live");
        if (import.meta.env.DEV) window.__village = api;
      })
      .catch(() => setState("still"));
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    cv.addEventListener("pointerdown", down);
    document.addEventListener("visibilitychange", run);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      document.removeEventListener("visibilitychange", run);
      api?.dispose();
    };
  }, []);

  return (
    <div className="village" data-state={state} ref={box}>
      <canvas
        ref={canvas}
        role="img"
        aria-label="A small Kerala village standing up out of a picture frame. Children throw snowballs, play cricket and football, and hide from the one who counts at the tree. Two pens fight in front."
      />
      {state === "still" && (
        <picture>
          <source media="(max-width: 900px)" srcSet={media("village-tall.webp")} />
          <img src={media("village-wide.webp")} alt="" />
        </picture>
      )}
      <nav className="village__tags" aria-label="Games in the picture" ref={tags}>
        {TAGS.map(([spot, g]) => (
          <a key={g.id} href={`#${g.id}`} data-spot={spot}>
            {g.name}
          </a>
        ))}
      </nav>
    </div>
  );
}
