export default function ComingSoonPage() {
  return (
    <main className="cs-stage">
      <div className="cs-glow-wrap" aria-hidden="true">
        <div className="cs-glow-layer cs-glow-indigo" />
        <div className="cs-glow-layer cs-glow-saffron" />
      </div>

      <section className="cs-content" aria-label="Status">
        <svg
          className="cs-ornament"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 3L20.75 15.25L33 18L20.75 20.75L18 33L15.25 20.75L3 18L15.25 15.25L18 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 10.5L15.5 15.5M25.5 10.5L20.5 15.5M25.5 25.5L20.5 20.5M10.5 25.5L15.5 20.5"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx="18" cy="18" r="1.6" fill="currentColor" />
        </svg>

        <h1 className="cs-headline">Something is coming</h1>
        <p className="cs-subline">Stay tuned.</p>
      </section>
    </main>
  );
}
