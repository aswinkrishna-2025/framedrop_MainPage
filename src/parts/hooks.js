import { useEffect, useRef, useState } from "react";

// true once the element has come into view (stays true)
export function useSeen(options = { rootMargin: "0px 0px -22% 0px" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setSeen(true);
      io.disconnect();
    }, options);
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

// a file from public/media, also when the site is not at the top of its address
export const media = (file) => `${import.meta.env.BASE_URL}media/${file}`;

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
