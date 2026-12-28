import { useState, useEffect, ReactNode } from 'react';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileMenu from '@/components/MobileMenu';

export const COMPANY = 'WaoCard Technologies Limited';
const CONTACT_EMAIL = 'support@waocard.com';

export const ContactLink = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#FF9500] underline underline-offset-4 hover:text-[#FFB649]">
    {CONTACT_EMAIL}
  </a>
);

export interface LegalSection {
  id: string;
  title: string;
  intro?: ReactNode;
  // `term` is the bold lead-in of a list item.
  items?: { term: string; text: ReactNode }[];
  outro?: ReactNode;
}

interface LegalPageProps {
  title: string;
  description: string;
  lastUpdated: string;
  intro: ReactNode;
  sections: LegalSection[];
}

export default function LegalPage({ title, description, lastUpdated, intro, sections }: LegalPageProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Head>
        <title>{`${title} | WaoCard`}</title>
        <meta
          key="description"
          name="description"
          content={description}
        />
      </Head>

      <Header scrolled={scrolled} toggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)} />
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main className="mx-auto max-w-3xl px-6 pt-12 pb-24 leading-relaxed text-[rgba(255,255,255,0.75)]">
        <h1 className="text-4xl md:text-5xl font-bold text-white">{title}</h1>
        <p className="mt-4 text-sm text-[rgba(255,255,255,0.6)]">
          {COMPANY} · Last updated {lastUpdated}
        </p>
        <p className="mt-8 text-lg">{intro}</p>

        <nav aria-label="On this page" className="mt-10 border-y border-[rgba(255,255,255,0.1)] py-6">
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="inline-block py-1 hover:text-[#FF9500] transition-colors">
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-12 scroll-mt-28">
            <h2 className="text-2xl font-bold text-white">{section.title}</h2>
            {section.intro && <p className="mt-4">{section.intro}</p>}
            {section.items && (
              <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-[#FF9500]">
                {section.items.map((item) => (
                  <li key={item.term}>
                    <strong className="font-semibold text-white">{item.term}.</strong> {item.text}
                  </li>
                ))}
              </ul>
            )}
            {section.outro && <p className="mt-4">{section.outro}</p>}
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
}
