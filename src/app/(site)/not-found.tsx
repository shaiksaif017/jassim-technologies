import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-navy-grad on-dark flex min-h-[80svh] items-center pt-24 text-ivory">
      <div className="an-container text-center">
        <p className="t-eyebrow">Page not found</p>
        <h1 className="t-display mt-6"><span className="text-metal">404</span></h1>
        <p className="t-lead mx-auto mt-6 max-w-md">This page does not exist. Let&rsquo;s get you back.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-gold">Home</Link>
          <Link href="/contact" className="btn btn-outline">Start a Project</Link>
        </div>
      </div>
    </section>
  );
}
