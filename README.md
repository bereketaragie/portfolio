# 🎯 Your Modern Portfolio

A **clean, modern, single-page portfolio** built with React & Next.js. No database, no backend, just your CV online.

**Live Demo**: [Will be deployed to Vercel]

---

## 🚀 Quick Start (5 Minutes)

### 1. Setup
```bash
# Clone/extract the code
cd portfolio

# Install dependencies
npm install
# or: pnpm install (if you prefer pnpm)

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) - your portfolio is live!

### 2. Update Your CV Data
**Edit**: `/data/portfolio.ts`

This is your **single source of truth**. Update:
- Your name, email, phone
- Education details
- All your skills
- Your projects
- Work experience
- Languages, certifications
- Social media links

That's it! Everything automatically updates on your site.

### 3. Deploy
```bash
# Build for production
npm run build

# Option A: Deploy to Vercel (recommended, 1-click)
# 1. Push code to GitHub
# 2. Go to vercel.com, click "New Project"
# 3. Import your GitHub repo
# 4. Click Deploy - you're live!

# Option B: Run locally
npm start
```

---

## 📁 What's Inside

```
your-portfolio/
├── data/portfolio.ts          ⭐ YOUR CV DATA (EDIT THIS)
├── components/                   # Portfolio sections
│   ├── hero.tsx                  # Hero/intro
│   ├── about.tsx                 # Education
│   ├── skills.tsx                # Skills grid
│   ├── projects.tsx              # Your projects
│   ├── experience.tsx            # Work history
│   ├── contact.tsx               # Contact section
│   └── ...other components
├── app/
│   ├── page.tsx                  # Main page (combines all sections)
│   ├── layout.tsx                # Theme & metadata
│   └── globals.css               # Colors & styling
├── SETUP_GUIDE.md                # Detailed setup instructions
├── ARCHITECTURE.md               # Technical details
└── package.json                  # Dependencies
```

**Key files you'll modify**:
1. `/data/portfolio.ts` - Your CV (90% of updates)
2. `/app/globals.css` - Colors/theme (if you want)
3. Individual components - Layout/styling (optional)

---

## 📝 How to Update Your CV

Open `/data/portfolio.ts` and update each section:

```typescript
export const portfolioData = {
  name: "YOUR NAME",                    // Your full name
  email: "your@email.com",              // Contact email
  phone: "+1 (XXX) XXX-XXXX",           // Phone number
  location: "City, Country",            // Where you're based
  subtitle: "Your Job Title",           // e.g., "Full Stack Developer"
  bio: "Your professional summary",     // About you (2-3 sentences)

  education: {
    university: "University Name",
    degree: "Your Degree",
    year: "2024",
    gpa: "3.8",
  },

  skills: {
    languages: ["JavaScript", "Python", ...],      // Programming languages
    frameworks: ["React", "Node.js", ...],         // Frameworks/libraries
    databases: ["MongoDB", "PostgreSQL", ...],     // Databases
    tools: ["Git", "Docker", ...],                 // Tools & technologies
  },

  projects: [
    {
      id: 1,
      title: "Project Name",
      description: "What your project does",
      technologies: ["React", "Node.js"],
      highlights: ["Feature 1", "Feature 2"],
    },
    // Add more projects...
  ],

  experience: [
    {
      id: 1,
      position: "Job Title",
      company: "Company Name",
      description: "What you did there",
    },
    // Add more jobs...
  ],

  softSkills: ["Communication", "Problem Solving", ...],
  languages: [
    { language: "English", level: "Fluent" },
    { language: "Spanish", level: "Intermediate" },
  ],

  certifications: ["Certification Name", ...],

  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
  },
};
```

**That's it!** Everything on your portfolio updates automatically.

---

## 🎨 Customize Colors & Design

### Change Primary Color

In `/app/globals.css`, find and edit:

```css
:root {
  --primary: oklch(0.38 0.16 265);  /* Change this */
}

.dark {
  --primary: oklch(0.76 0.17 265);  /* Dark mode version */
}
```

Use this tool to pick colors: https://oklch.evilmartians.io/

**Popular color values**:
- Blue: `oklch(0.38 0.16 265)`
- Purple: `oklch(0.35 0.18 315)`
- Green: `oklch(0.40 0.16 155)`
- Red: `oklch(0.40 0.16 25)`

### Change Font

In `/app/layout.tsx`:

```typescript
// Current: Geist font
import { Geist } from 'next/font/google'

// Change to different font:
import { Inter } from 'next/font/google'        // Simple, clean
import { Poppins } from 'next/font/google'      // Modern, friendly
import { Roboto } from 'next/font/google'       // Professional
import { Playfair_Display } from 'next/font/google'  // Elegant
```

Then update in globals.css:
```css
@theme inline {
  --font-sans: 'YourFontName', ...;
}
```

---

## 🛠️ Development

### File Structure Overview

```
Components              What it displays
──────────────────────────────────────────
hero.tsx               Your name + headline + CTA buttons
about.tsx              Education + languages
skills.tsx             Skills grouped by category (tags)
projects.tsx           Project cards
experience.tsx         Job history
contact.tsx            Contact form + social links
footer.tsx             Footer with quick links
navigation.tsx         Header + dark mode toggle
```

### Hot Reload Development

Changes auto-reload while dev server is running:

```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2 (same folder): Edit files
# Edit /data/portfolio.ts, save
# Browser updates automatically!
```

### Build & Test Production Version

```bash
# Create optimized production build
npm run build

# Test it locally (without dev hot-reload)
npm start

# Open http://localhost:3000
# Test everything works
```

---

## 🚢 Deploy to Vercel (Recommended)

Vercel is the creator of Next.js. Deployment is **free** and **automatic**.

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### Step 2: Deploy
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repo
4. Click "Deploy"
5. Get live URL in 2 minutes!

### Step 3: Updates
Every time you push to GitHub, Vercel auto-deploys. So:

```bash
# Edit your CV
nano data/portfolio.ts

# Commit and push
git add .
git commit -m "Update CV"
git push

# Wait 1-2 minutes... your site is updated!
```

---

## 📋 Updating Your Portfolio

### Add a New Project

In `/data/portfolio.ts`:

```typescript
projects: [
  {
    id: 1,
    title: "Existing Project",
    // ...
  },
  {
    id: 2,                              // ← NEW
    title: "My New Awesome Project",
    description: "Built a real-time chat app",
    technologies: ["React", "Firebase", "Tailwind"],
    highlights: ["Real-time messages", "User auth", "Mobile responsive"],
  },
],
```

### Add a New Skill Category

In `/data/portfolio.ts`:

```typescript
skills: {
  languages: [...],
  frameworks: [...],
  databases: [...],
  tools: [...],
  "cloud": ["AWS", "Firebase", "Vercel"],  // ← NEW CATEGORY
},
```

### Update Work Experience

In `/data/portfolio.ts`:

```typescript
experience: [
  {
    id: 1,
    position: "Senior Developer",
    company: "Tech Company Inc",
    description: "Led team of 5 engineers, shipped 3 products",
  },
],
```

---

## 🎯 Next Steps

1. ✅ Download code from v0.app
2. ✅ Extract and open in VS Code
3. ✅ Run `npm install` && `npm run dev`
4. ✅ Edit `/data/portfolio.ts` with YOUR information
5. ✅ See it live at http://localhost:3000
6. ✅ Customize colors in `/app/globals.css` (optional)
7. ✅ Push to GitHub
8. ✅ Deploy to Vercel
9. ✅ Share your portfolio URL!

---

## 📚 Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com
- **Lucide Icons**: https://lucide.dev
- **Color Picker**: https://oklch.evilmartians.io/

---

## ❓ FAQ

**Q: Do I need a database?**  
A: No! Everything is in `/data/portfolio.ts`

**Q: Is it free to host?**  
A: Yes! Vercel is free for personal projects.

**Q: How do I customize it more?**  
A: Edit components in `/components/` or check `ARCHITECTURE.md` for details.

**Q: Can I add a contact form that sends emails?**  
A: Yes, but requires setup (see SETUP_GUIDE.md for email integration).

**Q: How often can I update?**  
A: Anytime! Edit → Git push → Auto-deploys to Vercel.

**Q: Can I add my own domain?**  
A: Yes! Vercel has easy domain setup.

---

## 📄 Architecture

This is a **fully client-side, static portfolio**:

- ✅ **No Database** - All data in one file
- ✅ **No Backend** - Pure React/Next.js frontend  
- ✅ **No Authentication** - It's public
- ✅ **No Server Costs** - Vercel free tier
- ✅ **Lightning Fast** - No database queries
- ✅ **Easy Updates** - Edit one file, push to GitHub

For technical deep-dive, read `ARCHITECTURE.md`

---

## 💡 Tips

1. **Keep CV Data Updated**: Update `/data/portfolio.ts` whenever your CV changes
2. **Use Git**: Commit your changes so you can revert if needed
3. **Test Locally**: Always run `npm run dev` and check locally before deploying
4. **Keep Backups**: GitHub is your backup
5. **Check Dark Mode**: Test both light and dark themes before deploying

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Changes not showing** | Restart dev server: Ctrl+C, then `npm run dev` |
| **Port 3000 in use** | Use different port: `npm run dev -- -p 3001` |
| **Styling looks wrong** | Clear cache: Ctrl+Shift+Delete, hard refresh |
| **Form not working** | Check browser console (F12) for errors |
| **Can't install npm packages** | Try: `rm -rf node_modules` then `npm install` |

---

## 📞 Support

- Read the docs: `SETUP_GUIDE.md` and `ARCHITECTURE.md`
- Check Next.js docs: https://nextjs.org/docs
- Check Tailwind docs: https://tailwindcss.com/docs

---

**Built with ❤️ using React, Next.js, and Tailwind CSS**

Happy coding! 🚀
"# portfolio" 
