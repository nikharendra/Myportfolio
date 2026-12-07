export type Role = {
  title: string
  company: string
  period: string
  location: string
  bullets: string[]
  stack: string[]
}

export const experience: Role[] = [
  {
    title: 'MERN Stack Developer Intern',
    company: 'BeeSkilled (AICTE Internship)',
    period: 'Jun 2026 \u2013 Jul 2026',
    location: 'Remote',
    bullets: [
      'Built React interface components, Express.js REST APIs and MongoDB schemas for scalable web applications.',
      'Worked with senior developers through Git and GitHub, including debugging, testing and troubleshooting.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'AI Engineering Intern',
    company: 'Codec Technologies Pvt. Ltd.',
    period: 'Jun 2026 \u2013 Jul 2026',
    location: 'Remote',
    bullets: [
      'Built and deployed CineMatch, a movie recommendation web app connecting Python/Flask REST APIs to a JavaScript frontend over 100,000 MovieLens ratings.',
      'Implemented content-based and collaborative filtering using TF-IDF, cosine similarity and SVD.',
      'Debugged cross-stack integration issues across the search, autocomplete and retrieval endpoints.',
    ],
    stack: ['Python', 'Flask', 'JavaScript', 'REST APIs'],
  },
]