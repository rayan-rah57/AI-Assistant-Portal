"use client";

/**
 * Skip-to-content link for keyboard accessibility.
 * Must be a Client Component because it uses CSS :focus state
 * (handled via className, no JS event handlers needed).
 */
export default function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
  );
}
