export function Footer() {
  return (
    <footer id="contact" className="section-rule mt-28">
      <div className="container-shell py-16 md:py-24">
        <p className="mb-5 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
          Contact
        </p>
        <h2 className="display-title max-w-4xl text-5xl sm:text-6xl md:text-8xl">
          Let&apos;s build something useful from complex data.
        </h2>
        <div className="mt-10 flex flex-col gap-3 text-lg sm:flex-row sm:gap-8">
          <a className="underline underline-offset-4" href="mailto:stuti@example.com">
            stuti@example.com
          </a>
          <a className="underline underline-offset-4" href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="underline underline-offset-4" href="https://github.com/stutip1" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p className="mt-16 text-sm" style={{ color: "var(--muted)" }}>
          © {new Date().getFullYear()} Stuti Paudel
        </p>
      </div>
    </footer>
  );
}
