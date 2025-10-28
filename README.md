# AfriFoundry

**Empowering Africa's Grassroots Innovators**

AfriFoundry is a full-stack web application that bridges raw ideas to community-ready solutions through our D.R.E.A.M. validation framework. We empower students, workers, and thinkers across Africa in health, education, and innovation sectors—ensuring no idea dies in notebooks.

![AfriFoundry](https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800)

## Features

### D.R.E.A.M. Framework
- **D**iscover: Explore our Problem Bank of real African challenges
- **R**efine: Validate and refine your solution approach
- **E**thics: Secure community approval and ethical clearance
- **A**nalyze: Get AI-powered insights for African contexts
- **M**anifest: Build prototype and scale to impact

### Platform Capabilities
- 🌍 Universal Access (USSD, Web, WhatsApp)
- 🤖 AI-Powered Analysis tailored to African contexts
- 🛡️ Ethics-first validation process
- 🌱 Problem Bank with real community challenges
- 👥 Mentor Network connections
- 🚀 Scaling pathways to funders and incubators

## Tech Stack

### Frontend
- **React 18+** with TypeScript
- **Vite** for blazing-fast builds
- **Tailwind CSS 3.x** for styling
- **Framer Motion** for animations
- **React Hook Form** for form management
- **React Hot Toast** for notifications
- **Swiper** for image carousels
- **React Scroll** for smooth navigation

### Backend
- **Supabase** for database and authentication
- PostgreSQL database with Row Level Security (RLS)
- Real-time subscriptions and form submissions

## Getting Started

### Prerequisites
- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/afrifoundry.git
cd afrifoundry
```

2. Install dependencies:
```bash
npm install
```

3. Environment Setup:
The `.env` file is already configured with Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Database Schema

### Tables

#### submissions
Stores innovation idea submissions from users
- `id` (uuid) - Primary key
- `name` (text) - Innovator's name
- `email` (text) - Contact email
- `idea` (text) - Innovation description
- `platform` (text) - Preferred platform (USSD/Web/WhatsApp)
- `created_at` (timestamptz) - Submission timestamp

#### subscribers
Email subscription list
- `id` (uuid) - Primary key
- `email` (text, unique) - Subscriber email
- `created_at` (timestamptz) - Subscription timestamp

#### problems
Problem Bank of community challenges
- `id` (uuid) - Primary key
- `title` (text) - Problem title
- `description` (text) - Detailed description
- `category` (text) - Category (health/education/innovation)
- `location` (text) - African region/country
- `created_at` (timestamptz) - Creation timestamp

## Design Philosophy

### Aesthetic Principles
- **Warm Minimalism**: Clean white canvas with subtle African warmth
- **Sophisticated Simplicity**: Uber-like whitespace meets Stripe's precision
- **Accessible Design**: WCAG 2.1 AA compliant with 7:1 contrast ratios
- **Responsive First**: Mobile-first approach (320px+, 768px, 1200px+ breakpoints)

### Color Palette
- **Primary**: #FF6B35 (Warm orange for CTAs and accents)
- **Secondary**: #0A2540 (Dark blue for headings and text)
- **Background**: #FFFFFF (Pure white)
- **Neutral**: #F8FAFC (Subtle dividers)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Line Height**: 150% for body, 120% for headings

### Spacing
Golden ratio scale (1.618) for consistent rhythm:
- Base: 1rem (16px)
- Level 1: 1.618rem
- Level 2: 2.618rem
- Level 3: 4.236rem

## Project Structure

```
afrifoundry/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Hero.tsx            # Landing hero section
│   │   ├── About.tsx           # About section
│   │   ├── WhatWeDo.tsx        # Services overview
│   │   ├── Dream.tsx           # D.R.E.A.M. framework
│   │   ├── JoinUs.tsx          # Submission form
│   │   ├── Team.tsx            # Team members
│   │   ├── Footer.tsx          # Footer with subscription
│   │   └── AuthModal.tsx       # Login/Signup modal
│   ├── lib/
│   │   └── supabase.ts         # Supabase client config
│   ├── App.tsx                 # Main application
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── .env                        # Environment variables
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## Key Features Implementation

### Smooth Scrolling Navigation
Uses `react-scroll` for seamless section navigation with spy functionality to highlight active sections.

### Form Validation
React Hook Form with real-time validation and user-friendly error messages.

### Toast Notifications
React Hot Toast provides elegant feedback for user actions (submissions, subscriptions, auth).

### Image Carousels
Swiper.js with autoplay and fade effects for showcasing innovators and challenges.

### Authentication
Supabase Auth with email/password login and signup, JWT-based sessions.

### Database Security
Row Level Security (RLS) policies ensure:
- Public can submit ideas and subscribe
- Authenticated users can view their submissions
- Problem Bank is publicly accessible

## Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Environment Variables
Ensure these are set in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Contributing

We welcome contributions! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

© 2025 AfriFoundry. All rights reserved.

## Contact

- **Email**: hello@afrifoundry.org
- **WhatsApp**: [Join our community](https://wa.me/message)
- **Twitter**: [@afrifoundry](https://twitter.com/afrifoundry)
- **LinkedIn**: [AfriFoundry](https://linkedin.com/company/afrifoundry)

## Mission & Vision

**Mission**: Empower Africa's grassroots innovators to Think, Build, and Heal their communities through validated, ethical, and impactful solutions.

**Vision**: Create an inclusive innovation economy across Africa by 2035, where every idea has the opportunity to transform into reality.

---

Built with care for Africa's innovators.
