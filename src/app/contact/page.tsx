import type { Metadata } from "next";
import { Github, Linkedin, Mail } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Contact" };

const links = [
  { href: siteConfig.social.email, label: siteConfig.email, icon: Mail },
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: siteConfig.social.github, label: "GitHub", icon: Github },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <SectionHeading
        docket="EXHIBIT E"
        title="Get in touch"
        description="The best way to reach me is by email. I'm looking for Summer 2027 internships in economic consulting, antitrust, and data analytics."
      />
      <ul className="space-y-3">
        {links.map(({ href, label, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              className="flex items-center gap-3 rounded-md border border-white/10 px-4 py-3 text-slate-200 transition hover:border-signal/50"
            >
              <Icon size={16} /> {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
