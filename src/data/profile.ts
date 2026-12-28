export interface Profile {
  readonly name: string;
  /** og:site_name. */
  readonly brand: string;
  readonly title: string;
  readonly employer: { readonly name: string; readonly url: string };
  readonly tagline: string;
  readonly location: { readonly city: string; readonly region: string };
  readonly email: string;
  readonly linkedin: string;
  /** One sentence, used for meta descriptions. */
  readonly summary: string;
  /** The résumé's summary paragraph. */
  readonly resumeSummary: string;
  readonly about: readonly string[];
  readonly expertise: readonly string[];
  readonly earlierRoles: readonly string[];
}

// Never name Praxent's clients anywhere on this site.
export const profile = {
  name: 'Matthew Wooley',
  brand: 'wooley.dev',
  title: 'Technical Director',
  employer: { name: 'Praxent', url: 'https://praxent.ai' },
  tagline: 'Former roughneck, now building software and AI agents',
  location: { city: 'Houston', region: 'TX' },
  email: 'matthew@wooley.dev',
  linkedin: 'https://www.linkedin.com/in/wooleydev',
  summary:
    'Technical Director at Praxent, helping financial institutions modernize and put AI agents to work. Former roughneck, 15 years in software, and a homelab that always needs something.',
  resumeSummary:
    'Technical Director at Praxent, an AI transformation firm and Anthropic partner for financial services, with 15 years of building cloud applications that actually work. I take client prototypes to production, lead the engineering group that delivers them, and work on agentic workflows, AI enablement and modernization for financial institutions. I build with Claude every day. Claude Certified Architect and AWS Certified Solutions Architect – Professional.',
  about: [
    "Hi, I'm Matthew. I started out as a roughneck on drilling rigs, worked my way up to running MWD (measurement while drilling), and then moved into software. I still go about it much the same way: show up, do the work in front of you, and look after your crew.",
    "These days I'm a Technical Director at Praxent, and I really enjoy working there. I like the people and I like the problems. I take clients' prototypes to production, and I look after the engineering group behind that work, alongside our AI enablement team.",
    "I try to be upfront with clients about what we can and can't do before they commit. It's the fastest way I know to earn trust.",
    "Before Praxent I led a $6M modernization at Headspring (part of Accenture) and spent years writing software for the energy industry, including at Baker Hughes. Most of my background is AWS, .NET, API design and event-driven systems. I build with Claude every day, I'm a Claude Certified Architect, and I trained with Anthropic at their Basecamp in San Francisco. There's still plenty to learn.",
    "If any of this sounds like your kind of thing, work or homelab, I'd be glad to hear from you.",
  ],
  expertise: [
    'Technical Architecture',
    'API Design',
    'AI Enablement',
    'Agentic Workflows',
    'Full-Stack Development',
    'Delivery Lead',
    'Software Engineering',
    'Cloud Platforms',
    'Complex Problem Solving',
    'Training & Mentoring',
    'Stakeholder Engagement',
  ],
  earlierRoles: [
    'Lead MWD Supervisor, Ryan Energy',
    'Drilling Roughneck & Assistant, Greywolf',
    'Roughneck, Texas Wyoming Drilling',
  ],
} as const satisfies Profile;
