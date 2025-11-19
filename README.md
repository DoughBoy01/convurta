# Convurta - AI-Powered Sales Automation Platform

A mobile-first marketing website showcasing automated sales follow-up services using conversational AI, AI calling, and smart workflows.

## 🎯 Features

- **Mobile-First Design** - Optimized for all devices with responsive breakpoints (480px, 768px, 1024px)
- **Interactive ROI Calculator** - Real-time calculation with sliders and dynamic charts
- **Live Demo Simulator** - Step-by-step visualization of AI automation workflow
- **Case Studies Carousel** - Swipeable showcase of real customer success stories
- **Dark/Light Mode** - Theme toggle with smooth transitions
- **Performance Optimized** - Built with Next.js 16 and Tailwind CSS v4
- **Accessibility First** - WCAG compliant with proper focus states and ARIA labels

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to see the website.

## 📁 Project Structure

```
convurta/
├── app/
│   ├── layout.tsx          # Root layout with Inter font
│   ├── page.tsx            # Main page assembling all sections
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Container.tsx
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── ROICalculator.tsx
│   │   ├── DemoSimulator.tsx
│   │   ├── CaseStudies.tsx
│   │   └── AutomationShowcase.tsx
│   └── features/           # Feature-specific components
└── public/                 # Static assets
```

## 🎨 Design System

### Color Palette

- **Primary**: `#fe4d39` - Brand red for CTAs and highlights
- **Primary Hover**: `#e6392a` - Darker red for hover states
- **Secondary**: `#f8f9fa` - Light gray for backgrounds
- **Success**: `#28a745` - Green for positive metrics
- **Dark Text**: `#343a40` - Main text color
- **Accent**: `#6c757d` - Secondary text and icons

### Typography

- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold (700), responsive sizing with `clamp()`
- **Body**: Regular (400), 16px base with 1.5 line height
- **Mobile Scale**: 14-18px for optimal readability

### Responsive Breakpoints

- **Mobile**: 480px
- **Tablet**: 768px
- **Desktop**: 1024px

## 🧩 Key Components

### Hero Section
- Full-width banner with animated SVG workflow
- Pulsing CTA button for urgency
- Stats display (20-30% growth, 60-80% savings)

### Services Grid
- Three-card layout (AI Calling, Conversational AI, Workflows)
- Modal popups with detailed features and metrics
- Hover animations and swipe gestures

### ROI Calculator
- Interactive sliders for inputs (leads, deal value, costs)
- Real-time bar chart using Recharts
- Calculated savings and revenue projections

### Demo Simulator
- 4-step automation workflow
- Live terminal-style output
- Customizable lead data inputs

### Case Studies Carousel
- Swipeable slides with drag support
- Before/after metrics display
- Auto-advance with pause on interaction

### Automation Showcase
- Live form with automation trigger
- Code preview in terminal style
- Visual workflow demonstration

## 🛠 Tech Stack

- **Framework**: Next.js 16.0.3 (Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## 📊 Performance Targets

- Lighthouse Score: 90+ (mobile)
- Time on Interactive Sections: 20%+
- Mobile Usability: 95%
- First Contentful Paint: <1.5s

## ♿ Accessibility

- Semantic HTML throughout
- Keyboard navigation support
- Focus indicators (2px solid primary)
- ARIA labels for interactive elements
- Color contrast ratio: 4.5:1 minimum

## 🎯 Success Metrics

- 25-40% engagement boost through interactive demos
- 90% of actions completable in <30 seconds on mobile
- 15%+ higher CTR from A/B tested CTAs
- 20-30% sales growth for clients
- 60-80% operational cost savings

## 📱 Mobile Optimization

- Touch targets: Minimum 48px height
- Thumb-friendly navigation
- Bottom sticky nav for quick access
- Swipe gestures for carousels
- Optimized images (WebP format)

## 🚀 Deployment

Built for deployment on Vercel, Netlify, or any Node.js hosting platform.

```bash
# Build production bundle
npm run build

# Start production server
npm start
```

## 📄 License

All rights reserved © 2025 Convurta

## 🤝 Contact

- Email: hello@convurta.com
- Phone: +1 (234) 567-890
- Location: San Francisco, CA

---

Built with ❤️ using AI-powered automation (we practice what we preach!)
