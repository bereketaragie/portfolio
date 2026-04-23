# Portfolio Setup & Development Guide

## Quick Overview

This is a **modern, single-page portfolio** built with React and Next.js. It showcases your professional profile with projects, skills, experience, and a contact form.

**Tech Stack:**
- **Frontend Framework**: Next.js 16+ (React framework)
- **Styling**: Tailwind CSS v4 + Custom Design Tokens
- **UI Components**: shadcn/ui (pre-built accessible components)
- **Icons**: Lucide React
- **Theme**: Dark/Light mode support (next-themes)
- **Database**: None (static content only)
- **Backend**: None required (contact form can be extended later)
- **Hosting**: Vercel (recommended) or any Node.js server

---

## Project Structure (Simplified)

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout (theme provider, metadata)
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles & color tokens
├── components/
│   ├── navigation.tsx      # Header with dark mode toggle
│   ├── hero.tsx            # Hero/intro section
│   ├── about.tsx           # About & education
│   ├── skills.tsx          # Skills grid
│   ├── projects.tsx        # Project showcase
│   ├── experience.tsx      # Work experience
│   ├── contact.tsx         # Contact form & cards
│   ├── footer.tsx          # Footer
│   ├── theme-provider.tsx  # Dark/light mode setup
│   └── ui/                 # Pre-built shadcn components (button, card, input, etc.)
├── data/
│   └── portfolio.ts        # ALL YOUR CV DATA GOES HERE ⭐
├── public/                 # Static assets (images, icons)
├── package.json            # Dependencies
└── tailwind.config.ts      # Tailwind configuration
```

---

## How to Use in VS Code

### Step 1: Setup Project Locally

1. **Download the code** from v0.app (click the download button in top right)
2. **Extract** the ZIP file to your desired location
3. **Open in VS Code**:
   ```bash
   cd path/to/portfolio
   code .
   ```

### Step 2: Install Dependencies

Open the terminal in VS Code (Ctrl+` or Cmd+`) and run:

```bash
# Install all dependencies
npm install
# or
pnpm install
# or
yarn install
```

### Step 3: Add Your CV Data

**⭐ This is the most important step!**

Open `/data/portfolio.ts` and update ALL the data with your information:

```typescript
export const portfolioData = {
  name: 'Your Full Name',
  email: 'your.email@example.com',
  phone: '+1 (XXX) XXX-XXXX',
  location: 'City, Country',
  subtitle: 'Your Professional Title',
  bio: 'Your professional bio/summary',

  education: {
    university: 'Your University Name',
    degree: 'Your Degree (e.g., BS in Computer Science)',
    year: '2024',
    gpa: '3.8',
  },

  skills: {
    languages: ['JavaScript', 'TypeScript', 'Python', 'Dart', 'SQL'],
    frameworks: ['React', 'Next.js', 'Flutter', 'Express.js', 'MongoDB'],
    databases: ['MongoDB', 'PostgreSQL', 'Firebase'],
    tools: ['Git', 'Docker', 'VSCode', 'Figma'],
  },

  projects: [
    {
      title: 'Your Project 1',
      description: 'Project description',
      technologies: ['React', 'Node.js', 'MongoDB'],
      highlights: ['Feature 1', 'Feature 2'],
    },
    // Add more projects...
  ],

  experience: [
    {
      position: 'Job Title',
      company: 'Company Name',
      description: 'What you did',
    },
    // Add more experience...
  ],

  softSkills: ['Communication', 'Problem Solving', 'Leadership'],
  languages: [
    { language: 'English', level: 'Fluent' },
    { language: 'Amharic', level: 'Native' },
  ],

  social: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://twitter.com/yourusername',
  },
};
```

### Step 4: Run the Development Server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Changes to files are auto-reloaded.

### Step 5: Customize Design (Optional)

**Colors & Theme**: Edit `/app/globals.css` (CSS variables at the top)

**Fonts**: Edit `/app/layout.tsx` (import different fonts from next/font/google)

**Spacing & Styling**: Edit individual components in `/components/`

---

## Features Explained

| Feature | File | How to Use |
|---------|------|-----------|
| **Dark/Light Mode** | `components/theme-provider.tsx` | Toggle appears in header automatically |
| **Smooth Scrolling** | All components | Click nav links to jump to sections |
| **Download CV** | `components/hero.tsx` | Button generates .txt file from portfolio.ts data |
| **Contact Form** | `components/contact.tsx` | Form with validation (can connect to email service later) |
| **Responsive Design** | All components | Works on mobile, tablet, desktop automatically |

---

## To Deploy (Make it Live)

### Option 1: Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your GitHub repo
4. Click Deploy - it's live!

### Option 2: Deploy Anywhere Else

```bash
# Build for production
npm run build

# Start production server
npm start
```

Then upload to Netlify, GitHub Pages, Heroku, or your own server.

---

## What NOT to Change

- `/components/ui/*` - Pre-built shadcn components (don't modify)
- `/node_modules/` - Auto-generated (don't touch)
- `package.json` dependencies - Unless you know what you're doing

---

## Customization Examples

### Add a New Project

In `/data/portfolio.ts`, add to the `projects` array:

```typescript
{
  title: 'E-Commerce Platform',
  description: 'Full-stack marketplace with payment integration',
  technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
  highlights: ['Real-time notifications', 'Admin dashboard'],
}
```

### Change Primary Color

In `/app/globals.css`, find the `:root` section:

```css
--primary: oklch(0.38 0.16 265); /* Change this value */
```

Try different colors at [oklch.evilmartians.io](https://oklch.evilmartians.io)

### Add Social Links

In `/data/portfolio.ts`, update the `social` object with your links.

---

## Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

**Styling looks wrong?**
- Run `npm install` again
- Restart the dev server
- Clear browser cache

**Changes not showing?**
- Check the terminal for errors
- Restart the dev server
- Hard refresh browser (Ctrl+Shift+R)

---

## Architecture Summary

- **No Database**: All content is in `/data/portfolio.ts`
- **No Backend**: Pure frontend, static content
- **No API Calls**: Contact form validation only (no email sending by default)
- **Client-Side Rendering**: Everything happens in the browser
- **Theme Support**: Light/Dark mode with automatic detection

This makes it **fast, secure, and easy to deploy**.

---

## Next Steps

1. Update your CV data in `/data/portfolio.ts`
2. Test locally with `npm run dev`
3. Push to GitHub
4. Deploy to Vercel
5. Share your portfolio link!

Need help? Check Next.js docs: [nextjs.org](https://nextjs.org)
