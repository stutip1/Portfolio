import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-shell py-32 text-center">
      <p className="mb-6 text-sm uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>404</p>
      <h1 className="display-title text-6xl md:text-8xl">Page not found.</h1>
      <Link href="/" className="mt-10 inline-block underline underline-offset-4">
        Return home
      </Link>
    </section>
  );
}
