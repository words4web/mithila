import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <span className="font-serif text-7xl font-bold text-accent">404</span>
      <h1 className="mt-4 font-serif text-3xl font-bold text-primary sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        The page you are looking for might have been moved or does not exist.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href={ROUTES.HOME}
          className="rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-primary-light"
        >
          Back to Home
        </Link>
        <Link
          href={ROUTES.MENU}
          className="rounded-md border border-accent px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary hover:bg-accent/15"
        >
          View Menu
        </Link>
      </div>
    </section>
  );
}
