import { siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-slate-500 md:flex-row">
        <p className="docket">
          © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js.
        </p>
        <div className="flex gap-4">
          <a href={siteConfig.social.github} className="hover:text-white">
            GitHub
          </a>
          <a href={siteConfig.social.linkedin} className="hover:text-white">
            LinkedIn
          </a>
          <a href={siteConfig.social.email} className="hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
