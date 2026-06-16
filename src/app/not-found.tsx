import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-pad bg-icy-cream flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-sm">
        <p className="text-7xl mb-6">🥗</p>
        <h1 className="stamp-heading text-4xl text-kale-dark mb-4">
          404 — Page not found.
        </h1>
        <p className="text-base text-kale-black/60 mb-8">
          This page seems to have gone missing. Unlike our deliveries, which arrive on time.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
