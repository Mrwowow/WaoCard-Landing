import Link from 'next/link';
import LegalPage, { COMPANY, ContactLink, LegalSection } from '@/components/LegalPage';

const PrivacyLink = () => (
  <Link href="/privacy" className="text-[#FF9500] underline underline-offset-4 hover:text-[#FFB649]">
    Privacy Policy
  </Link>
);

const sections: LegalSection[] = [
  {
    id: 'account',
    title: 'Your account',
    items: [
      { term: 'Who can use WaoCard', text: 'You must be at least 16. If you are under 18, you need permission from a parent or guardian.' },
      { term: 'Your details', text: 'Give accurate information and keep it up to date, especially your mobile number. Gifts and some services are linked to it.' },
      { term: 'Keeping it safe', text: <>Keep your password private and use a screen lock. If you think someone else has used your account, tell us straight away at <ContactLink />.</> },
    ],
  },
  {
    id: 'wallet',
    title: 'Wallet and payments',
    items: [
      { term: 'Topping up', text: 'Card top-ups are processed by Paystack. We show any fee before you pay.' },
      { term: 'Paying', text: 'When you confirm a payment, you authorise us to take the amount shown from your wallet. Check the details first, especially phone, meter and smartcard numbers. We may not be able to reverse airtime, data or bills sent to a number you entered by mistake.' },
      { term: 'If something goes wrong', text: 'Contact us as soon as you can about a payment that failed, was charged twice or was not yours. We will look into it and correct our mistakes.' },
    ],
  },
  {
    id: 'gifts',
    title: 'Gifts, sprays, points and rewards',
    items: [
      { term: 'Gifts', text: 'Only the person with the mobile number you enter can claim a gift. A gift that is not claimed before it expires is returned to you. Once claimed, a gift can be spent only at the business it was bought for.' },
      { term: 'Sprays', text: 'Sprays can be held until the celebrant collects them. If they are not collected in time, we return the spray amount, but not any card payment fee.' },
      { term: 'Points and Respect', text: 'WaoWao Points and Respect are rewards, not money. You cannot withdraw them as cash. We may limit or remove rewards gained through fraud or abuse.' },
      { term: 'Store rewards', text: 'Each business sets the rules for its own store cards, points, coupons and rewards.' },
    ],
  },
  {
    id: 'businesses',
    title: 'Businesses and organisations',
    intro: 'WaoCard connects you to shops, hotels, event organisers, gyms, estates, schools and associations. They are responsible for the goods and services they provide, and their own terms may apply, such as cancellation rules for a booking or ticket. Loans, savings and thrift groups offered through an association are run by that association.',
  },
  {
    id: 'saved-cards',
    title: 'Cards you save',
    intro: 'Save only cards that you are allowed to use. A card saved in WaoCard is a copy for your convenience. It does not replace the original, and a business or authority may still ask to see it.',
  },
  {
    id: 'content',
    title: 'Your posts and content',
    items: [
      { term: 'It stays yours', text: 'You own what you post. You allow us to store and show it so that WaoCard can work the way you have chosen.' },
      { term: 'What you post', text: 'Share only content that you have the right to use. We may remove content or limit accounts that break these terms.' },
    ],
  },
  {
    id: 'rules',
    title: 'What you must not do',
    items: [
      { term: 'Break the law', text: 'Do not use WaoCard for fraud, money laundering or anything else illegal.' },
      { term: 'Harm others', text: 'Do not harass, threaten, impersonate or scam people, or post nudity or spam.' },
      { term: 'Interfere with WaoCard', text: 'Do not try to get into other people’s accounts, disrupt the service, or fake visits, steps, reviews or referrals.' },
    ],
  },
  {
    id: 'safety',
    title: 'Emergencies and health',
    intro: 'Campus SOS alerts your school. It does not contact the police, an ambulance or the fire service, and it may not work without a connection. In an emergency, call the emergency services as well. WaoFit is for motivation and is not medical advice.',
  },
  {
    id: 'availability',
    title: 'Changes and availability',
    intro: 'We work to keep WaoCard available, but we cannot promise that it will always work without interruption or errors. We may add, change or remove features, and we will give reasonable notice of important changes where we can.',
  },
  {
    id: 'ending',
    title: 'Closing your account',
    intro: <>You can stop using WaoCard at any time. To close your account, email <ContactLink /> and tell us if you have money left in your wallet. We may suspend or close an account that breaks these terms, or where we need to protect users or follow the law.</>,
  },
  {
    id: 'liability',
    title: 'Our responsibility to you',
    intro: 'To the extent the law allows, we are not responsible for indirect losses, or for losses caused by a business you deal with through WaoCard. Nothing in these terms removes rights or responsibilities that cannot be removed by law, including your rights as a consumer.',
  },
  {
    id: 'law',
    title: 'Governing law',
    intro: 'These terms are governed by the laws of the Federal Republic of Nigeria.',
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    intro: 'We may update these terms. We will post the new version here and change the date at the top. If a change is significant, we may also tell you by email or in the app.',
  },
  {
    id: 'contact',
    title: 'Contact us',
    intro: <>For questions about these terms, email {COMPANY} at <ContactLink />.</>,
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      description="The terms that apply when you use the WaoCard app and website."
      lastUpdated="December 28, 2026"
      intro={
        <>
          These terms are an agreement between you and {COMPANY} (“we”, “us”). They apply when you use the
          WaoCard app and this website. By using them, you accept these terms. Our <PrivacyLink /> explains
          how we handle your information.
        </>
      }
      sections={sections}
    />
  );
}
