import { createContext, useContext, useMemo, useState } from "react";
import { media } from "./hooks.js";

// Five kids hide on the page, because one of the games is hide and seek.
export const HIDERS = ["star", "coconut", "seven", "plaits", "umbrella"];
const Hunt = createContext(null);
export const useHunt = () => useContext(Hunt);

export function HuntProvider({ children }) {
  const [found, setFound] = useState([]);
  const value = useMemo(
    () => ({ found, find: (id) => setFound((f) => (f.includes(id) ? f : [...f, id])) }),
    [found],
  );
  return <Hunt.Provider value={value}>{children}</Hunt.Provider>;
}

export function Hider({ id, className = "" }) {
  const { found, find } = useHunt();
  const out = found.includes(id);
  return (
    <button
      type="button"
      className={`hider hider--${id} ${className}`}
      data-out={out}
      onClick={() => find(id)}
      aria-label={out ? "You found this kid" : "A kid is hiding here"}
    >
      <img src={media(`kid-${id}.webp`)} alt="" loading="lazy" decoding="async" />
      {out && (
        <span className="hider__say" lang="ml">
          കണ്ടു!
        </span>
      )}
    </button>
  );
}

export function HuntScore() {
  const { found } = useHunt();
  const n = found.length;
  return (
    <div className="score" aria-live="polite">
      <ul aria-hidden="true">
        {HIDERS.map((id) => (
          <li key={id} data-out={found.includes(id)}>
            <img src={media(`kid-${id}.webp`)} alt="" loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
      <p>
        {n === 0 && "Five kids are hiding on this page. Tap one when you see it."}
        {n > 0 && n < 5 && `You found ${n} of 5. ${5 - n === 1 ? "One is" : `${5 - n} are`} still hiding.`}
        {n === 5 && "You found all five. You count next."}
      </p>
    </div>
  );
}

export function HuntToast() {
  const { found } = useHunt();
  if (!found.length) return null;
  return (
    <p className="toast" key={found.length} aria-hidden="true">
      <span lang="ml">കണ്ടു!</span> {found.length} of 5
    </p>
  );
}
