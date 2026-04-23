# Portfolio Architecture & Technical Details

## System Overview

This is a **fully client-side, static portfolio website** with no backend or database requirements. Everything is self-contained and can be deployed to any static hosting service.

---

## Technology Stack

### Frontend Framework
- **Next.js 16+** - React-based framework with built-in optimizations
  - App Router (modern routing system)
  - Server-side rendering (SSR) for better SEO
  - Automatic code splitting
  - API routes (optional, not used currently)

### Styling & Design
- **Tailwind CSS v4** - Utility-first CSS framework
  - No CSS-in-JS, pure utility classes
  - Custom design tokens defined in `/app/globals.css`
  - Dark mode support with CSS variables
  - Responsive by default with mobile-first approach

### UI Components
- **shadcn/ui** - Unstyled, accessible component library built on Radix UI
  - Button, Card, Input, Badge, Accordion, etc.
  - Fully customizable with Tailwind classes
  - Copy-paste components (not npm packages)
  - Located in `/components/ui/`

### Additional Libraries
- **lucide-react** - Icon library (clean SVG icons)
- **next-themes** - Dark/light mode management
- **react-hook-form** - Form validation (contact form)
- **zod** - Schema validation

### NO Backend
- **No Database**: All data is hardcoded in `/data/portfolio.ts`
- **No API Server**: Pure client-side React
- **No Authentication**: Public portfolio
- **No Third-party Services**: Except theme management

---

## Project Structure

```
portfolio/
│
├── app/                              # Next.js app directory
│   ├── layout.tsx                    # Root layout (theme provider, fonts, metadata)
│   ├── page.tsx                      # Main portfolio page (imports all sections)
│   ├── globals.css                   # Global styles & CSS color variables ⭐
│   └── (optional: api routes here)
│
├── components/                       # React components
│   ├── navigation.tsx                # Header with dark mode toggle
│   ├── hero.tsx                      # Hero/intro section
│   ├── about.tsx                     # Education & languages
│   ├── skills.tsx                    # Skills grid by category
│   ├── projects.tsx                  # Project showcase cards
│   ├── experience.tsx                # Work experience timeline
│   ├── contact.tsx                   # Contact form & info
│   ├── footer.tsx                    # Footer with links
│   ├── theme-provider.tsx            # Dark/light mode setup
│   └── ui/                           # shadcn/ui components (button, card, input, etc.)
│
├── data/                             # Content/Data
│   └── portfolio.ts                  # ⭐⭐⭐ YOUR CV DATA GOES HERE
│
├── lib/                              # Utilities
│   └── utils.ts                      # Tailwind class name merger (cn function)
│
├── hooks/                            # React hooks
│   └── use-mobile.ts                 # Responsive breakpoint detection
│
├── public/                           # Static assets
│   ├── icon.svg
│   ├── icon-dark-32x32.png
│   └── icon-light-32x32.png
│
├── styles/                           # (Mostly empty, globals.css is in app/)
│
├── package.json                      # Dependencies & scripts
├── tsconfig.json                     # TypeScript configuration
├── tailwind.config.ts                # Tailwind configuration
├── next.config.mjs                   # Next.js configuration
├── postcss.config.mjs                # PostCSS configuration
├── components.json                   # shadcn/ui configuration
│
├── SETUP_GUIDE.md                    # How to setup & deploy
└── ARCHITECTURE.md                   # This file
```

---

## Data Flow

```
┌─────────────────────────────────────────────────────┐
│         USER'S CV DATA                              │
│   /data/portfolio.ts (SINGLE SOURCE OF TRUTH)      │
└────────────────────┬────────────────────────────────┘
                     │
                     ├──→ components/hero.tsx (displays name, bio)
                     ├──→ components/about.tsx (education, languages)
                     ├──→ components/skills.tsx (all skills grouped)
                     ├──→ components/projects.tsx (projects list)
                     ├──→ components/experience.tsx (job history)
                     └──→ components/contact.tsx (contact info)
                     
                     ALL ↓
┌─────────────────────────────────────────────────────┐
│           app/page.tsx (MAIN PAGE)                  │
│   Imports all components and renders them          │
└─────────────────────────────────────────────────────┘
                     │
                     ↓
         ┌──────────────────────────┐
         │  User sees portfolio     │
         │  in browser              │
         └──────────────────────────┘
```

---

## Component Breakdown

### `/components/navigation.tsx`
- Fixed header at top of page
- Navigation links to each section (scrolls smoothly)
- Dark/light mode toggle button
- Logo/name branding

### `/components/hero.tsx`
- First section users see
- Large name heading
- Professional subtitle
- Call-to-action buttons ("Get in Touch", "Download CV")
- Scroll-down indicator arrow

### `/components/about.tsx`
- Education details (university, degree, GPA)
- Languages spoken (with proficiency levels)
- Certifications

### `/components/skills.tsx`
- Skills organized by category:
  - Languages (Dart, Java, etc.)
  - Frameworks (React, Flutter, etc.)
  - Databases
  - Tools & other technologies

### `/components/projects.tsx`
- Project cards with:
  - Title
  - Description
  - Technology tags
  - Key highlights/features

### `/components/experience.tsx`
- Work experience timeline
- Job title, company name, description

### `/components/contact.tsx`
- Contact information cards (email, phone, location)
- Contact form with validation
- Social media links
- Call-to-action button

### `/components/footer.tsx`
- Quick links to sections
- Copyright info
- Additional footer content

### `/components/theme-provider.tsx`
- Sets up dark/light mode switching
- Uses `next-themes` library
- No need to modify this

---

## Styling System

### Colors (CSS Variables)
All colors are defined in `/app/globals.css` using **OKLCH color space** (perceptually uniform):

```css
:root {
  --primary: oklch(0.38 0.16 265);        /* Blue - main brand color */
  --foreground: oklch(0.12 0.015 260);    /* Dark text color */
  --background: oklch(0.995 0.001 0);     /* Almost white background */
  --accent: oklch(0.68 0.16 255);         /* Cyan accent color */
  --border: oklch(0.89 0.008 260);        /* Light gray border */
  --muted: oklch(0.91 0.008 0);           /* Muted gray */
  /* ...more colors... */
}

.dark {
  /* Dark mode color overrides */
  --primary: oklch(0.76 0.17 265);        /* Lighter blue in dark mode */
  --foreground: oklch(0.94 0.008 0);      /* Light text in dark mode */
  --background: oklch(0.08 0.008 260);    /* Dark background */
  /* ...etc... */
}
```

### Tailwind Classes
Components use Tailwind utility classes:

```tsx
// Example from hero.tsx
<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground">
  {portfolioData.name}
</h1>

// Breakdown:
// text-5xl = 3rem font size (mobile)
// sm:text-6xl = 3.75rem (small screens and up)
// lg:text-7xl = 4.5rem (large screens and up)
// font-bold = font-weight: 700
// text-foreground = color: var(--foreground)
```

### Responsive Design
All components are responsive using Tailwind's breakpoint prefixes:

```
Mobile (default): no prefix
Tablet (640px+): sm:
Desktop (768px+): md:
Large (1024px+): lg:
XL (1280px+): xl:
```

---

## How Each Section Gets Its Data

### Example: Skills Section

1. **Data source**: `/data/portfolio.ts`
   ```typescript
   skills: {
     languages: ["Dart", "Java", "C++", ...],
     frameworks: ["Flutter", "React", ...],
     databases: ["MongoDB", "PostgreSQL", ...],
     tools: ["Git", "Firebase", ...],
   }
   ```

2. **Component file**: `/components/skills.tsx`
   ```typescript
   import { portfolioData } from '@/data/portfolio';
   
   export function Skills() {
     return (
       <section>
         <h2>Skills</h2>
         {/* Maps through categories and displays them */}
         {Object.entries(portfolioData.skills).map(([category, items]) => (
           <div key={category}>
             <h3>{category}</h3>
             {items.map((skill) => (
               <Badge key={skill}>{skill}</Badge>
             ))}
           </div>
         ))}
       </section>
     );
   }
   ```

3. **Render on page**: `/app/page.tsx`
   ```typescript
   import { Skills } from '@/components/skills';
   
   export default function Home() {
     return (
       <>
         {/* ...other sections... */}
         <Skills />
         {/* ...other sections... */}
       </>
     );
   }
   ```

---

## Key Files to Modify

### 1. **Your CV Data** (MOST IMPORTANT)
**File**: `/data/portfolio.ts`

Update all fields with your information:
```typescript
export const portfolioData = {
  name: "YOUR NAME",
  email: "your@email.com",
  phone: "+1 (XXX) XXX-XXXX",
  // ...rest of your CV data
};
```

### 2. **Colors & Theme**
**File**: `/app/globals.css`

Edit the CSS variables in `:root` and `.dark` sections:
```css
--primary: oklch(0.38 0.16 265); /* Change this value */
```

Try colors at: https://oklch.evilmartians.io/

### 3. **Component Content** (Optional)
**Files**: Any `/components/*.tsx`

Edit individual components to customize layouts or sections.

### 4. **Fonts**
**File**: `/app/layout.tsx`

Change from `Geist` to any Google Font:
```typescript
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })
```

---

## Build & Deployment

### Local Development
```bash
npm install      # Install dependencies
npm run dev      # Start dev server on http://localhost:3000
npm run build    # Create optimized build
npm start        # Run production build
```

### Deployment to Vercel (Recommended)
1. Push code to GitHub
2. Import repo at vercel.com
3. Click Deploy - automatic! (no config needed)
4. Get live URL immediately

### Deployment to Other Platforms
```bash
npm run build
# Output goes to .next/ folder

# Then upload to:
# - Netlify (connect GitHub, auto-deploys)
# - GitHub Pages (requires static export)
# - AWS S3 + CloudFront
# - Any Node.js server (npm start)
```

---

## No Database/Backend Needed Because...

1. **Static Content**: All data is in one file (`portfolio.ts`)
2. **Single User**: It's just you, your portfolio
3. **No Authentication**: No login system needed
4. **No User Data**: Not storing visitors' information
5. **Contact Form**: Can be client-side only (add email integration later if needed)

The portfolio is:
- ✅ Fast (no database queries)
- ✅ Cheap (no server costs)
- ✅ Secure (no database breaches)
- ✅ Easy to deploy (static files)
- ✅ Easy to update (just edit one file)

---

## Performance Optimizations

1. **Code Splitting**: Next.js automatically splits code per route
2. **Image Optimization**: (if you add images)
3. **CSS Purging**: Unused Tailwind classes removed from production
4. **Minification**: CSS/JS automatically minified
5. **Caching**: Browser caches assets efficiently

Result: Fast page loads, great SEO, good UX.

---

## Customization Guide

### Add New Project
In `/data/portfolio.ts`, add to `projects` array:
```typescript
{
  id: 3,
  title: "My New Project",
  description: "What it does",
  technologies: ["Tech1", "Tech2"],
  highlights: ["Feature A", "Feature B"],
}
```

### Add New Skill Category
In `/data/portfolio.ts`, add to `skills` object:
```typescript
skills: {
  languages: [...],
  frameworks: [...],
  databases: [...],
  "cloud services": ["AWS", "Firebase", "Vercel"], // NEW
}
```

### Change Primary Color
In `/app/globals.css`, find and change:
```css
--primary: oklch(0.38 0.16 265); /* Original */
--primary: oklch(0.35 0.18 10);  /* More red */
```

### Change Font
In `/app/layout.tsx`:
```typescript
// Replace Geist with Google Font
import { Poppins } from 'next/font/google'
const poppins = Poppins({ weight: ['400', '600', '700'] })
```

Then add to theme in globals.css:
```css
@theme inline {
  --font-sans: 'Poppins', ...;
}
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Changes not showing | Restart dev server (Ctrl+C, then `npm run dev`) |
| Styling broken | Run `npm install` again, clear browser cache |
| Port 3000 in use | Use `npm run dev -- -p 3001` |
| Form not working | Check console for errors (Ctrl+Shift+J in browser) |
| Dark mode not working | Ensure `/components/theme-provider.tsx` is in layout |

---

## What NOT to Touch

- `/components/ui/*` - Pre-built components (don't modify)
- `/node_modules/` - Auto-generated (don't touch)
- `/.next/` - Build cache (don't touch)
- `/public/icon*` - App icons (unless changing branding)

---

## Summary

- **Framework**: Next.js 16 (React with optimizations)
- **Styling**: Tailwind CSS + custom color tokens
- **Components**: shadcn/ui + custom sections
- **Data**: Single file (`portfolio.ts`) = easy to update
- **Database**: None (not needed for static portfolio)
- **Backend**: None (pure client-side)
- **Deployment**: Vercel (recommended) or anywhere Node.js runs

Everything is designed to be **simple, fast, and maintainable**.

---

## Resources

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com
- Lucide Icons: https://lucide.dev
- OKLCH Colors: https://oklch.evilmartians.io/
