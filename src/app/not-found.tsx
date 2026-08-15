import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-page pt-24">
      <div className="container-page text-center">
        <p className="font-display text-sm font-bold uppercase tracking-brand text-signal-600 dark:text-signal-400">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-muted-fg">
          The page you&apos;re looking for may have moved or no longer exists.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center bg-signal-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-signal-600"
        >
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
