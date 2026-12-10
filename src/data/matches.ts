export interface MatchProfile {
  id: string;
  name: string;
  gender: 'Woman' | 'Man';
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

const CORE_MATCHES: MatchProfile[] = [
  {
    id: 'm1',
    name: 'Meera Nair',
    gender: 'Woman',
    age: 35,
    city: 'Bengaluru',
    profession: 'Clinical Psychologist',
    maritalStatus: 'Single',
    compatibility: 94,
    verified: true,
    bio: 'Thoughtful listener who enjoys weekend treks, classical music, and meaningful conversations over filter coffee.',
    interests: ['Psychology', 'Classical Music', 'Trekking', 'Reading'],
    matchReasons: [
      'Shared family & career balance',
      'Both prefer quiet weekends',
      'Within 5-year age alignment',
    ],
    voicePrompt: { question: 'My ideal Sunday morning...', durationSec: 18 },
    image: '/img/profile-meera.jpg',
    photos: ['/img/profile-meera.jpg', '/img/blog-coffee.jpg', '/img/profile-priya.jpg'],
  },
  {
    id: 'm2',
    name: 'Vikramaditya Rao',
    gender: 'Man',
    age: 39,
    city: 'Mumbai',
    profession: 'Product Architect',
    maritalStatus: 'Divorced',
    compatibility: 91,
    verified: true,
    bio: 'Building software by day, experimenting with regional cooking by night. Looking for a warm, independent partner.',
    interests: ['Cooking', 'Architecture', 'Travel', 'Cinema'],
    matchReasons: [
      'Aligned communication style',
      'Mutual love for travel & arts',
      'Verified background',
    ],
    voicePrompt: { question: 'Something I love cooking for friends...', durationSec: 22 },
    image: '/img/profile-vikram.jpg',
    photos: ['/img/profile-vikram.jpg', '/img/profile-aarav.jpg', '/img/blog-coffee.jpg'],
  },
  {
    id: 'm3',
    name: 'Kavita Deshmukh',
    gender: 'Woman',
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
    gender: 'Man',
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

const WOMEN_SEED: Array<
  [string, number, string, string, string, number, string, string[], string[]]
> = [
  ['Ananya Chatterjee', 33, 'Kolkata', 'Publishing Editor', 'Single', 93, 'Loves Bengali literature, monsoon evenings, and unhurried museum walks.', ['Literature', 'Museums', 'Jazz', 'Baking'], ['Shared love for books & culture', 'Calm communication style']],
  ['Dr. Shruti Kulkarni', 37, 'Pune', 'Pediatrician', 'Single', 92, 'Balances hospital rounds with classical sitar practice and weekend pottery.', ['Medicine', 'Sitar', 'Pottery', 'Gardening'], ['High empathy & family warmth', 'Aligned life values']],
  ['Rhea Kapoor', 36, 'Mumbai', 'Brand Strategist', 'Divorced', 90, 'Creative mind with a grounded heart; happiest near the ocean or at an indie film.', ['Branding', 'Indie Cinema', 'Sailing', 'Yoga'], ['Mutual appreciation for arts', 'Clear relationship goals']],
  ['Divya Subramanian', 40, 'Chennai', 'Carnatic Vocalist & Educator', 'Single', 89, 'Deeply rooted in tradition yet modern in outlook; enjoys filter coffee and coastal drives.', ['Music', 'Teaching', 'Road Trips', 'Photography'], ['Shared cultural sensibility', 'Respectful pace']],
  ['Neha Malhotra', 34, 'New Delhi / NCR', 'Corporate Counsel', 'Single', 91, 'Sharp at work, warm at home. Looking for a partner who values wit and kindness.', ['Law', 'Tennis', 'Theatre', 'Travel'], ['Aligned professional drive', 'Direct & honest communication']],
  ['Tara Bedi', 43, 'Chandigarh', 'Boutique Hotelier', 'Divorced', 87, 'Curates heritage stays and loves mountain trails, good wine, and meaningful company.', ['Hospitality', 'Hiking', 'Culinary Arts', 'Design'], ['Shared love for travel & hospitality', 'Emotional maturity']],
  ['Aishwarya Menon', 32, 'Kochi', 'Marine Biologist', 'Single', 92, 'Curious about the natural world; spends weekends kayaking and reading essays.', ['Conservation', 'Kayaking', 'Scuba', 'Non-Fiction'], ['Adventurous yet grounded', 'Similar lifestyle rhythm']],
  ['Pooja Parekh', 38, 'Ahmedabad', 'Textile Entrepreneur', 'Widow', 88, 'Builds handloom collectives with artisans and cherishes quiet family evenings.', ['Textiles', 'Entrepreneurship', 'Artisan Craft', 'Cooking'], ['Strong family values', 'Financial & emotional stability']],
  ['Sana Mirza-Khan', 35, 'Hyderabad', 'AI Research Lead', 'Single', 94, 'Loves solving hard problems by day and stargazing or board games by night.', ['AI Ethics', 'Astronomy', 'Board Games', 'Cycling'], ['Intellectual curiosity match', 'Shared modern outlook']],
  ['Ritika Joshi', 41, 'Bengaluru', 'Venture Partner', 'Divorced', 89, 'Mentors founders and unwinds with Ashtanga yoga, espresso, and biographies.', ['Startups', 'Yoga', 'Coffee', 'Biographies'], ['Aligned ambition & balance', 'Independent mindset']],
  ['Vasudha Rao', 46, 'Hyderabad', 'University Professor', 'Widow', 86, 'Teaches economics, loves classical dance, and believes companionship grows through laughter.', ['Economics', 'Kuchipudi', 'History', 'Walking'], ['Mature & thoughtful outlook', 'Shared appreciation for culture']],
  ['Simran Gill', 33, 'London (NRI)', 'Fintech Product Lead', 'Single', 91, 'Split between London and Delhi; loves Sunday roasts, theatre, and family visits.', ['Fintech', 'Theatre', 'Running', 'Travel'], ['Open to global relocation', 'Balanced lifestyle']],
  ['Ishita Bansal', 39, 'Jaipur', 'Heritage Architect', 'Single', 88, 'Restores old havelis and sketches cafes while traveling through Rajasthan.', ['Architecture', 'Sketching', 'Heritage', 'Tea'], ['Creative sensibility', 'Calm & grounded temperament']],
  ['Malavika Iyer', 44, 'Bengaluru', 'Executive Coach', 'Divorced', 90, 'Helps leaders grow and values deep, emotionally honest conversations.', ['Coaching', 'Mindfulness', 'Pilates', 'Reading'], ['High emotional intelligence', 'Aligned communication style']],
  ['Kiranmai Reddy', 36, 'Hyderabad', 'Film Producer', 'Single', 87, 'Storyteller at heart; enjoys documentary festivals, spicy food, and long drives.', ['Cinema', 'Storytelling', 'Gastronomy', 'Music'], ['Warmth & humor match', 'Mutual creative curiosity']],
  ['Anjali Deshpande', 48, 'Mumbai', 'Senior Wealth Advisor', 'Widow', 85, 'Raised two wonderful kids and now looking for a kind, cultured companion for travel.', ['Finance', 'Cruises', 'Bridge', 'Classical Music'], ['Shared second-chapter goals', 'Financial clarity']],
  ['Zoya Merchant', 34, 'Mumbai', 'Pastry Chef & Author', 'Single', 92, 'Believes food is a love language; mornings start with sourdough and jazz.', ['Baking', 'Jazz', 'Cookbooks', 'Cycling'], ['Warm & expressive partner', 'Shared weekend rhythm']],
  ['Deepika Nambiar', 37, 'Singapore (NRI)', 'Biotech Strategist', 'Single', 90, 'Enjoys botanical gardens, marathon training, and South Indian home cooking.', ['Biotech', 'Marathons', 'Cooking', 'Podcasts'], ['Active & health-conscious', 'Global perspective']],
  ['Lavanya Hegde', 40, 'Bengaluru', 'Environmental Lawyer', 'Separated', 86, 'Passionate about urban forests, documentary photography, and quiet evenings.', ['Law', 'Nature', 'Photography', 'Writing'], ['Values-driven mindset', 'Thoughtful pace']],
  ['Radhika Sethi', 35, 'New Delhi / NCR', 'Art Curator', 'Single', 91, 'Spends her weeks in galleries and weekends exploring old Delhi book markets.', ['Fine Art', 'Antiques', 'Coffee', 'Travel'], ['Aesthetic & cultural alignment', 'Curious mind']],
  ['Swati Bhardwaj', 45, 'Pune', 'Pediatric Dentist', 'Divorced', 87, 'Warm, organized, and fond of classical ghazals, trekking, and home-cooked meals.', ['Healthcare', 'Ghazals', 'Trekking', 'Cooking'], ['Family-first values', 'Steady & supportive nature']],
  ['Pallavi Sen', 31, 'Kolkata', 'UX Research Director', 'Single', 93, 'Empathetic observer who loves watercolor painting, indie bookstores, and chai.', ['UX Research', 'Watercolors', 'Bookstores', 'Chai'], ['High empathy score', 'Shared creative hobbies']],
  ['Gauri Gokhale', 42, 'Mumbai', 'Symphony Cellist', 'Single', 88, 'Finds rhythm in both music and life; looking for an attentive, warm-hearted partner.', ['Orchestra', 'Cello', 'Wine', 'Literature'], ['Deep artistic sensibility', 'Calm presence']],
  ['Niharika Verma', 38, 'Dubai (NRI)', 'Aviation Operations Lead', 'Divorced', 89, 'Loves desert sunrises, scuba diving, and flying home to Bengaluru for festivals.', ['Aviation', 'Diving', 'Festivals', 'Fitness'], ['Global Indian outlook', 'Independent & warm']],
  ['Meenakshi Sundaram', 51, 'Chennai', 'Philanthropy Director', 'Widow', 84, 'Dedicated to education grants and enjoys temple architecture, carnatic concerts, and travel.', ['Philanthropy', 'Heritage', 'Music', 'Reading'], ['Purpose-driven companionship', 'Deep maturity']],
];

const MEN_SEED: Array<
  [string, number, string, string, string, number, string, string[], string[]]
> = [
  ['Aarav Mehta', 36, 'Mumbai', 'Principal Product Designer', 'Single', 93, 'Designs digital products and collects vinyl records; loves coastal runs and ramen.', ['Design', 'Vinyl Records', 'Running', 'Food'], ['Creative & analytical balance', 'Shared weekend rhythm']],
  ['Kabir Malhotra', 41, 'New Delhi / NCR', 'Private Equity Director', 'Divorced', 90, 'Grounded, family-oriented, and happiest on a golf course or cooking Sunday brunch.', ['Investing', 'Golf', 'Brunch', 'History'], ['Financial & emotional maturity', 'Aligned family values']],
  ['Rohan Krishnan', 35, 'Bengaluru', 'Staff Systems Engineer', 'Single', 94, 'Builds distributed systems, brews pour-over coffee, and hikes the Western Ghats.', ['Engineering', 'Specialty Coffee', 'Hiking', 'Sci-Fi'], ['Calm communication style', 'Mutual love for nature']],
  ['Dr. Aditya Joshi', 38, 'Pune', 'Orthopedic Surgeon', 'Single', 91, 'Dedicated to patients and weekend cycling; looking for a warm, intellectually curious partner.', ['Medicine', 'Cycling', 'Classical Music', 'Travel'], ['High empathy & stability', 'Active lifestyle match']],
  ['Devansh Shah', 34, 'Ahmedabad', 'Renewable Energy Founder', 'Single', 89, 'Building solar microgrids across India; enjoys cricket, Gujarati theatre, and road trips.', ['Clean Tech', 'Cricket', 'Theatre', 'Road Trips'], ['Purpose-driven career', 'Warm & optimistic outlook']],
  ['Nikhil Menon', 43, 'Kochi', 'Maritime Captain', 'Divorced', 86, 'Well-traveled and calm under pressure; loves woodworking, jazz, and quiet beaches.', ['Sailing', 'Woodworking', 'Jazz', 'Cooking'], ['Grounded & dependable', 'Shared love for travel']],
  ['Pranav Kulkarni', 37, 'Bengaluru', 'Data Science Lead', 'Single', 92, 'Enjoys chess, Carnatic fusion, and discovering quiet neighborhood bakeries.', ['Data Science', 'Chess', 'Music', 'Baking'], ['Analytical & thoughtful', 'Within 5-year age alignment']],
  ['Arjun Sengupta', 40, 'Kolkata', 'Documentary Filmmaker', 'Single', 88, 'Tells human stories on film; fond of adda over tea, poetry, and Himalayan treks.', ['Filmmaking', 'Poetry', 'Trekking', 'Tea'], ['Deep cultural curiosity', 'Expressive communicator']],
  ['Sameer Khanna', 45, 'New Delhi / NCR', 'Hospitality Executive', 'Widower', 87, 'Values kindness, shared laughter, and creating a welcoming home with good food.', ['Hospitality', 'Culinary', 'Golf', 'Reading'], ['Shared second-chapter readiness', 'Warm family ethos']],
  ['Varun Nair', 33, 'Mumbai', 'Corporate M&A Lawyer', 'Single', 90, 'Articulate and witty; unwinds with squash, biographies, and late-night drives.', ['Law', 'Squash', 'Biographies', 'Music'], ['Aligned professional drive', 'Direct & honest communication']],
  ['Harshvardhan Singh', 47, 'Jaipur', 'Equestrian & Estate Manager', 'Divorced', 85, 'Lives close to nature, restores vintage motorcycles, and cherishes slow mornings.', ['Equestrian', 'Vintage Bikes', 'Conservation', 'History'], ['Calm & self-assured', 'Shared heritage appreciation']],
  ['Karthik Subramanian', 36, 'Chennai', 'Semiconductor Architect', 'Single', 91, 'Thoughtful introvert who opens up over filter coffee, astronomy, and tennis.', ['Tech', 'Astronomy', 'Tennis', 'Filter Coffee'], ['Quiet & dependable nature', 'Shared intellectual interests']],
  ['Rishabh Agarwal', 39, 'Singapore (NRI)', 'Quant Portfolio Manager', 'Single', 89, 'Balances markets with marathon training and weekend trips across Southeast Asia.', ['Markets', 'Marathons', 'Travel', 'Photography'], ['Global lifestyle match', 'Disciplined & warm']],
  ['Vikrant Deshmukh', 42, 'Pune', 'Aerospace Engineer', 'Separated', 86, 'Fascinated by flight, classical flute, and mentoring young engineering students.', ['Aerospace', 'Flute', 'Mentoring', 'Hiking'], ['Values-led mindset', 'Patient & respectful']],
  ['Tushar Bansal', 35, 'Chandigarh', 'Dermatologist', 'Single', 90, 'Easygoing humor, loves Punjabi folk, mountain drives, and Sunday family lunches.', ['Medicine', 'Music', 'Driving', 'Fitness'], ['Warmth & family closeness', 'Active lifestyle']],
  ['Gautam Iyer', 49, 'Bengaluru', 'Chief Sustainability Officer', 'Widower', 86, 'Committed to climate action; enjoys birdwatching, classical ragas, and home cooking.', ['Sustainability', 'Birdwatching', 'Music', 'Cooking'], ['Purposeful & mature', 'Aligned long-term goals']],
  ['Zaid Qureshi', 37, 'Hyderabad', 'Industrial Designer', 'Single', 91, 'Crafts minimalist furniture and spends weekends exploring Deccan heritage sites.', ['Design', 'Craftsmanship', 'Heritage', 'Sketching'], ['Creative sensibility', 'Calm & attentive']],
  ['Manish Tiwari', 44, 'Mumbai', 'Film Sound Designer', 'Divorced', 87, 'Listens closely to the world; loves vinyl, rainy evenings, and thoughtful cinema.', ['Sound Art', 'Cinema', 'Vinyl', 'Walking'], ['High emotional intelligence', 'Artistic alignment']],
  ['Anirudh Hegde', 34, 'London (NRI)', 'Healthcare Consultant', 'Single', 92, 'Enjoys West End plays, weekend cycling in Surrey, and cooking coastal Karnataka food.', ['Healthcare', 'Theatre', 'Cycling', 'Cooking'], ['Open to global relocation', 'Warm & grounded']],
  ['Rajeshwar Pillai', 52, 'Kochi', 'Ayurveda & Wellness Director', 'Widower', 84, 'Lives mindfully; enjoys sunrise yoga, Malayalam poetry, and serene backwater retreats.', ['Wellness', 'Yoga', 'Poetry', 'Nature'], ['Peaceful & mature companionship', 'Shared wellness values']],
  ['Saurabh Verma', 38, 'New Delhi / NCR', 'Public Policy Advisor', 'Single', 89, 'Curious about cities and history; loves bookstore cafés, squash, and jazz.', ['Policy', 'History', 'Squash', 'Jazz'], ['Intellectual curiosity match', 'Honest communicator']],
  ['Kunal Parekh', 41, 'Mumbai', 'Gemologist & Jeweler', 'Divorced', 88, 'Appreciates fine craftsmanship, quiet dinners, and coastal getaways with family.', ['Craftsmanship', 'Travel', 'Fine Dining', 'Art'], ['Aesthetic sensibility', 'Family-oriented']],
  ['Deepak Chawla', 36, 'Toronto (NRI)', 'Cloud Security Architect', 'Single', 90, 'Enjoys lakeside trails, photography, and hosting warm Diwali dinners for friends.', ['Cybersecurity', 'Photography', 'Hiking', 'Cooking'], ['Global Indian perspective', 'Dependable & kind']],
  ['Vivek Nambiar', 46, 'Chennai', 'Classical Violinist & Professor', 'Single', 86, 'Gentle soul who loves acoustics, filter coffee, and unhurried evening walks.', ['Violin', 'Academia', 'Coffee', 'Reading'], ['Deep cultural alignment', 'Respectful & serene']],
  ['Nitin Sharma', 40, 'Dubai (NRI)', 'Real Estate Investment Lead', 'Divorced', 88, 'Loves architecture, padel tennis, and building a warm, supportive partnership.', ['Real Estate', 'Padel', 'Architecture', 'Travel'], ['Ambitious yet grounded', 'Clear relationship goals']],
];

const WOMEN_GALLERIES = [
  ['/img/profile-priya.jpg', '/img/blog-coffee.jpg', '/img/profile-meera.jpg'],
  ['/img/profile-meera.jpg', '/img/profile-nandini.jpg', '/img/blog-secondchance.jpg'],
  ['/img/profile-nandini.jpg', '/img/profile-priya.jpg', '/img/blog-coffee.jpg'],
];

const MEN_GALLERIES = [
  ['/img/profile-aarav.jpg', '/img/blog-coffee.jpg', '/img/profile-vikram.jpg'],
  ['/img/profile-vikram.jpg', '/img/profile-kabir.jpg', '/img/blog-secondchance.jpg'],
  ['/img/profile-kabir.jpg', '/img/profile-aarav.jpg', '/img/blog-coffee.jpg'],
];

const GENERATED_WOMEN: MatchProfile[] = WOMEN_SEED.map(
  ([name, age, city, profession, maritalStatus, compatibility, bio, interests, matchReasons], i) => {
    const gallery = WOMEN_GALLERIES[i % WOMEN_GALLERIES.length];
    return {
      id: `mw-${i + 1}`,
      name,
      gender: 'Woman',
      age,
      city,
      profession,
      maritalStatus,
      compatibility,
      verified: true,
      bio,
      interests,
      matchReasons,
      voicePrompt: {
        question: i % 2 === 0 ? 'My ideal Sunday morning...' : 'What makes a conversation memorable...',
        durationSec: 15 + (i % 9),
      },
      image: gallery[0],
      photos: gallery,
    };
  },
);

const GENERATED_MEN: MatchProfile[] = MEN_SEED.map(
  ([name, age, city, profession, maritalStatus, compatibility, bio, interests, matchReasons], i) => {
    const gallery = MEN_GALLERIES[i % MEN_GALLERIES.length];
    return {
      id: `mm-${i + 1}`,
      name,
      gender: 'Man',
      age,
      city,
      profession,
      maritalStatus,
      compatibility,
      verified: true,
      bio,
      interests,
      matchReasons,
      voicePrompt: {
        question: i % 2 === 0 ? 'A trip that changed my perspective...' : 'Something I love cooking for friends...',
        durationSec: 16 + (i % 8),
      },
      image: gallery[0],
      photos: gallery,
    };
  },
);

// Interleave women and men for a balanced discovery feed (54 total profiles)
const INTERLEAVED: MatchProfile[] = [];
for (let i = 0; i < Math.max(GENERATED_WOMEN.length, GENERATED_MEN.length); i++) {
  if (GENERATED_WOMEN[i]) INTERLEAVED.push(GENERATED_WOMEN[i]);
  if (GENERATED_MEN[i]) INTERLEAVED.push(GENERATED_MEN[i]);
}

export const CURATED_MATCHES: MatchProfile[] = [...CORE_MATCHES, ...INTERLEAVED];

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
