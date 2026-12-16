export type FlowStep = { label: string; note?: string }

export type CaseStudy = {
  slug: string
  title: string
  summary: string
  role: string
  problem: string
  flow: FlowStep[]
  flowCaption: string
  decisions: { title: string; body: string }[]
  hardest: string
  testing: string[]
  screens: { caption: string; src?: string }[]
  next: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'referral-hire',
    title: 'Referral Hire',
    summary:
      'A referral management platform where several companies share one application without ever seeing each other\u2019s data. HR posts roles and tracks referrals through to payout, and employees refer people they trust.',
    role: 'Full-stack developer: React frontend, Express API, MongoDB data models, authentication and deployment.',
    problem:
      'Employee referrals are one of the most trusted ways to hire, but they are hard to follow by hand. Referral Hire gives each company one place to post roles, collect referrals, track every referral through hiring and automate the bonus payout. Because many companies use the same deployment, the central requirement was that none of them can ever reach another company\u2019s data.',
    flow: [
      { label: 'React client', note: 'HR and Employee views' },
      { label: 'JWT authentication', note: 'identifies the logged-in user' },
      { label: 'Role check', note: 'HR or Employee permissions' },
      { label: 'Company-scoped query', note: 'filtered by the user\u2019s company' },
      { label: 'MongoDB', note: 'jobs, referrals, dashboard data' },
    ],
    flowCaption:
      'Every request carries the user\u2019s token. The server takes the company from the authenticated user rather than from the request, so one company cannot ask for another\u2019s records.',
    decisions: [
      {
        title: 'Multi-tenant on a single deployment',
        body: 'Multiple companies should be able to use the same application independently. A Company model owns its data, and every user is associated with their company.',
      },
      {
        title: 'Scope every query by the authenticated company',
        body: 'Jobs, referrals and dashboard figures are filtered using the logged-in user\u2019s company reference. Access to restricted resources is validated before anything is returned or changed.',
      },
      {
        title: 'Role-based access control',
        body: 'HR and Employee roles have separate permissions. HR posts and closes jobs and follows referrals through hiring and payout. Employees browse open roles, refer candidates and get notified as each referral progresses.',
      },
    ],
    hardest:
      'Keeping company-level isolation consistent across every backend API. The rule I settled on is to always scope queries by the authenticated user\u2019s company reference, and to validate access to a restricted resource before using it.',
    testing: [
      '14 automated integration tests',
      '11 security audit checks',
      'All passing in the last full test run',
    ],
        screens: [
      {
        caption: 'HR dashboard: open positions, referrals, payouts and job posting',
        src: '/projects/referral-hire-hr-dashboard.png',
      },
      {
        caption: 'Employee view: open roles, referral form and notifications',
        src: '/projects/referral-hire-employee.png',
      },
    ],
    next: [
      'Centralize authorization logic in one place instead of repeating checks per route',
      'Expand the security tests',
      'Add detailed audit logging for sensitive operations',
    ],
  },
    {
    slug: 'ai-fittrack',
    title: 'AI-FitTrack',
    summary:
      'A fitness and nutrition tracker that logs food and activity against a daily calorie goal. Photograph a meal and Google Gemini returns the food name and an estimated calorie count.',
    role: 'Full-stack developer: React frontend, Strapi backend, Gemini integration, and deployment on Vercel and Render.',
    problem:
      'Logging meals by hand is tedious, so people stop doing it. AI-FitTrack lets a user photograph a meal, get back an estimated food name and calories, and save the result to their food log next to their activity tracking.',
    flow: [
      { label: 'Food image upload', note: 'React frontend' },
      { label: 'Strapi backend', note: 'receives and processes the image' },
      { label: 'Google Gemini API', note: 'via the @google/genai SDK' },
      { label: 'Structured JSON', note: 'food name + estimated calories' },
      { label: 'Frontend', note: 'shows the result, saves the food log' },
    ],
    flowCaption:
      'The backend parses Gemini\u2019s JSON response before returning it, so the frontend only deals with a clean result.',
    decisions: [
      {
        title: 'Strapi for the backend',
        body: 'Strapi provides ready-made REST APIs, authentication, user management and database integration. Using it instead of building the whole backend in Express let me spend more time on the React frontend and the Gemini feature, and made user profiles, food logs and activity records quick to manage.',
      },
      {
        title: 'Structured output from Gemini',
        body: 'The image goes to Gemini through the @google/genai SDK, and the response comes back as structured JSON containing the food name and estimated calories. The backend parses it and returns the result to the frontend.',
      },
      {
        title: 'Retries for temporary failures',
        body: 'Temporary 503 errors from the AI service are retried, with delays between attempts, so a brief outage does not fail the user\u2019s request outright.',
      },
    ],
    hardest:
      'Making AI image analysis work reliably end to end. I first ran into authentication configuration issues with the Gemini SDK. Once those were resolved, I added error handling and performance logs to measure the time spent on image processing and on the API call. In one test the Gemini response took around 72 seconds, and I am still investigating that latency to improve the experience.',
    testing: [
      'All 8 core workflows verified on the live deployment',
      'Performance logging around image processing and the Gemini call',
    ],
        screens: [
      {
        caption: 'AI Food Snap: a meal photo in, food name and calories out',
        src: '/projects/ai-fittrack-food-snap.png',
      },
      {
        caption: 'Home dashboard: calories consumed and burned against daily goals',
        src: '/projects/ai-fittrack-dashboard.png',
      },
    ],
    next: [
      'Use the performance logs to find where the time goes in a slow analysis',
      'Improve what the user sees while an analysis is running',
    ],
  },
  {
  slug: 'cloudops-desk',
  title: 'CloudOps Desk',
  summary:
    'A MERN-stack incident management platform that helps development teams create, assign, track, and manage incidents. It provides separate ADMIN and ENGINEER workflows with role-based access control and a centralized dashboard.',
  role:
    'Full-stack developer: React frontend, Node.js and Express backend, MongoDB integration, authentication, testing, and deployment on Render.',
  problem:
    'Managing incidents without a centralized system can make it difficult to track their status, severity, and ownership. CloudOps Desk provides a single platform where administrators can manage incidents, assign engineers, and monitor progress while engineers can view and update their assigned incidents.',
  flow: [
    { label: 'User interaction', note: 'React frontend' },
    { label: 'API request', note: 'Axios communicates with the Express backend' },
    { label: 'Authentication and authorization', note: 'JWT verification and ADMIN/ENGINEER role checks' },
    { label: 'Backend processing', note: 'Express controllers and Mongoose models' },
    { label: 'MongoDB', note: 'stores users and incident records' },
    { label: 'API response', note: 'frontend displays updated incident information' },
  ],
  flowCaption:
    'The frontend communicates with REST APIs, while the backend verifies user identity and permissions before processing incident operations and interacting with MongoDB.',
  decisions: [
    {
      title: 'Role-based access control',
      body:
        'I implemented separate ADMIN and ENGINEER roles using JWT authentication and backend authorization middleware. Administrators can create and assign incidents, while engineers can access and update their assigned incidents. This ensures that permissions are enforced by the backend rather than relying only on frontend restrictions.',
    },
    {
      title: 'MongoDB with Mongoose',
      body:
        'I used MongoDB and Mongoose to manage user and incident records. This provides a structured way to define data models, maintain relationships between incidents and assigned engineers, and perform incident management operations.',
    },
    {
      title: 'Backend testing with Node.js test runner and Supertest',
      body:
        'I added automated backend tests for authentication, authorization, incident operations, and dashboard functionality. This helped verify API behavior and catch regressions during development.',
    },
  ],
  hardest:
    'Implementing role-based incident management while keeping frontend access and backend permissions consistent. I had to ensure that administrators could assign incidents to engineers, while engineers could only access the functionality permitted by their role. I verified these workflows through automated backend tests and manual testing on the deployed application.',
  testing: [
    '21 backend automated tests passed using the Node.js test runner and Supertest',
    'Frontend ESLint checks completed successfully',
    'Vite production build completed successfully',
    'Verified ADMIN and ENGINEER workflows on the live deployment',
    'Verified incident creation, assignment, status updates, and persistence after refresh',
  ],
  screens: [
    {
        caption: 'ADMIN Dashboard',
        src: '/projects/admin-dashboard.png',
      },
      {
        caption: 'Incident Listing',
        src: '/projects/incident-details.png',
      },
  ],
  next: [
    'Expand automated testing to cover more frontend workflows',
    'Improve incident tracking and dashboard capabilities',
    'Add further monitoring and reporting features',
  ],
},
]