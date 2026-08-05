import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-6 py-32">
      <p className="docket text-xs text-signal">404 — NOT FOUND</p>
      <h1 className="mt-4 font-display text-4xl text-white">
        This docket entry doesn't exist.
      </h1>
      <p className="mt-4 text-slate-400">
        The page you're looking for was moved, renamed, or never filed.
      </p>
      <Link
        href="/"
        className="docket mt-8 rounded-md bg-signal px-4 py-2 text-sm font-medium text-white hover:bg-signal-soft"
      >
        Return home
      </Link>
    </div>
  );
}
