export interface MatchProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  profession: string;
  maritalStatus: string;
  compatibility: number;
  verified: boolean;
  bio: string;
  interests: string[];
  matchReasons: string[];
  voicePrompt: {
    question: string;
    durationSec: number;
  };
  image: string;
  photos: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

export type MatchDecision = 'pending' | 'interested' | 'passed';

export const CURATED_MATCHES: MatchProfile[] = [
  {
    id: 'm1',
    name: 'Meera Nair',
    age: 35,
    city: 'Bengaluru',
    profession: 'Clinical Psychologist',
    maritalStatus: 'Single',
    compatibility: 94,
    verified: true,
    bio: 'Thoughtful listener who enjoys weekend treks, classical music, and meaningful conversations over filter coffee.',
    interests: ['Psychology', 'Classical Music', 'Trekking', 'Reading'],
    matchReasons: ['Shared family & career balance', 'Both prefer quiet weekends', 'Within 5-year age alignment'],
    voicePrompt: { question: 'My ideal Sunday morning...', durationSec: 18 },
    image: '/img/profile-meera.jpg',
    photos: ['/img/profile-meera.jpg', '/img/blog-coffee.jpg', '/img/profile-priya.jpg'],
  },
  {
    id: 'm2',
    name: 'Vikramaditya Rao',
    age: 39,
    city: 'Mumbai',
    profession: 'Product Architect',
    maritalStatus: 'Divorced',
    compatibility: 91,
    verified: true,
    bio: 'Building software by day, experimenting with regional cooking by night. Looking for a warm, independent partner.',
    interests: ['Cooking', 'Architecture', 'Travel', 'Cinema'],
    matchReasons: ['Aligned communication style', 'Mutual love for travel & arts', 'Verified background'],
    voicePrompt: { question: 'Something I love cooking for friends...', durationSec: 22 },
    image: '/img/profile-vikram.jpg',
    photos: ['/img/profile-vikram.jpg', '/img/profile-aarav.jpg', '/img/blog-coffee.jpg'],
  },
  {
    id: 'm3',
    name: 'Kavita Deshmukh',
    age: 42,
    city: 'Pune',
    profession: 'Design Director',
    maritalStatus: 'Single',
    compatibility: 88,
    verified: true,
    bio: 'Passionate about sustainable design, morning runs, and quiet Sunday mornings with a good book.',
    interests: ['Design', 'Running', 'Art', 'Sustainability'],
    matchReasons: ['Health & active lifestyle match', 'Similar financial outlook'],
    voicePrompt: { question: 'What makes a conversation memorable...', durationSec: 15 },
    image: '/img/profile-nandini.jpg',
    photos: ['/img/profile-nandini.jpg', '/img/blog-secondchance.jpg'],
  },
  {
    id: 'm4',
    name: 'Siddharth Kapoor',
    age: 44,
    city: 'New Delhi / NCR',
    profession: 'Investment Advisor',
    maritalStatus: 'Widower',
    compatibility: 86,
    verified: true,
    bio: 'Values honesty, family warmth, and shared curiosity. Ready to build a supportive second chapter together.',
    interests: ['Finance', 'Golf', 'History', 'Volunteering'],
    matchReasons: ['Shared long-term relationship goals', 'High emotional maturity score'],
    voicePrompt: { question: 'A trip that changed my perspective...', durationSec: 20 },
    image: '/img/profile-kabir.jpg',
    photos: ['/img/profile-kabir.jpg', '/img/blog-secondchance.jpg'],
  },
];

export const INITIAL_CHATS: Record<string, ChatMessage[]> = {
  m1: [
    {
      id: 'c1',
      sender: 'them',
      text: 'Hi! Saw we share a 94% compatibility score and both love trekking. How has your week been?',
      timestamp: '10:30 AM',
    },
  ],
  m2: [
    {
      id: 'c2',
      sender: 'them',
      text: 'Hello! Loved reading your profile on KindredVow. Would be great to connect.',
      timestamp: 'Yesterday',
    },
  ],
};
