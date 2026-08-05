import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <SectionHeading
        docket="EXHIBIT E"
        title="Get in touch"
        description={`Reach me directly at ${siteConfig.email}, or use the form below.`}
      />
      <ContactForm />
    </div>
  );
}
