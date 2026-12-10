export interface StatItem {
  id: string;
  image: string;
  count: string;
  label: string;
}

export interface FeatureItem {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  age: number;
  city: string;
  initials: string;
  image: string;
  quote: string;
}

export interface ProfileItem {
  id: string;
  name: string;
  age: number;
  city: string;
  profession: string;
  image: string;
}

export { BLOG_POSTS } from './blogs';
export type { BlogPost, BlogSection } from './blogs';

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export interface PackagePlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
}

export const STATS: StatItem[] = [
  { id: 'total', image: '/img/couple.png', count: '6,400+', label: 'Verified Members' },
  { id: 'men', image: '/img/masculine.png', count: '2,850+', label: 'Gentlemen (30–55)' },
  { id: 'women', image: '/img/feminine.png', count: '3,550+', label: 'Ladies (30–55)' },
  { id: 'matches', image: '/img/cloud.png', count: '1,240+', label: 'Meaningful Matches' },
];

export const SOULMATE_FEATURES: FeatureItem[] = [
  {
    id: 'verified',
    image: '/img/user.png',
    title: 'Mandatory Verification',
    description:
      'Every profile undergoes identity and background verification so you connect only with real, sincere individuals.',
  },
  {
    id: 'datascience',
    image: '/img/infinite-love.png',
    title: 'Data Science Matchmaking',
    description:
      'Compatibility algorithms tailored for mature adults aged 30–55, focusing on life values, goals, and lifestyle.',
  },
  {
    id: 'privacy',
    image: '/img/share.png',
    title: 'Private & Curated',
    description:
      'No endless swiping or public browsing. Control who sees your profile and connect at your own comfortable pace.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Ananya & Vikram',
    age: 38,
    city: 'Bengaluru',
    initials: 'AV',
    image: '/img/blog-coffee.jpg',
    quote:
      'After turning 36, conventional matrimony sites felt overwhelming and impersonal. KindredVow introduced us based on shared values and life outlook — we knew on our second coffee that this was different.',
  },
  {
    id: 't2',
    name: 'Rohan Malhotra',
    age: 42,
    city: 'Mumbai',
    initials: 'RM',
    image: '/img/profile-kabir.jpg',
    quote:
      'The mandatory background check gave me real peace of mind. Every conversation I had on KindredVow was respectful, authentic, and free of fake profiles.',
  },
  {
    id: 't3',
    name: 'Meera Krishnan',
    age: 35,
    city: 'Chennai',
    initials: 'MK',
    image: '/img/profile-meera.jpg',
    quote:
      'As someone focused on my career in my twenties, finding a partner in my mid-thirties felt daunting. KindredVow made the journey from "me" to "we" warm and effortless.',
  },
  {
    id: 't4',
    name: 'Siddharth & Kavita',
    age: 45,
    city: 'New Delhi',
    initials: 'SK',
    image: '/img/blog-secondchance.jpg',
    quote:
      'Giving love a second chance in our forties seemed intimidating until we joined KindredVow. The curated introductions respected our maturity and life experiences.',
  },
];

export const RECENT_PROFILES: ProfileItem[] = [
  {
    id: 'p1',
    name: 'Aarav',
    age: 36,
    city: 'Mumbai',
    profession: 'Product Architect',
    image: '/img/profile-aarav.jpg',
  },
  {
    id: 'p2',
    name: 'Priya',
    age: 34,
    city: 'Bengaluru',
    profession: 'Clinical Psychologist',
    image: '/img/profile-priya.jpg',
  },
  {
    id: 'p3',
    name: 'Kabir',
    age: 41,
    city: 'New Delhi',
    profession: 'Investment Advisor',
    image: '/img/profile-kabir.jpg',
  },
  {
    id: 'p4',
    name: 'Nandini',
    age: 39,
    city: 'Pune',
    profession: 'Design Director',
    image: '/img/profile-nandini.jpg',
  },
];


export const GENERAL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is KindredVow?',
    answer: [
      'KindredVow is a Data Science Enabled Matchmaking Technology Platform to help those in the age band of 30 – 55 years find a relevant match.',
      'KindredVow is built to be a trusted platform connecting you to a real individual — all profiles on our platform go through mandatory background verification.',
    ],
  },
  {
    id: 'faq-2',
    question: 'Who is KindredVow for?',
    answer: [
      'KindredVow is for Indians and those of Indian origin in the age band of 30 – 55 years who are single, divorced, separated, or widowed and looking to meet a compatible companion.',
    ],
  },
  {
    id: 'faq-3',
    question: 'Is there an age cut-off to be on the platform?',
    answer: [
      'Yes, you need to be between 30 and 55 years of age to join the KindredVow matchmaking platform.',
    ],
  },
  {
    id: 'faq-4',
    question: 'How does KindredVow verify profiles?',
    answer: [
      'Every member completes government ID verification and a mandatory background check before their profile becomes active, ensuring a safe and authentic community.',
    ],
  },
  {
    id: 'faq-5',
    question: 'What is the KindredVow Influencer Program? How can I register?',
    answer: [
      'The KindredVow Influencer Program lets you earn rewards by referring single friends and family members aged 30–55 to our platform. Visit the Be an Influencer page to apply.',
    ],
  },
];

export const INFLUENCER_FAQS: FaqItem[] = [
  {
    id: 'inf-1',
    question: 'What is KindredVow Influencer all about?',
    answer: [
      'Research shows many matchmaking sites suffer from fake or unverified profiles, creating mistrust. KindredVow is a data science enabled matchmaking platform for ages 30–55 with mandatory verification on every profile.',
      'As an KindredVow Influencer, you become an extended partner who introduces single friends and family aged 30–55 to a trusted community.',
    ],
  },
  {
    id: 'inf-2',
    question: 'What does it mean to be an KindredVow Influencer?',
    answer: [
      'KindredVow rewards influencers for every verified referral sent to the platform. Once you sign up, our team gives you a complete walkthrough of how KindredVow differs from traditional platforms.',
      'Every qualified referral sent to KindredVow helps you earn monetary rewards.',
    ],
  },
  {
    id: 'inf-3',
    question: 'What is the role of the Influencer?',
    answer: [
      'It is simple: refer your single friends, colleagues, and family members in the age band of 30–55 years to KindredVow so they can experience a verified, data-driven matchmaking journey.',
    ],
  },
  {
    id: 'inf-4',
    question: 'How do I join the KindredVow Influencer Program?',
    answer: [
      'Fill in your details in the application form on this page. Someone from our partnerships team will connect with you to walk through the next steps.',
    ],
  },
];

export const PACKAGES: PackagePlan[] = [
  {
    id: 'free',
    name: 'Explorer',
    tagline: 'Get started & complete verification',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      'Mandatory ID & background verification',
      'Detailed compatibility profile',
      'Up to 3 curated match previews / month',
      'Privacy controls on photos & contact',
    ],
  },
  {
    id: 'silver',
    name: 'Silver Connect',
    tagline: 'For active, thoughtful conversations',
    monthlyPrice: 1499,
    annualPrice: 1199,
    features: [
      'Everything in Explorer',
      'Unlimited messaging with mutual matches',
      '10 curated data-science introductions / month',
      'Priority profile verification',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Concierge',
    tagline: 'Most popular for busy professionals',
    monthlyPrice: 2999,
    annualPrice: 2399,
    popular: true,
    features: [
      'Everything in Silver Connect',
      '25 curated introductions / month',
      'Dedicated relationship advisor check-ins',
      'Profile enhancement & compatibility insights',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum Bespoke',
    tagline: 'White-glove personal matchmaking',
    monthlyPrice: 5999,
    annualPrice: 4799,
    features: [
      'Everything in Gold Concierge',
      'Handpicked 1-on-1 matchmaker shortlists',
      'Assisted first-meeting coordination',
      'Confidential off-directory profile mode',
    ],
  },
];

export const SURVEY_STATUS_OPTIONS = [
  'Single (Never Married)',
  'Divorced',
  'Separated',
  'Widow',
  'Widower',
];

export const SURVEY_CITY_OPTIONS = [
  'Mumbai',
  'New Delhi / NCR',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Pune',
  'Kolkata',
  'Ahmedabad',
  'NRI / International',
];

export const SURVEY_PROFESSION_OPTIONS = [
  'Technology / Engineering',
  'Finance / Banking',
  'Healthcare / Medical',
  'Business / Entrepreneur',
  'Education / Academia',
  'Law / Consulting',
  'Creative / Media',
  'Other',
];
