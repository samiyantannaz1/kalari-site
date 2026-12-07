
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactForm from "../../../components/ContactForm";
import SectionHead from "../../../components/SectionHead";
import { dicts, isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return isLocale(locale)
    ? { title: dicts[locale].nav.contact }
    : {};
}

export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const d = dicts[locale];

  const hasWhatsApp =
    site.whatsapp && site.whatsapp !== "989000000000";

  const hasEmail =
    site.email && site.email !== "hello@example.com";

  const hasSocialLinks = site.instagram || site.youtube;

  return (
    <div className="px-[5vw] pb-20">
      <SectionHead
        eyebrow="SYS.05 // CONTACT"
        title={d.contact.title}
      />

      <div className="grid gap-10 md:grid-cols-2">
        <ContactForm d={d.contact} />

        <div className="space-y-5">
          <p className="text-mut">{d.contact.note}</p>

          <div className="flex flex-wrap gap-3">
            {hasWhatsApp && (
              <a
                className="contact-chip"
             href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            )}

            {hasEmail && (
              <a
                className="contact-chip"
              href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            )}

            {site.instagram && (
              <a
                className="contact-chip"
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}

            {site.youtube && (
              <a
                className="contact-chip"
                href={site.youtube}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
            )}
          </div>

          {!hasWhatsApp && !hasEmail && !hasSocialLinks && (
            <p className="border border-line bg-panel p-4 text-sm text-mut">
              اطلاعات تماس در نسخه نهایی اینجا قرار می‌گیرند.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
