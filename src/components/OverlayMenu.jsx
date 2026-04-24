export default function OverlayMenu({ links, overlayState, onClose }) {
  const overlayClassName = [
    "overlay",
    "overlay-hugeinc",
    overlayState === "open" ? "open" : "",
    overlayState === "closing" ? "close" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={overlayClassName} aria-hidden={overlayState === "closed"}>
      <button
        type="button"
        className="overlay-close"
        onClick={onClose}
        aria-label="Close navigation menu"
      >
        Close
      </button>
      <nav>
        <ul>
          {links.map((link) => (
            <li key={link.target} className="hideit">
              <a href={`#${link.target}`} onClick={onClose}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
