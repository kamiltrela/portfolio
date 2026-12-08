import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-8">
      <p className="font-mono text-xs text-muted">404</p>
      <h1 className="mt-2 text-2xl font-semibold">Nothing here.</h1>
      <Link href="/" className="mt-6 inline-block text-sm text-accent hover:underline">
        ← Back home
      </Link>
    </section>
  );
}
