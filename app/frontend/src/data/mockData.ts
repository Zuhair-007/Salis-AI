// Salis AI - Mock Data for MVP

export const IMAGES = {
  logo: "/assets/salis-logo.png",
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/73169/2026-01-31/8f551a1f-82c5-496f-acb1-953a95923f1f.png",
  welcome: "https://mgx-backend-cdn.metadl.com/generate/images/73169/2026-01-31/9a08cdff-8b58-4a59-96b3-55996e976d8d.png",
  celebration: "https://mgx-backend-cdn.metadl.com/generate/images/73169/2026-01-31/32c56073-6abf-4d38-acb2-9ae0552893b9.png",
};

export interface User {
  id: string;
  email: string;
  name: string;
  role: "candidate" | "hr" | "employee";
  avatar?: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote";
  salary: string;
  description: string;
  requirements: string[];
  matchPercentage?: number;
  postedDate: string;
  applicants: number;
  hasAssessment: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  status: "applied" | "assessment" | "ai-interview" | "hr-interview" | "offer" | "rejected" | "accepted";
  appliedDate: string;
  assessmentScore?: number;
  assessmentReport?: AssessmentReport;
  aiInterviewScore?: number;
  aiInterviewFeedback?: string;
}

export interface AssessmentReport {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: string;
  flaggedBehavior: boolean;
  flagDetails?: string;
  strengths: string[];
  improvements: string[];
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  experience: string;
  education: string;
  resumeUrl?: string;
  linkedinUrl?: string;
  interests: string[];
  accommodations?: string;
  applications: Application[];
  aiRanking?: number;
  aiReasoning?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  bio: string;
  funFact: string;
}

export interface OnboardingTask {
  id: string;
  title: string;
  description: string;
  category: "documents" | "setup" | "learning" | "social";
  completed: boolean;
  dueDate?: string;
}

// Mock Users
export const mockUsers: User[] = [
  { id: "1", email: "candidate@test.com", name: "Alex Johnson", role: "candidate" },
  { id: "2", email: "hr@salis.ai", name: "Sarah Mitchell", role: "hr" },
  { id: "3", email: "madihahanaum@gmail.com", name: "Madiha Hanaum", role: "employee" },
];

// Mock Jobs
export const mockJobs: Job[] = [
  {
    id: "j1",
    title: "Senior Software Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$150,000 - $200,000",
    description: "Join our innovative engineering team to build cutting-edge AI solutions that transform how companies hire and onboard talent.",
    requirements: ["5+ years of experience", "React/TypeScript", "Node.js", "Cloud platforms (AWS/GCP)", "Strong problem-solving skills"],
    matchPercentage: 92,
    postedDate: "2026-01-15",
    applicants: 45,
    hasAssessment: true,
  },
  {
    id: "j2",
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description: "Create beautiful, intuitive experiences that delight users and make complex HR processes feel simple and human.",
    requirements: ["4+ years of product design", "Figma expertise", "User research experience", "Design systems knowledge"],
    matchPercentage: 85,
    postedDate: "2026-01-20",
    applicants: 32,
    hasAssessment: false,
  },
  {
    id: "j3",
    title: "AI/ML Engineer",
    department: "AI Research",
    location: "New York, NY",
    type: "Full-time",
    salary: "$180,000 - $250,000",
    description: "Build the next generation of AI models that power our intelligent hiring and onboarding platform.",
    requirements: ["PhD or MS in ML/AI", "PyTorch/TensorFlow", "NLP experience", "Published research preferred"],
    matchPercentage: 78,
    postedDate: "2026-01-10",
    applicants: 28,
    hasAssessment: true,
  },
  {
    id: "j4",
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$90,000 - $120,000",
    description: "Help our enterprise clients achieve amazing results with Salis AI and build lasting relationships.",
    requirements: ["3+ years in customer success", "SaaS experience", "Excellent communication", "Data-driven mindset"],
    matchPercentage: 88,
    postedDate: "2026-01-22",
    applicants: 56,
    hasAssessment: false,
  },
  {
    id: "j5",
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $170,000",
    description: "Build and maintain our cloud infrastructure to ensure 99.99% uptime for our global platform.",
    requirements: ["Kubernetes", "Terraform", "CI/CD pipelines", "Security best practices", "Monitoring tools"],
    matchPercentage: 81,
    postedDate: "2026-01-18",
    applicants: 23,
    hasAssessment: true,
  },
  {
    id: "j6",
    title: "Data Analyst",
    department: "Analytics",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$85,000 - $110,000",
    description: "Turn data into insights that help our clients make better hiring decisions.",
    requirements: ["SQL proficiency", "Python/R", "Data visualization", "Statistical analysis"],
    matchPercentage: 75,
    postedDate: "2026-01-25",
    applicants: 41,
    hasAssessment: true,
  },
];

// Mock Candidates for HR View
export const mockCandidates: Candidate[] = [
  {
    id: "c1",
    name: "Emily Chen",
    email: "emily.chen@email.com",
    phone: "+1 (555) 123-4567",
    skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL"],
    experience: "6 years at Google, Meta",
    education: "MS Computer Science, Stanford",
    interests: ["AI/ML", "Distributed Systems"],
    applications: [{
      id: "a1",
      jobId: "j1",
      candidateId: "c1",
      status: "hr-interview",
      appliedDate: "2026-01-16",
      assessmentScore: 94,
      aiInterviewScore: 92,
      aiInterviewFeedback: "Exceptional technical depth. Demonstrated strong problem-solving abilities and excellent communication. Showed genuine enthusiasm for AI-driven HR solutions.",
    }],
    aiRanking: 1,
    aiReasoning: "Top candidate with perfect blend of technical expertise and cultural fit. Strong track record at top tech companies. Assessment and interview scores both exceptional.",
  },
  {
    id: "c2",
    name: "Marcus Williams",
    email: "marcus.w@email.com",
    phone: "+1 (555) 234-5678",
    skills: ["React", "Python", "Docker", "Kubernetes", "PostgreSQL"],
    experience: "5 years at Amazon, Stripe",
    education: "BS Computer Science, MIT",
    interests: ["Backend Systems", "DevOps"],
    applications: [{
      id: "a2",
      jobId: "j1",
      candidateId: "c2",
      status: "hr-interview",
      appliedDate: "2026-01-17",
      assessmentScore: 89,
      aiInterviewScore: 88,
      aiInterviewFeedback: "Strong technical background with excellent system design skills. Good communication but could improve on explaining complex concepts to non-technical stakeholders.",
    }],
    aiRanking: 2,
    aiReasoning: "Excellent technical skills with strong infrastructure background. Would bring valuable DevOps perspective to the team.",
  },
  {
    id: "c3",
    name: "Sofia Rodriguez",
    email: "sofia.r@email.com",
    phone: "+1 (555) 345-6789",
    skills: ["TypeScript", "React", "Vue.js", "Node.js", "MongoDB"],
    experience: "4 years at Airbnb, Uber",
    education: "BS Software Engineering, UC Berkeley",
    interests: ["Frontend Architecture", "UX Engineering"],
    applications: [{
      id: "a3",
      jobId: "j1",
      candidateId: "c3",
      status: "hr-interview",
      appliedDate: "2026-01-18",
      assessmentScore: 91,
      aiInterviewScore: 90,
      aiInterviewFeedback: "Outstanding frontend expertise with a keen eye for user experience. Articulate and passionate about building accessible products.",
    }],
    aiRanking: 3,
    aiReasoning: "Strong frontend specialist who could elevate our UI/UX. Great cultural fit with passion for inclusive design.",
  },
  {
    id: "c4",
    name: "James Park",
    email: "james.park@email.com",
    phone: "+1 (555) 456-7890",
    skills: ["Java", "React", "Spring Boot", "AWS", "Microservices"],
    experience: "7 years at Microsoft, LinkedIn",
    education: "MS Computer Science, Carnegie Mellon",
    interests: ["Enterprise Software", "Cloud Architecture"],
    applications: [{
      id: "a4",
      jobId: "j1",
      candidateId: "c4",
      status: "hr-interview",
      appliedDate: "2026-01-19",
      assessmentScore: 87,
      aiInterviewScore: 85,
      aiInterviewFeedback: "Solid enterprise experience with good architectural thinking. May need time to adapt to our faster-paced startup environment.",
    }],
    aiRanking: 4,
    aiReasoning: "Brings valuable enterprise experience and stability. Strong technical foundation though may need cultural adjustment.",
  },
  {
    id: "c5",
    name: "Aisha Patel",
    email: "aisha.p@email.com",
    phone: "+1 (555) 567-8901",
    skills: ["React", "TypeScript", "Go", "Rust", "WebAssembly"],
    experience: "3 years at Cloudflare, Vercel",
    education: "BS Computer Science, Georgia Tech",
    interests: ["Performance Optimization", "Edge Computing"],
    applications: [{
      id: "a5",
      jobId: "j1",
      candidateId: "c5",
      status: "hr-interview",
      appliedDate: "2026-01-20",
      assessmentScore: 93,
      aiInterviewScore: 86,
      aiInterviewFeedback: "Impressive technical skills especially in performance. Slightly less experience but shows tremendous growth potential.",
    }],
    aiRanking: 5,
    aiReasoning: "Rising star with cutting-edge skills. Less experience but exceptional technical aptitude and learning velocity.",
  },
];

// Rejected Candidates
export const rejectedCandidates: Candidate[] = [
  {
    id: "r1",
    name: "Tom Baker",
    email: "tom.b@email.com",
    phone: "+1 (555) 999-1111",
    skills: ["JavaScript", "HTML", "CSS"],
    experience: "1 year freelance",
    education: "Bootcamp Graduate",
    interests: ["Web Development"],
    applications: [{
      id: "ar1",
      jobId: "j1",
      candidateId: "r1",
      status: "rejected",
      appliedDate: "2026-01-15",
      assessmentScore: 45,
      aiInterviewScore: 52,
      aiInterviewFeedback: "Candidate showed limited understanding of advanced concepts required for the role. Struggled with system design questions and couldn't articulate past project experiences clearly.",
    }],
    aiReasoning: "Does not meet minimum experience requirements. Assessment score below threshold. Recommend growth path focusing on advanced JavaScript and system design.",
  },
  {
    id: "r2",
    name: "Lisa Wong",
    email: "lisa.w@email.com",
    phone: "+1 (555) 999-2222",
    skills: ["React", "Node.js"],
    experience: "2 years at startup",
    education: "BS Information Systems",
    interests: ["Full Stack Development"],
    applications: [{
      id: "ar2",
      jobId: "j1",
      candidateId: "r2",
      status: "rejected",
      appliedDate: "2026-01-16",
      assessmentScore: 62,
      aiInterviewScore: 58,
      aiInterviewFeedback: "Candidate has potential but lacks depth in required areas. Interview revealed gaps in understanding of scalable architecture and cloud services.",
      assessmentReport: {
        score: 62,
        totalQuestions: 20,
        correctAnswers: 12,
        timeSpent: "45 minutes",
        flaggedBehavior: true,
        flagDetails: "Multiple tab switches detected during assessment. Possible use of external resources.",
        strengths: ["Basic React knowledge", "Good communication"],
        improvements: ["System design", "Cloud architecture", "Advanced TypeScript"],
      },
    }],
    aiReasoning: "Assessment flagged for potential integrity issues. Technical depth insufficient for senior role. Recommend reapplying after 6 months with improved cloud and architecture skills.",
  },
];

// Team Members for Onboarding
export const teamMembers: TeamMember[] = [
  {
    id: "t1",
    name: "Dr. Sarah Chen",
    role: "Chief Technology Officer",
    department: "Engineering",
    avatar: "SC",
    bio: "Former Google AI researcher with 15 years of experience building intelligent systems.",
    funFact: "Has a collection of over 200 rubber ducks for debugging! 🦆",
  },
  {
    id: "t2",
    name: "Michael Torres",
    role: "Engineering Manager",
    department: "Engineering",
    avatar: "MT",
    bio: "Leads the platform team. Passionate about mentorship and building inclusive teams.",
    funFact: "Makes the best tacos in the office every Taco Tuesday! 🌮",
  },
  {
    id: "t3",
    name: "Priya Sharma",
    role: "Senior Software Engineer",
    department: "Engineering",
    avatar: "PS",
    bio: "Full-stack wizard who loves clean code and pair programming.",
    funFact: "Holds the office record for most plants on a desk (17)! 🌱",
  },
  {
    id: "t4",
    name: "David Kim",
    role: "Product Manager",
    department: "Product",
    avatar: "DK",
    bio: "Bridges the gap between users and engineering with empathy and data.",
    funFact: "Former professional chess player - always thinking 5 moves ahead! ♟️",
  },
  {
    id: "t5",
    name: "Emma Wilson",
    role: "UX Designer",
    department: "Design",
    avatar: "EW",
    bio: "Creates delightful experiences that make complex things feel simple.",
    funFact: "Sketches everyone's portrait during meetings! 🎨",
  },
];

// Onboarding Tasks
export const onboardingTasks: OnboardingTask[] = [
  { id: "o1", title: "Complete I-9 Verification", description: "Upload identity documents for employment verification", category: "documents", completed: false, dueDate: "Day 1" },
  { id: "o2", title: "Sign Employment Agreement", description: "Review and digitally sign your offer letter", category: "documents", completed: true },
  { id: "o3", title: "Set Up Direct Deposit", description: "Add your bank details for payroll", category: "documents", completed: false },
  { id: "o4", title: "Create Slack Account", description: "Join our team communication platform", category: "setup", completed: false },
  { id: "o5", title: "Set Up Development Environment", description: "Install required tools and access repositories", category: "setup", completed: false },
  { id: "o6", title: "Complete Security Training", description: "Learn about our security practices and policies", category: "learning", completed: false },
  { id: "o7", title: "Watch Company Culture Video", description: "Learn about our values and mission", category: "learning", completed: false },
  { id: "o8", title: "Schedule 1:1 with Manager", description: "Book your first check-in meeting", category: "social", completed: false },
  { id: "o9", title: "Join Team Lunch", description: "Meet your team over a welcome lunch", category: "social", completed: false },
];

// AI Chat Messages Templates
export const welcomeMessages = [
  "Hey there! 👋 I'm Salis, your AI companion throughout your journey with us!",
  "I'm here to make your experience as smooth and personalized as possible.",
  "Let's start by getting to know you a bit better. What kind of work excites you the most?",
];

export const interestQuestions = [
  "What's your dream role? Are you more into building things (engineering), designing experiences (design), or connecting with people (customer-facing)?",
  "Do you prefer working remotely, in an office, or a mix of both?",
  "What's the most important thing you look for in a workplace?",
  "Any specific technologies or tools you're passionate about?",
];

export const assessmentPrepTips = [
  "Take a deep breath - you've got this! 💪",
  "The assessment is designed to understand your strengths, not trick you.",
  "Feel free to take short breaks if needed.",
  "Read each question carefully before answering.",
  "Trust your instincts - your experience has prepared you for this!",
];

export const interviewQuestions = [
  "Tell me about a challenging project you've worked on and how you overcame obstacles.",
  "How do you approach learning new technologies or skills?",
  "Describe a time when you had to collaborate with a difficult team member.",
  "What interests you most about working at Salis AI?",
  "Where do you see yourself in 3-5 years?",
  "How do you handle tight deadlines and competing priorities?",
];

export const growthPaths = {
  technical: [
    { title: "Advanced System Design", duration: "4 weeks", platform: "Educative.io" },
    { title: "Cloud Architecture Fundamentals", duration: "3 weeks", platform: "AWS Training" },
    { title: "TypeScript Deep Dive", duration: "2 weeks", platform: "Frontend Masters" },
  ],
  softSkills: [
    { title: "Technical Communication", duration: "2 weeks", platform: "LinkedIn Learning" },
    { title: "Leadership Fundamentals", duration: "3 weeks", platform: "Coursera" },
    { title: "Interview Skills Masterclass", duration: "1 week", platform: "Salis AI Academy" },
  ],
};

// Offer Letter Template
export const offerLetterTemplate = {
  companyName: "Salis AI",
  position: "Senior Software Engineer",
  department: "Engineering",
  startDate: "February 15, 2026",
  salary: "$175,000",
  bonus: "15% annual bonus",
  equity: "0.05% equity",
  benefits: [
    "Comprehensive health, dental, and vision insurance",
    "Unlimited PTO",
    "401(k) with 4% match",
    "$2,000 annual learning budget",
    "Remote work flexibility",
    "Home office setup allowance",
  ],
};

// Onboarding Journey Steps
export const onboardingJourneySteps = [
  { id: "welcome", title: "Welcome & Introduction", icon: "💜", status: "in-progress" },
  { id: "personalize", title: "Personalize Your Experience", icon: "✨", status: "pending" },
  { id: "accounts", title: "Account Setup & Tools", icon: "⚙️", status: "pending" },
  { id: "company", title: "Company Introduction", icon: "🏢", status: "pending" },
  { id: "role", title: "Your Role & Team", icon: "👤", status: "pending" },
  { id: "team", title: "Meet Your Team", icon: "👥", status: "pending" },
  { id: "learning", title: "Learning & Resources", icon: "📚", status: "pending" },
  { id: "ready", title: "Ready to Go!", icon: "🚀", status: "pending" },
];