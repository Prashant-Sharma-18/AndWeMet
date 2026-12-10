export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  featured?: boolean;
  image: string;
  excerpt: string;
  keyTakeaways: string[];
  poll: {
    question: string;
    options: string[];
  };
  content: string[];
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Why Matchmaking After 30 Deserves a Thoughtful Approach',
    category: 'Matchmaking',
    date: 'December 2026',
    readTime: '6 min read',
    author: { name: 'Dr. Meenakshi Iyer', role: 'Lead Relationship Advisor' },
    featured: true,
    image: '/img/couple-square.jpg',
    excerpt:
      'At 30–55, you know yourself better than ever. Here is why curated, data-informed introductions outperform endless swiping.',
    keyTakeaways: [
      'Clarity on non-negotiable values saves months of mismatched conversations.',
      'Curated shortlists prevent swipe fatigue and protect emotional energy.',
      'Verified profiles ensure every introduction starts on a foundation of trust.',
    ],
    poll: {
      question: 'What matters most to you in a first introduction?',
      options: ['Shared life values', 'Mandatory ID verification', 'Communication style'],
    },
    content: [
      'By the time we reach our thirties and forties, our priorities, habits, and emotional boundaries are well-formed. Like baked earthen pots, we carry unique shapes, textures, and stories that cannot simply be molded overnight.',
      'Traditional matrimonial portals and casual swipe apps often optimize for volume rather than compatibility, leaving accomplished professionals fatigued by unverified profiles, surface-level banter, and mismatched expectations.',
    ],
    sections: [
      {
        heading: 'The Myth of Endless Choice',
        body: 'Behavioral research consistently shows that having hundreds of unvetted options leads to decision paralysis rather than better outcomes. When every profile looks like a fleeting card, people judge on split-second aesthetics instead of character, warmth, and long-term alignment.',
      },
      {
        heading: 'Designing for Depth Over Volume',
        body: 'KindredVow combines data science with mandatory government ID verification so every introduction respects your time, safety, and readiness for a genuine partnership. Instead of noise, you receive a thoughtful shortlist tailored to your rhythm.',
      },
      {
        heading: 'Starting Conversations That Matter',
        body: 'When two people meet knowing both are verified, emotionally ready, and aligned on core values, early conversations feel grounded, curious, and refreshingly honest from the very first message.',
      },
    ],
  },
  {
    id: 'b2',
    title: 'The Journey from Me to We: Navigating Compromise',
    category: 'Relationships',
    date: 'November 2026',
    readTime: '6 min read',
    author: { name: 'Arjun & Devika Sen', role: 'Couples Columnists' },
    image: '/img/blog-coffee.jpg',
    excerpt:
      'Building a shared life as an independent adult does not mean losing yourself — it means creating space together.',
    keyTakeaways: [
      'Protect personal rituals while creating shared weekly traditions.',
      'Discuss core values early: finances, family boundaries, and daily rhythm.',
      'Healthy compromise feels like collaboration, never quiet resentment.',
    ],
    poll: {
      question: 'Which area requires the most thoughtful alignment at 35+?',
      options: ['Daily routines & personal space', 'Financial habits', 'Family boundaries'],
    },
    content: [
      'Independence is one of the greatest strengths of being single in your 30s or 40s. You have built routines, friendships, living spaces, and a career you genuinely value.',
      'Moving from "me" to "we" can feel intimidating when you are accustomed to making every decision solo. Yet the goal of mature partnership is never to erase your individuality.',
    ],
    sections: [
      {
        heading: 'Differentiating Preferences from Core Values',
        body: 'How you load a dishwasher or which side of the bed you prefer are flexible preferences. How you handle honesty, family responsibilities, and financial transparency are core values. Knowing which is which keeps minor friction from turning into major conflict.',
      },
      {
        heading: 'Creating Shared Rituals',
        body: 'Couples who thrive long-term intentionally build small anchors: a Sunday morning walk, a phone-free dinner twice a week, or planning one annual trip together while still honoring solo hobbies and friendships.',
      },
      {
        heading: 'The Art of Collaborative Repair',
        body: 'Disagreements are inevitable between two strong-minded adults. What defines a resilient partnership is how quickly and kindly you repair after tension, choosing curiosity over keeping score.',
      },
    ],
  },
  {
    id: 'b3',
    title: 'How Mandatory Verification Builds Trust Online',
    category: 'Trust & Safety',
    date: 'November 2026',
    readTime: '5 min read',
    author: { name: 'Raghavendra Kulkarni', role: 'Head of Trust & Safety' },
    image: '/img/couple1.jpg',
    excerpt:
      'Studies show many profiles on unverified platforms contain inaccuracies. Here is how KindredVow keeps our community authentic.',
    keyTakeaways: [
      'Government ID and background checks filter out bots and catfishing.',
      'Photo-blur and off-directory modes let members control visibility.',
      'Safety check-ins empower confident, stress-free first meetings.',
    ],
    poll: {
      question: 'Which safety feature gives you the most peace of mind?',
      options: ['ID & background check', 'Photo blur until mutual interest', 'Trusted contact check-in'],
    },
    content: [
      'Trust is the foundation of any meaningful conversation. Without it, even promising matches stall before the first coffee because both people remain guarded.',
      'Across unverified dating and matrimony sites, members routinely encounter outdated photos, misrepresented marital statuses, or bots.',
    ],
    sections: [
      {
        heading: 'Verification Before Visibility',
        body: 'Every KindredVow member completes identity and background verification before appearing in curated match recommendations. This single commitment eliminates casual time-wasters and lets real people meet with confidence.',
      },
      {
        heading: 'Privacy Without Secrecy',
        body: 'Being verified does not mean your personal documents or phone number are ever exposed. Photos can stay blurred until mutual interest, and in-app video intro calls let you connect face-to-face before sharing personal contact details.',
      },
    ],
  },
  {
    id: 'b4',
    title: 'Giving Love a Second Chance in Your 40s and 50s',
    category: 'Stories',
    date: 'October 2026',
    readTime: '6 min read',
    author: { name: 'Nandini Deshpande', role: 'Editorial Director' },
    image: '/img/blog-secondchance.jpg',
    excerpt:
      'Whether divorced, separated, or widowed, companionship later in life brings clarity, warmth, and renewed joy.',
    keyTakeaways: [
      'Past chapters bring emotional wisdom rather than baggage.',
      'Define partnership on your own terms — companionship, marriage, or co-living.',
      'A private, judgment-free community makes starting again feel natural.',
    ],
    poll: {
      question: 'What defines a fulfilling second chapter for you?',
      options: ['Warm daily companionship', 'Shared travel & adventures', 'Blending families gently'],
    },
    content: [
      'Life chapters change, and wanting companionship at 40 or 50 is deeply human. Yet social circles naturally shrink as friends get busy with their own families.',
      'Society often treats dating after divorce or loss with hushed awkwardness, leaving thoughtful adults unsure where to meet peers who truly understand their journey.',
    ],
    sections: [
      {
        heading: 'Wisdom as Your Superpower',
        body: 'Having navigated earlier chapters means you already know what kind of communication calms you, what kind of partner brings out your best, and what compromises are not worth making.',
      },
      {
        heading: 'Partnership on Your Own Terms',
        body: 'On KindredVow, you choose how you define your relationship — whether marriage, long-term committed partnership, or companionship across cities — without pressure from outdated scripts.',
      },
    ],
  },
  {
    id: 'b5',
    title: 'First-Date Etiquette: Coffee Conversations That Matter',
    category: 'Dating Craft',
    date: 'October 2026',
    readTime: '5 min read',
    author: { name: 'Priya Menon', role: 'Behavioral Coach' },
    image: '/img/profile-priya.jpg',
    excerpt:
      'Skip the interview-style checklist. Here are five warm, open-ended questions that reveal real compatibility over a 45-minute coffee.',
    keyTakeaways: [
      'Keep first meetings low-pressure (45–60 minutes at a bright public café).',
      'Ask story-driven questions instead of rapid-fire resume queries.',
      'Pay attention to how you feel after the conversation, not just chemistry.',
    ],
    poll: {
      question: 'Your ideal first in-person meeting?',
      options: ['45-min specialty coffee', 'Afternoon museum or bookstore walk', 'In-app video intro first'],
    },
    content: [
      'Many accomplished professionals inadvertently turn a first date into a structured job interview — covering salary, timelines, and family trees in twenty minutes.',
      'While clarity is important, warmth and curiosity are what invite someone to lower their guard and show you who they really are.',
    ],
    sections: [
      {
        heading: 'Questions That Spark Real Stories',
        body: 'Try asking: "What does a restorative Sunday look like for you?" or "What book, city, or mentor changed how you look at life?" Stories reveal values far more honestly than rehearsed answers.',
      },
      {
        heading: 'The Post-Date Check-In',
        body: 'After saying goodbye, ask yourself one simple question: did I feel energized, heard, and at ease? Emotional safety is often the quietest and truest sign of long-term compatibility.',
      },
    ],
  },
  {
    id: 'b6',
    title: 'Bridging Cities: Making Long-Distance & NRI Matchmaking Work',
    category: 'Lifestyle',
    date: 'September 2026',
    readTime: '6 min read',
    author: { name: 'Kabir Oberoi', role: 'Global Community Lead' },
    image: '/img/profile-kabir.jpg',
    excerpt:
      'With careers spanning Bengaluru, Mumbai, London, and Singapore, thoughtful video intros and relocation clarity turn distance into a bridge.',
    keyTakeaways: [
      'Use in-app video intro calls early to build natural rapport across time zones.',
      'Align within the first month on relocation flexibility and travel cadence.',
      'Anchor the relationship with clear dates for your next in-person visit.',
    ],
    poll: {
      question: 'Are you open to relocating for the right partner?',
      options: ['Yes, within India', 'Yes, globally / NRI', 'Prefer my current city'],
    },
    content: [
      'For Indian and global Indian-origin professionals aged 30–55, career roots often span different cities or continents.',
      'Distance only becomes a barrier when expectations around relocation or travel remain unspoken during the early weeks.',
    ],
    sections: [
      {
        heading: 'From Texting to Face-to-Face Rhythm',
        body: 'Endless texting across time zones can create an illusion of closeness without real chemistry. Scheduling a relaxed 20-minute video coffee within the first week builds genuine rapport.',
      },
      {
        heading: 'Talking Logistics with Warmth',
        body: 'Within the first month, discuss practical questions openly: hybrid work flexibility, aging parents, and who has more career mobility. Clarity early on protects both hearts.',
      },
    ],
  },
  {
    id: 'b7',
    title: 'Financial Transparency Before Commitment: 5 Honest Questions',
    category: 'Relationships',
    date: 'September 2026',
    readTime: '6 min read',
    author: { name: 'Siddharth Verma', role: 'Personal Finance Educator' },
    image: '/img/profile-aarav.jpg',
    excerpt:
      'At 35+, both partners bring established assets, responsibilities, and habits. Talking openly about money builds deep trust.',
    keyTakeaways: [
      'Discuss lifestyle expectations, savings philosophy, and family obligations.',
      'Decide early between joint, separate, or hybrid household accounts.',
      'Transparency prevents silent friction and strengthens mutual respect.',
    ],
    poll: {
      question: 'Which financial model feels healthiest for couples 35+?',
      options: ['Hybrid (joint + personal accounts)', 'Fully combined', 'Mostly independent with shared budget'],
    },
    content: [
      'Money is rarely about numbers alone — it reflects security, generosity, and how we plan for the future.',
      'By your thirties or forties, you may be supporting aging parents, managing investments, or raising children from a previous chapter.',
    ],
    sections: [
      {
        heading: 'Five Questions Worth Asking',
        body: 'Ask gently about: (1) debt or ongoing obligations, (2) spending vs. saving instincts, (3) supporting extended family, (4) shared household structure, and (5) retirement or lifestyle dreams.',
      },
      {
        heading: 'Replacing Taboo with Partnership',
        body: 'Approaching money calmly and without judgment turns what used to be an awkward topic into one of your strongest pillars of mutual respect.',
      },
    ],
  },
  {
    id: 'b8',
    title: 'Recognizing Emotional Readiness After Divorce or Loss',
    category: 'Stories',
    date: 'August 2026',
    readTime: '6 min read',
    author: { name: 'Dr. Meenakshi Iyer', role: 'Lead Relationship Advisor' },
    image: '/img/profile-nandini.jpg',
    excerpt:
      'Healing has no fixed calendar. Here are gentle signs you are ready to welcome someone new without rushing your pace.',
    keyTakeaways: [
      'You seek companionship out of curiosity and joy, not to fill a void.',
      'You can speak about your past chapter with calm acceptance.',
      'You are open to getting to know someone for who they are today.',
    ],
    poll: {
      question: 'What helped you most in feeling ready again?',
      options: ['Time & reflection', 'Supportive friends/therapy', 'Building a fulfilling solo routine'],
    },
    content: [
      'After a divorce or the loss of a spouse, well-meaning friends often urge you to "get back out there" long before you feel settled.',
      'True readiness is less about a specific number of months and more about emotional bandwidth — feeling grounded in your own life while remaining open to warmth.',
    ],
    sections: [
      {
        heading: 'Three Quiet Signs of Readiness',
        body: 'Notice when you no longer compare every new person to your former partner, when you can talk about your past without sharp bitterness, and when dating feels like a hopeful choice rather than an obligation.',
      },
      {
        heading: 'Moving at a Gentle Pace',
        body: 'Use privacy controls like Photo Blur or Confidential Mode if you prefer a low-key return. The right partner will respect your pace.',
      },
    ],
  },
  {
    id: 'b9',
    title: 'Voice Intros: Why Hearing Someone’s Voice Changes Everything',
    category: 'Matchmaking',
    date: 'August 2026',
    readTime: '4 min read',
    author: { name: 'Priya Menon', role: 'Behavioral Coach' },
    image: '/img/profile-meera.jpg',
    excerpt:
      'A 15-second voice prompt conveys warmth, humor, and sincerity that static text bios simply cannot capture.',
    keyTakeaways: [
      'Tone of voice communicates kindness and authenticity immediately.',
      'Voice prompts reduce awkward small talk by sparking natural replies.',
      'Keep your recording relaxed, conversational, and under 20 seconds.',
    ],
    poll: {
      question: 'Do voice prompts make you more likely to message a match?',
      options: ['Yes, much more likely', 'Sometimes, if the prompt is fun', 'I prefer reading bios first'],
    },
    content: [
      'Text profiles can make even the warmest person sound formal or guarded. Hearing someone laugh or pause thoughtfully over a 15-second prompt changes how you perceive them.',
      'On KindredVow, voice intros consistently double the rate of meaningful first replies.',
    ],
    sections: [
      {
        heading: 'How to Record a Great Voice Prompt',
        body: 'Skip the studio script. Sit in a quiet room, smile before you press record, and answer as if you were chatting with a close friend over tea.',
      },
    ],
  },
  {
    id: 'b10',
    title: 'Introducing Your Partner to Grown or Teenage Children',
    category: 'Relationships',
    date: 'July 2026',
    readTime: '6 min read',
    author: { name: 'Arjun & Devika Sen', role: 'Couples Columnists' },
    image: '/img/blog-secondchance.jpg',
    excerpt:
      'Blending lives with sensitivity, patience, and clear communication helps everyone feel respected and secure.',
    keyTakeaways: [
      'Wait until the relationship feels steady and mutually committed.',
      'Keep the first meeting casual, brief, and free of pressure.',
      'Reassure your children that your love and time for them remain unchanged.',
    ],
    poll: {
      question: 'When is the right time to introduce a new partner to kids?',
      options: ['After 4–6 months of exclusivity', 'Once long-term plans align', 'Depends on the children’s comfort'],
    },
    content: [
      'For single, divorced, or widowed parents in their late 30s to 50s, introducing a new partner to children is one of the most delicate milestones.',
      'Children of any age — even adult children — need time to adjust to seeing a parent in a new romantic chapter.',
    ],
    sections: [
      {
        heading: 'Prepare Before You Introduce',
        body: 'Share a little about your partner beforehand without overselling them as a "replacement." Let the first meetup be a relaxed lunch or coffee where no one feels forced to bond instantly.',
      },
    ],
  },
  {
    id: 'b11',
    title: 'Why Busy Executives Struggle with Traditional Matrimony Sites',
    category: 'Matchmaking',
    date: 'July 2026',
    readTime: '5 min read',
    author: { name: 'Raghavendra Kulkarni', role: 'Head of Trust & Safety' },
    image: '/img/profile-vikram.jpg',
    excerpt:
      'High-responsibility careers leave little time for parent-managed biodatas and unverified messaging queues.',
    keyTakeaways: [
      'Confidentiality and time efficiency matter most for senior professionals.',
      'Direct adult-to-adult conversations outperform brokered biodatas.',
      'Advisor-assisted introductions streamline scheduling.',
    ],
    poll: {
      question: 'Biggest frustration with conventional matrimony portals?',
      options: ['Fake or parent-run profiles', 'Lack of privacy', 'Too much noise, low compatibility'],
    },
    content: [
      'Senior doctors, founders, lawyers, and technologists rarely lack ambition — they lack quiet hours and trustworthy circles.',
      'Conventional portals often flood inboxes with automated interests from accounts managed by distant relatives rather than the individual.',
    ],
    sections: [
      {
        heading: 'Respecting Your Calendar and Privacy',
        body: 'KindredVow’s curated shortlists, confidential off-directory mode, and Concierge Advisor sessions are built specifically for adults who value discretion and depth.',
      },
    ],
  },
  {
    id: 'b12',
    title: 'Green Flags to Look for in Early Conversations',
    category: 'Dating Craft',
    date: 'June 2026',
    readTime: '5 min read',
    author: { name: 'Dr. Meenakshi Iyer', role: 'Lead Relationship Advisor' },
    image: '/img/blog-coffee.jpg',
    excerpt:
      'Beyond chemistry, these subtle behavioral cues signal emotional maturity, consistency, and kindness.',
    keyTakeaways: [
      'Consistency between what someone says and what they follow through on.',
      'Curiosity about your life rather than monopolizing the conversation.',
      'Accountability when talking about past lessons.',
    ],
    poll: {
      question: 'Your #1 relationship green flag?',
      options: ['Consistent follow-through', 'Kindness to service staff & strangers', 'Calm accountability'],
    },
    content: [
      'We spend plenty of time learning to spot red flags, yet recognizing genuine green flags is just as vital — especially if you are used to guarding your heart.',
      'Emotional maturity rarely announces itself with grand gestures; it shows up in small, steady habits.',
    ],
    sections: [
      {
        heading: 'Listening for Accountability',
        body: 'Notice how someone speaks about past jobs, friendships, or relationships. Taking ownership of their own growth without blaming everyone else is one of the clearest signs of readiness.',
      },
    ],
  },
  {
    id: 'b13',
    title: 'Solo Travel, Shared Dreams: Balancing Independence & Togetherness',
    category: 'Lifestyle',
    date: 'June 2026',
    readTime: '5 min read',
    author: { name: 'Kabir Oberoi', role: 'Global Community Lead' },
    image: '/img/couple-square.jpg',
    excerpt:
      'Loving your solo adventures does not mean you cannot build an extraordinary life as a couple.',
    keyTakeaways: [
      'Healthy couples cheer on each other’s solo passions.',
      'Shared curiosity makes everyday life feel like an adventure.',
      'Clear expectations around personal recharge time prevent burnout.',
    ],
    poll: {
      question: 'How do you recharge best?',
      options: ['Quiet solo time', 'Quality 1-on-1 time with a partner', 'A mix of both'],
    },
    content: [
      'Many single adults in their 30s and 40s have cultivated rich solo lives — from solo treks in Himachal to weekend pottery classes.',
      'Finding a partner should expand your world, never shrink it.',
    ],
    sections: [
      {
        heading: 'Interdependence Over Codependence',
        body: 'Two whole individuals who choose to walk side by side bring fresh energy, stories, and perspective back into their relationship every single week.',
      },
    ],
  },
  {
    id: 'b14',
    title: 'Handling Family Expectations Gently After 35',
    category: 'Relationships',
    date: 'May 2026',
    readTime: '5 min read',
    author: { name: 'Nandini Deshpande', role: 'Editorial Director' },
    image: '/img/profile-nandini.jpg',
    excerpt:
      'Setting warm, firm boundaries with loving parents allows you to choose a partner from clarity rather than pressure.',
    keyTakeaways: [
      'Separate their care for your happiness from their timeline anxiety.',
      'Share only what feels helpful while you are still getting to know someone.',
      'Lead with calm confidence about your standards.',
    ],
    poll: {
      question: 'How involved should family be during early dating?',
      options: ['Only after mutual commitment', 'Light updates along the way', 'Private until we are sure'],
    },
    content: [
      'In Indian households, even accomplished 38-year-old executives still hear well-intentioned reminders at every family wedding.',
      'You can honor your family’s love while still protecting your space to choose thoughtfully.',
    ],
    sections: [
      {
        heading: 'Warm Boundaries in Practice',
        body: 'A simple phrase like "I appreciate how much you care, and I’m taking the time to find someone truly compatible" acknowledges their intention while keeping the decision yours.',
      },
    ],
  },
  {
    id: 'b15',
    title: 'The Science Behind Compatibility: Beyond Shared Hobbies',
    category: 'Matchmaking',
    date: 'May 2026',
    readTime: '6 min read',
    author: { name: 'Dr. Meenakshi Iyer', role: 'Lead Relationship Advisor' },
    image: '/img/couple1.jpg',
    excerpt:
      'You do not need identical playlists to thrive together — what predicts lasting happiness is value and conflict alignment.',
    keyTakeaways: [
      'Shared hobbies are nice bonuses, not predictors of long-term harmony.',
      'Emotional regulation and respect during conflict matter far more.',
      'KindredVow weights lifestyle, family, and communication compatibility.',
    ],
    poll: {
      question: 'Can opposites truly thrive long-term?',
      options: ['Yes, if core values align', 'Only with strong communication', 'I prefer someone similar to me'],
    },
    content: [
      'Many people filter out great matches simply because one loves jazz and the other prefers Bollywood classics.',
      'Relationship science shows that surface interests change over decades, whereas core temperament and shared values endure.',
    ],
    sections: [
      {
        heading: 'What Actually Predicts Lasting Joy',
        body: 'Turning toward your partner’s bids for connection, sharing humor during stressful weeks, and aligning on how you spend time and money are the true bedrocks of compatibility.',
      },
    ],
  },
  {
    id: 'b16',
    title: 'Digital Safety Checklist for Modern Matchmaking',
    category: 'Trust & Safety',
    date: 'April 2026',
    readTime: '4 min read',
    author: { name: 'Raghavendra Kulkarni', role: 'Head of Trust & Safety' },
    image: '/img/profile-aarav.jpg',
    excerpt:
      'Practical habits to protect your privacy, finances, and peace of mind while meeting someone new online.',
    keyTakeaways: [
      'Keep early chats and video calls inside the verified platform.',
      'Never share OTPs, banking details, or emergency loans.',
      'Use Trusted Contact Safety Check-Ins for first in-person dates.',
    ],
    poll: {
      question: 'How soon do you share your personal phone number?',
      options: ['After a video call or first coffee', 'After a few days of chatting', 'Only after meeting in person'],
    },
    content: [
      'Even on a verified platform, practicing smart digital hygiene ensures your dating experience remains relaxed and secure.',
      'Think of safety habits like wearing a seatbelt — effortless once they become second nature.',
    ],
    sections: [
      {
        heading: 'Keep Early Steps In-App',
        body: 'Using KindredVow’s in-app messaging and Video Intro Calls lets you evaluate comfort and chemistry before moving to personal WhatsApp or phone numbers.',
      },
    ],
  },
  {
    id: 'b17',
    title: 'Why Slow Dating Leads to Stronger Marriages and Partnerships',
    category: 'Dating Craft',
    date: 'April 2026',
    readTime: '5 min read',
    author: { name: 'Priya Menon', role: 'Behavioral Coach' },
    image: '/img/blog-coffee.jpg',
    excerpt:
      'Intentional pacing gives you room to observe character across seasons rather than rushing on infatuation alone.',
    keyTakeaways: [
      'Give connections time to reveal consistency across ordinary weekdays.',
      'Focus on one or two promising conversations rather than juggling ten.',
      'Depth beats speed every single time.',
    ],
    poll: {
      question: 'How many active conversations do you prefer at once?',
      options: ['1–2 focused conversations', '3–4 curated chats', 'One at a time'],
    },
    content: [
      'Slow dating is not about dragging your feet — it is about giving real connection room to breathe without artificial urgency.',
      'When you focus on one or two thoughtful matches at a time, you remember details, listen deeply, and make clearer decisions.',
    ],
    sections: [
      {
        heading: 'Observing Across Everyday Moments',
        body: 'Anyone can charm over one curated dinner. Slowing down lets you see how a partner handles traffic, work stress, or a rainy Sunday — where real compatibility lives.',
      },
    ],
  },
  {
    id: 'b18',
    title: 'Wellness, Longevity & Choosing a Health-Aligned Partner',
    category: 'Lifestyle',
    date: 'March 2026',
    readTime: '5 min read',
    author: { name: 'Dr. Aditya Joshi', role: 'Guest Wellness Contributor' },
    image: '/img/profile-vikram.jpg',
    excerpt:
      'In your 30s, 40s, and 50s, shared habits around sleep, movement, and stress shape how you enjoy decades together.',
    keyTakeaways: [
      'You do not have to run marathons — shared respect for health is key.',
      'Morning routines and stress-relief habits deeply affect daily harmony.',
      'Cooking or walking together is one of the simplest bonding rituals.',
    ],
    poll: {
      question: 'Favorite active date idea?',
      options: ['Morning botanical walk', 'Weekend cycling or yoga', 'Cooking a healthy dinner together'],
    },
    content: [
      'Health in your 30s to 50s is less about aesthetics and more about vitality — having the energy to travel, laugh, and show up for the people you love.',
      'Partners who encourage each other’s wellbeing naturally build a calmer, happier household.',
    ],
    sections: [
      {
        heading: 'Small Shared Habits',
        body: 'Whether it is an evening walk after dinner or winding down without screens at 10:30 PM, aligned wellness rhythms make everyday life feel effortless.',
      },
    ],
  },
  {
    id: 'b19',
    title: 'From First Hello to First Coffee: A Real KindredVow Story',
    category: 'Stories',
    date: 'March 2026',
    readTime: '5 min read',
    author: { name: 'Ananya & Vikram', role: 'KindredVow Members' },
    image: '/img/profile-priya.jpg',
    excerpt:
      'How two busy professionals in Bengaluru turned a 94% compatibility match into a Sunday filter-coffee tradition.',
    keyTakeaways: [
      'A thoughtful voice prompt sparked their very first conversation.',
      'A 15-minute video intro removed first-date jitters before meeting.',
      'Shared curiosity and humor carried them from coffee to commitment.',
    ],
    poll: {
      question: 'What sparked your favorite past connection?',
      options: ['Shared humor', 'A thoughtful profile prompt', 'A great first coffee'],
    },
    content: [
      'When Ananya joined KindredVow at 36, she had nearly given up on online platforms after years of unverified matches.',
      'Vikram, 39, had recently moved back to Bengaluru and wanted a space where adults spoke honestly about what they were looking for.',
    ],
    sections: [
      {
        heading: 'Why Their First Coffee Felt Different',
        body: 'Because they had already heard each other’s voice prompts and shared a quick video intro, sitting down at the café felt like catching up with an old friend — minus the awkward small talk.',
      },
    ],
  },
  {
    id: 'b20',
    title: 'How to Write a Bio That Attracts Genuine, Mature Matches',
    category: 'Dating Craft',
    date: 'February 2026',
    readTime: '5 min read',
    author: { name: 'Nandini Deshpande', role: 'Editorial Director' },
    image: '/img/profile-kabir.jpg',
    excerpt:
      'Skip clichés like "love to laugh." Specific, warm details invite the right person to start a real conversation.',
    keyTakeaways: [
      'Replace generic adjectives with one vivid weekend detail.',
      'State clearly what kind of partnership you are ready to build.',
      'Pair a warm bio with 3 natural-light photos and a voice intro.',
    ],
    poll: {
      question: 'What makes you stop and read a profile?',
      options: ['Specific, warm bio details', 'Clear life goals', 'Warm, natural-light photos'],
    },
    content: [
      'Most bios read like templates: "Simple, fun-loving, family-oriented, loves travel." When everyone writes the same four words, no one stands out.',
      'Specificity is magnetic. Mentioning the regional dish you love cooking or the quiet bookstore you visit on Saturdays gives someone an effortless opening line.',
    ],
    sections: [
      {
        heading: 'A Simple 3-Sentence Formula',
        body: 'Sentence 1: What lights you up in your work or craft. Sentence 2: How you spend a favorite Sunday. Sentence 3: The warmth and values you hope to share with a partner.',
      },
    ],
  },
];
