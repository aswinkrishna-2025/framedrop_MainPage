import { FRAMEDROP, INTERACTIVE, INTERACTIVE_E, MARK } from "../logo-paths.js";

// mark on the left, name on the right
export function Logo() {
  return (
    <svg
      className="logo"
      viewBox="0 0 640 150"
      role="img"
      aria-label="FrameDrop Interactive"
      fillRule="evenodd"
    >
      <path className="logo__mark" d={MARK} transform="translate(2 0) scale(.353) translate(-392 -189)" />
      <path
        className="logo__name"
        d={FRAMEDROP}
        transform="translate(112 27) scale(.86) translate(-208 -657)"
      />
      <path
        className="logo__sub"
        d={INTERACTIVE}
        transform="translate(113 107) scale(.86) translate(-298 -782)"
      />
      <path
        className="logo__sub"
        d={INTERACTIVE_E}
        transform="translate(113 107) scale(.86) translate(-298 -782)"
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <svg className="wordmark" viewBox="208 657 611 81" aria-hidden="true" fillRule="evenodd">
      <path d={FRAMEDROP} />
    </svg>
  );
}
