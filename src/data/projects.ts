export type Project = {
  slug: string
  title: string
  tagline: string
  description: string
  outcome: string
  stack: string[]
  live?: string
  github?: string
  image?: string
  caseStudy?: string
}

export const projects: Project[] = [
  {
    slug: 'referral-hire',
    title: 'Referral Hire',
    tagline: 'Multi-tenant employee referral SaaS',
    description:
      'Companies post open roles, employees refer people they trust, and HR tracks every referral from submission to hiring and bonus payout. Each company gets its own workspace, with JWT authentication and role-based access for HR and employees.',
    outcome: '14 automated tests and 11 security audit checks.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Vercel', 'Render'],
    live: 'https://referralhire.vercel.app',
    github: 'https://github.com/nikharendra/referralhire',
    caseStudy: '/work/referral-hire',
    image: '/projects/referral-hire-hr-dashboard.png',
    
  },
  {
    slug: 'ai-fittrack',
    title: 'AI-FitTrack',
    tagline: 'AI-powered fitness and nutrition tracker',
    description:
      'Logs food and activity against a daily calorie goal. Photograph a meal and the Google Gemini API analyses the image and estimates its calories.',
    outcome: 'All 8 core workflows verified on the live deployment.',
    stack: ['React.js', 'Tailwind CSS', 'Strapi', 'PostgreSQL', 'Gemini API', 'Vercel', 'Render'],
    live: 'https://ai-fitness-coach-pi-jet.vercel.app',
    github: 'https://github.com/nikharendra/AI-fitness_coach',
    caseStudy: '/work/ai-fittrack',
        image: '/projects/ai-fittrack-dashboard.png',
  },
]