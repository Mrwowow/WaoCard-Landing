import { useState, useEffect, ReactNode } from 'react';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileMenu from '@/components/MobileMenu';

// Keep this in step with the platform policy in the WaoBiz repo
// (lib/platform-legal.ts), which also covers the WaoCard app.
const COMPANY = 'WaoCard Technologies Limited';
const CONTACT_EMAIL = 'support@waocard.com';
const LAST_UPDATED = 'December 28, 2026';

const ContactLink = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#FF9500] underline underline-offset-4 hover:text-[#FFB649]">
    {CONTACT_EMAIL}
  </a>
);

interface PolicySection {
  id: string;
  title: string;
  intro?: ReactNode;
  // `term` is the bold lead-in of a list item.
  items?: { term: string; text: ReactNode }[];
  outro?: ReactNode;
}

const sections: PolicySection[] = [
  {
    id: 'collect',
    title: 'Information we collect',
    intro: 'What we collect depends on which parts of WaoCard you use.',
    items: [
      { term: 'Account and profile', text: 'Your name, mobile number, email address and password. You can also add a photo, date of birth and address.' },
      { term: 'Wallet and purchases', text: 'Top-ups, payments, airtime, data and bill purchases, hotel bookings, event tickets, and the phone, meter or smartcard numbers you enter for them.' },
      { term: 'Card payments', text: 'When you top up by card, you enter your card details on the checkout page of Paystack, our payment processor. We receive the result of the payment, not your full card number.' },
      { term: 'Store cards and gifts', text: 'The store cards you hold, your points and rewards, your reviews, and the gifts you send or receive. To send a gift you give us the recipient’s mobile number and, if you choose, their name, email, a message and a photo.' },
      { term: 'Estate, campus and association services', text: 'Information needed to link you to your estate, school or association and use its services. This can include bills, fees, complaints, visitor details, incident reports, dues, savings and loan applications, and next-of-kin or guarantor details.' },
      { term: 'WaoWao and Network', text: 'Your character, posts, comments, connections, connection requests, invites, activity, points and level.' },
      { term: 'Device information', text: 'A notification token and your device platform if you allow notifications, plus technical information such as your IP address when the app or website contacts our servers.' },
    ],
  },
  {
    id: 'permissions',
    title: 'Phone permissions',
    intro: 'WaoCard uses these only if you allow them. You can change your choice at any time in your phone’s settings.',
    items: [
      { term: 'Location', text: 'Used to show businesses near you. If you turn on nearby alerts, your phone also checks in the background whether you have reached a business where you hold a store card, even when the app is closed. When you arrive, the app tells us which business location you reached. If you send a campus SOS, your precise location goes to your school and keeps updating until the SOS ends. You can also attach your location to an incident report.' },
      { term: 'Contacts', text: 'Used so you can pick a phone number instead of typing it. Your address book is read on your phone and is not uploaded. We receive only the details of the person you choose.' },
      { term: 'Camera and photos', text: 'Used to scan codes and cards, and to add the pictures you choose to your profile, cards, gifts or posts.' },
      { term: 'Camera and microphone for live events', text: 'If you stream an event, your video and sound are sent to the people watching it.' },
      { term: 'Bluetooth', text: 'Used to find WaoCard users near you. Phones exchange a code that changes about every 15 minutes, and we use the codes to show profiles. We do not use Bluetooth to work out your location.' },
      { term: 'NFC', text: 'Used to read tags for gifts and cards.' },
      { term: 'Face or fingerprint unlock', text: 'Your phone does the check and tells the app only whether it succeeded. We never receive your face or fingerprint data.' },
    ],
  },
  {
    id: 'steps',
    title: 'Step and fitness data',
    intro: 'If you turn on WaoFit step goals, WaoCard asks to read your daily step count from Apple Health or Health Connect. We read only steps, and we never write to either one.',
    items: [
      { term: 'What we keep', text: 'The app sends your step totals for the last seven days. We store the date and total only for days when you reach the step goal, currently 10,000 steps. Totals for other days are not stored.' },
      { term: 'Who sees it', text: 'Only you see your step counts. If you share your goal or join a Fit Squad, others see how many goal days you have reached.' },
      { term: 'Gym check-ins', text: 'If you link a gym membership, we use your check-ins at that gym to show your sessions and streaks, track your goals and award points.' },
      { term: 'Weight and body goals', text: 'Your gym may record your weight and other body measurements in its own WaoBiz records. If you link your membership and set a target weight, we store your target and starting weight, and read your latest weight from your gym’s records to show your progress and award points. Your gym’s authorised staff can see the measurements it records. Other WaoCard users never see your weight. If you share your goal, they see only your progress as a percentage. We do not sell weight data or use it for advertising.' },
      { term: 'Deleting weight data', text: 'We keep your past goals until you ask us to delete them. Email us to delete your goal data. For measurements held by your gym, you can also contact the gym.' },
      { term: 'What we never do', text: 'We do not sell step data, use it for advertising, share it with businesses on WaoCard, or use it for decisions about credit, insurance or eligibility.' },
      { term: 'Turning it off', text: 'Remove step permission in Health Connect on Android, or in Apple Health under your profile, Apps, WaoCard on iPhone. Email us to delete step data we already hold.' },
    ],
    outro: 'Our use of information received from Health Connect adheres to the Health Connect Permissions policy, including its Limited Use requirements. Data read from Apple Health is handled in line with Apple’s HealthKit rules.',
  },
  {
    id: 'cards-on-your-phone',
    title: 'Cards saved on your phone',
    intro: 'Cards you add to the Cards section, such as bank, loyalty and ID cards, are saved on your phone and not in your WaoCard account. That includes every detail you type in. They stay there after you sign out, until you delete them or remove the app, and may be included in your phone’s own backups. Use a screen lock to protect them.',
    items: [
      { term: 'Scan with AI', text: 'If you use this option, your photo of the card is sent through our servers to an AI provider that reads the printed details. We do not store the photo or the details on our servers. If you would rather not send a photo, type the details in instead.' },
      { term: 'Brand logos', text: 'To find a logo for your card, we look up the name of the company that issued it.' },
    ],
  },
  {
    id: 'use',
    title: 'How we use your information',
    items: [
      { term: 'To provide WaoCard', text: 'We run your account, process payments and bookings, deliver gifts, and connect you to the businesses and services you choose. We do this to carry out our agreement with you.' },
      { term: 'With your consent', text: 'We use phone permissions, step data and optional marketing only when you agree. You can withdraw your consent at any time.' },
      { term: 'To keep WaoCard safe and improve it', text: 'We prevent fraud and abuse, fix problems, answer support requests and make the service better. These are our legitimate interests.' },
      { term: 'To meet legal duties', text: 'We keep and disclose records where the law requires it.' },
    ],
  },
  {
    id: 'share',
    title: 'Who we share it with',
    intro: 'We do not sell your personal information. We share it only as described here.',
    items: [
      { term: 'Businesses and organisations you deal with', text: 'A shop, hotel, event organiser, gym, estate, school or association receives the information it needs to serve you, such as your name, contact details and activity with it. It may also have its own privacy policy.' },
      { term: 'Other WaoCard users', text: 'Others can see what you post or share, your public Wao Profile Card, and your profile when you are discoverable nearby. In WaoWao, other players see your area, never your street or exact position. People you send gifts to see your name and message.' },
      { term: 'Service providers', text: 'Companies help us with hosting, payments, airtime and bills, text messages, email, notifications, image storage, live video, maps, brand logos and AI card scanning. They receive the information needed for that work.' },
      { term: 'Legal and safety reasons', text: 'We may share information when the law requires it, or to protect our users, the public or our rights.' },
      { term: 'Business changes', text: 'If we are part of a merger, acquisition or sale, information may be transferred. We will notify affected users.' },
    ],
    outro: 'Some providers process information outside your country. When that happens, we take appropriate steps to keep it protected under this policy and applicable law.',
  },
  {
    id: 'choices',
    title: 'Your choices and rights',
    items: [
      { term: 'In the app', text: 'You can edit your profile, delete your posts, and turn off nearby alerts. In Network settings you can stop being discoverable, choose what people see, and block users.' },
      { term: 'Your data rights', text: 'Depending on where you live, you can ask to access, correct, export or delete your information, and you can object to or restrict some uses. In Nigeria, these rights come from the Nigeria Data Protection Act.' },
      { term: 'Deleting your account', text: <>Email <ContactLink /> from the email address on your account, or include your registered mobile number, and ask us to delete your account. We may need to confirm it is you. Tell us if you have money left in your wallet.</> },
      { term: 'Complaints', text: 'Please contact us first so we can try to help. You can also complain to your data protection authority, which in Nigeria is the Nigeria Data Protection Commission.' },
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    intro: 'We keep your information while your account is active and for as long as we need it to provide WaoCard. After you ask us to delete it, we may keep some records, such as payment records, where we need them for legal or accounting reasons, to resolve disputes or to prevent fraud.',
  },
  {
    id: 'security',
    title: 'Security',
    intro: 'We use safeguards that include encryption in transit and access controls. No system is completely secure, so keep your password private and tell us straight away if you think someone else has used your account.',
  },
  {
    id: 'website',
    title: 'This website',
    intro: 'This website uses your browser’s local storage to remember a sign-in. It loads fonts from Google, and event pages can load Google Maps, so Google receives your IP address and browser details.',
  },
  {
    id: 'children',
    title: 'Children',
    intro: 'WaoCard is not directed at children under 16, and we do not knowingly collect their personal information. If you believe a child has given us information, contact us and we will delete it.',
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    intro: 'We may update this policy. We will post the new version here and change the date at the top. If a change is significant, we may also tell you by email or in the app.',
  },
  {
    id: 'contact',
    title: 'Contact us',
    intro: <>For questions or requests about your information, email {COMPANY} at <ContactLink />.</>,
  },
];

export default function Privacy() {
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
        <title>Privacy Policy | WaoCard</title>
        <meta
          key="description"
          name="description"
          content="What information WaoCard collects, how it is used and shared, and the choices you have."
        />
      </Head>

      <Header scrolled={scrolled} toggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)} />
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main className="mx-auto max-w-3xl px-6 pt-12 pb-24 leading-relaxed text-[rgba(255,255,255,0.75)]">
        <h1 className="text-4xl md:text-5xl font-bold text-white">Privacy Policy</h1>
        <p className="mt-4 text-sm text-[rgba(255,255,255,0.6)]">
          {COMPANY} · Last updated {LAST_UPDATED}
        </p>
        <p className="mt-8 text-lg">
          This policy explains what {COMPANY} (“we”, “us”) collects when you use the WaoCard app and this
          website, why we collect it, who we share it with, and the choices you have.
        </p>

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
