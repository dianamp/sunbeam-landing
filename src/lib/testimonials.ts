export interface Testimonial {
  id: string;
  name: string;
  title: string;
  // Full quote, one string per paragraph. Shown on /testimonials.
  quote: string[];
  // Short pull-quote for the home and services pages. Always sentences taken
  // word for word from the full quote (or, for Stefan, from the short version
  // he supplied), never reworded.
  excerpt: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'stefan',
    name: 'Stefan Ramsbott',
    title: 'Product Innovation Lead, WCKLab (World Central Kitchen)',
    quote: [
      "When Diana joined us, our SPARK agent was already being tested and in the hands of field staff. The raw, immediate feedback was that it wasn't earning their trust. It lost context mid-request, advanced tasks on the wrong input, and left people stuck in loops. We were patching failures one at a time with no sense of how many more were out there. It was early days, and it wasn't the core focus of our project at the time, but we needed help!",
      'Diana gave us a clear inventory of the failure modes and an eval suite that measured what actually mattered. The evals led to the ultimate call...we needed a rewrite, not a patch. In the end it came down to trust. We needed the agent to behave reliably, every time, for people in intense disaster situations in the field for an organization like World Central Kitchen. Diana was instrumental in determining that need and building efficiencies into the agentic process behind it. The new agent covers onboarding and the meal flow, passes 37 of 38 eval scenarios (the original passed 12), and runs at about 10% of the original\'s cost.',
      "She was rigorous without slowing us down, and always led with candor and transparency when the answer wasn't what we wanted to hear. I'd recommend her to any team that has put an agent in front of real users and needs to know, not hope, that it's reliable.",
    ],
    excerpt:
      "Our rebuilt agent passes 37 of 38 eval scenarios, up from 12, at about a tenth of the cost. If you have an agent in front of real users, she's the person to call.",
  },
  {
    id: 'tj',
    name: 'TJ',
    title: 'CTO, Babylist',
    quote: [
      'What I valued most about Diana was having an experienced person to sanity-check our AI and ML plans, processes, and strategy. She gave us a clear-eyed read on what was working and what needed to change to get to a successful outcome. She worked closely with multiple teams to raise the execution bar, helped us plan and make several ML hires, and set the team up to keep shipping after she rolled off.',
    ],
    excerpt:
      'What I valued most about Diana was having an experienced person to sanity-check our AI and ML plans, processes, and strategy. She gave us a clear-eyed read on what was working and what needed to change to get to a successful outcome.',
  },
  {
    id: 'matt',
    name: 'Matt',
    title: 'CEO, Masterpoint',
    quote: [
      "Diana was a trusted advisor on a generative AI project where our team didn't yet have deep experience in the space. She set up our evaluation infrastructure, helped us think clearly about RAG, and coached our engineer through to a successful POC.",
    ],
    excerpt:
      'She set up our evaluation infrastructure, helped us think clearly about RAG, and coached our engineer through to a successful POC.',
  },
  {
    id: 'gautam',
    name: 'Gautam',
    title: 'Co-Founder and CTO',
    quote: [
      "I trust Diana as an advisor on the most difficult technical problems I encounter. She's a rare triple threat in terms of: the fundamentals and mental horsepower of a researcher, the pragmatic craft of a consummate engineer, and expert communication with a high content-to-word ratio.",
    ],
    excerpt: 'I trust Diana as an advisor on the most difficult technical problems I encounter.',
  },
  {
    id: 'balazs',
    name: 'Balazs',
    title: 'Head of Engineering @ Superlinked',
    quote: [
      "Diana's empathetic approach to coaching made Diana a partner who helped me to be a confident leader by understanding and resolving technical, people and self-made blockers. Her understanding of management and technical skills helped us to navigate all types of challenges together.",
    ],
    excerpt:
      'Her understanding of management and technical skills helped us to navigate all types of challenges together.',
  },
  {
    id: 'kao',
    name: 'Kao',
    title: 'CTO, Coverbase',
    quote: [
      "Diana's biggest impact was introducing me to two mental models: One that I use daily to make high-stakes decisions, and the second that has helped me run a tighter execution cycle with my team. She stands out in her ability to introduce frameworks that dovetail with the context presented to her rather than merely cargo-cult or anchor to her past experience.",
    ],
    excerpt:
      "Diana's biggest impact was introducing me to two mental models: One that I use daily to make high-stakes decisions, and the second that has helped me run a tighter execution cycle with my team.",
  },
  {
    id: 'keith',
    name: 'Keith Nordstrom, PhD',
    title: 'Director of AI and ML',
    quote: [
      "Diana (Dr. Pfeil) is one of those people in my career who has consistently brought wisdom literally every time I've talked to her. If you're working in AI or ML, building an agent, running classifications, or working with data in any way, you will only do yourself a service by listening to what she has to say.",
    ],
    excerpt:
      "If you're working in AI or ML, building an agent, running classifications, or working with data in any way, you will only do yourself a service by listening to what she has to say.",
  },
];
