# Salis AI - Human Integration Platform MVP

## Design Guidelines

### Design References
- Modern AI-native platforms like Notion, Linear, Vercel
- Friendly, approachable design with cute graphics
- Glassmorphism and smooth animations

### Color Palette (Primary: #121a6b)
- Primary: #121a6b (Deep Indigo)
- Primary-light: #293079
- Secondary: #414788
- Tertiary: #595e97
- Muted: #7075a6
- Light: #888cb5
- Lighter: #a0a3c3
- Border: #b7bad2
- Background-light: #cfd1e1
- Background-lighter: #e7e8f0
- White: #ffffff

### Typography
- Headings: Inter/Plus Jakarta Sans, font-weight 700
- Body: Inter, font-weight 400
- Accent text: font-weight 500

### Key Component Styles
- Cards: White background with subtle shadow, rounded-xl
- Buttons: Primary #121a6b, hover: #293079, rounded-lg
- Inputs: Border #b7bad2, focus: #121a6b
- Sidebar: White/light background with primary accents
- Chat bubbles: AI = light purple, User = primary

### Animations
- Smooth transitions (300ms ease)
- Fade-in animations for content
- Pulse animations for AI thinking states
- Slide animations for sidebars

### Images to Generate
1. **salis-logo.png** - Cute AI robot mascot logo with friendly face, indigo/purple colors (Style: minimalist, vector-style)
2. **hero-illustration.png** - Abstract illustration of people connecting with AI, flowing lines, indigo gradient (Style: modern illustration)
3. **onboarding-welcome.png** - Friendly AI assistant waving, warm and inviting (Style: cute cartoon)
4. **success-celebration.png** - Celebration confetti with happy characters (Style: cute illustration)

---

## Development Tasks

### Core Files to Create (8 file limit - combining related components):

1. **src/data/mockData.ts** - All hardcoded data (jobs, candidates, users, assessments, etc.)

2. **src/pages/Index.tsx** - Landing page with login/signup options

3. **src/pages/CandidateOnboarding.tsx** - AI welcome chat, interests gathering, resume upload, job matching

4. **src/pages/CandidatePlatform.tsx** - Main candidate dashboard with sidebar, chat, jobs, applications, assessments, interviews

5. **src/pages/HRPlatform.tsx** - HR dashboard with candidates ranking, approvals, offer letters

6. **src/pages/OnboardingPlatform.tsx** - New employee onboarding with AI buddy

7. **src/components/ChatInterface.tsx** - Reusable chat component with voice input

8. **src/App.tsx** - Updated routing and auth context

### Features per Page:

**Landing Page:**
- Animated hero section
- Candidate/HR login buttons
- Signup for new candidates
- Cute mascot graphics

**Candidate Onboarding:**
- AI welcome chat with mic button
- Interest-based questions flow
- Resume upload / LinkedIn input
- Skip button to platform
- AI thinking/loading animation

**Candidate Platform:**
- Sidebar with chat sessions (scrollable, top-down)
- Dashboard with job recommendations
- Applications tracking
- Assessments with prep & accommodations
- AI Interview with video preview
- Mock interview prep
- Growth learning path

**HR Platform:**
- Open positions overview
- Top 5 candidates per role with AI reasoning
- Approve/Reject workflow
- Schedule interviews
- Offer letter generation

**Onboarding Platform:**
- Pre-onboarding checklist
- AI buddy chat
- Day 0 welcome experience
- Team introductions
- Work assistant mode