import { useEffect, useRef, useState } from "react";
import { calm, media, useSeen } from "./hooks.js";

// The picture frame of the studio. It drops into place when you reach it, and real gameplay runs inside.
export function Frame({ clip, name, className = "", children, onView }) {
  const [drop, seen] = useSeen();
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (calm()) stopped.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return v.pause();
        if (stopped.current) return;
        start();
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function start() {
    const v = video.current;
    if (!v.src) v.src = media(`${clip}${v.clientHeight > v.clientWidth ? "-tall" : ""}.mp4`);
    v.play().catch(() => {});
  }
  function toggle() {
    const v = video.current;
    stopped.current = !v.paused;
    if (v.paused) start();
    else v.pause();
  }

  return (
    <div className={`frame ${className}`} data-seen={seen} ref={drop}>
      <div className="frame__rim">
        <div className="frame__view" onClick={onView}>
          <picture>
            <source media="(max-width: 700px)" srcSet={media(`${clip}-tall.webp`)} />
            <img src={media(`${clip}.webp`)} alt="" loading="lazy" decoding="async" />
          </picture>
          <video
            ref={video}
            data-on={playing}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`Gameplay from ${name}`}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        </div>
        <button
          className="frame__pause"
          type="button"
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} the ${name} video`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={playing ? "M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" : "M8 5l11 7-11 7z"} />
          </svg>
        </button>
      </div>
      {children}
    </div>
  );
}
