# Quick Reference Guide

## TL;DR - In 3 Steps

### Step 1: Download & Setup
```bash
# Extract ZIP file
unzip portfolio.zip
cd portfolio

# Install & run
npm install
npm run dev

# Open: http://localhost:3000
```

### Step 2: Update Your CV
**Edit**: `/data/portfolio.ts`

Replace all the placeholder data with YOUR information. That's it!

### Step 3: Deploy
```bash
git push origin main  # (if using GitHub + Vercel)
```

Automatic deployment! Your site is live.

---

## File Locations (What to Edit)

| What | File | Edit What? |
|------|------|-----------|
| **Your CV Data** | `/data/portfolio.ts` | name, email, skills, projects, experience |
| **Colors** | `/app/globals.css` | CSS variables at the top |
| **Fonts** | `/app/layout.tsx` | Font imports |
| **Hero Section** | `/components/hero.tsx` | Buttons, text layout |
| **Skills Display** | `/components/skills.tsx` | How skills are shown |
| **Projects Cards** | `/components/projects.tsx` | Project layout |
| **Contact Form** | `/components/contact.tsx` | Form fields, styling |

---

## Common Tasks

### Add a New Project
In `/data/portfolio.ts`:
```typescript
projects: [
  {
    id: 3,
    title: "My New Project",
    description: "What it does",
    technologies: ["Tech1", "Tech2"],
    highlights: ["Feature 1", "Feature 2"],
  },
]
```

### Change Primary Color
In `/app/globals.css`:
```css
--primary: oklch(0.38 0.16 265);  /* Change to your color */
```

Use: https://oklch.evilmartians.io/

### Add Social Link
In `/data/portfolio.ts`:
```typescript
social: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",  // Add this
}
```

### Update Experience
In `/data/portfolio.ts`:
```typescript
experience: [
  {
    id: 1,
    position: "Your Job Title",
    company: "Company Name",
    description: "What you did",
  },
]
```

---

## Commands Cheatsheet

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run build            # Create production build
npm start                # Run production build

# Git (if using GitHub)
git add .                # Stage all changes
git commit -m "message"  # Commit with message
git push                 # Push to GitHub (triggers Vercel deploy)

# Package management
npm install              # Install dependencies
npm list                 # List installed packages
npm update               # Update packages
```

---

## Deploy to Vercel

1. Push code to GitHub (using git commands above)
2. Go to https://vercel.com
3. Click "New Project"
4. Select your GitHub repo
5. Click "Deploy"
6. Copy your live URL and share!

**Future updates**: Just `git push` and it auto-deploys!

---

## Color Palette (Current)

| Name | Use | Value |
|------|-----|-------|
| Primary | Main brand color (buttons, links) | `oklch(0.38 0.16 265)` |
| Accent | Secondary highlights | `oklch(0.68 0.16 255)` |
| Background | Page background | `oklch(0.995 0.001 0)` |
| Foreground | Text color | `oklch(0.12 0.015 260)` |

### Dark Mode Colors
Same names, different values at bottom of `/app/globals.css`

---

## Component Structure

```
Navigation (sticky header with logo + dark toggle)
    ↓
Hero (name + subtitle + CTA buttons)
    ↓
About (education + certifications)
    ↓
Skills (skill tags by category)
    ↓
Projects (project cards)
    ↓
Experience (job timeline)
    ↓
Contact (form + contact info)
    ↓
Footer (quick links)
```

Each gets data from `/data/portfolio.ts`

---

## Keyboard Shortcuts (VS Code)

```
Ctrl+`          Open terminal
Ctrl+P          Quick file open
Ctrl+/          Toggle comment
Ctrl+S          Save file
Ctrl+Shift+P    Command palette
Alt+Up/Down     Move line up/down
```

---

## Browser DevTools (F12)

```
Right-click → Inspect       Open DevTools
Console tab                 See errors
Elements tab                See HTML structure
Network tab                 See network requests
```

---

## Dark Mode

Automatically detected from system settings. Users can toggle via button in header.

To test:
- **Light**: Click moon icon in header
- **Dark**: Click sun icon in header

Colors automatically switch using CSS variables!

---

## Responsive Breakpoints (Mobile-First)

| Device | Width | Tailwind | Prefix |
|--------|-------|----------|--------|
| Mobile | < 640px | base | (none) |
| Tablet | ≥ 640px | sm | sm: |
| Desktop | ≥ 768px | md | md: |
| Large | ≥ 1024px | lg | lg: |

Example:
```tsx
<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
  Responsive heading
</h1>
```

---

## Hot Reload Development

While `npm run dev` is running:

1. Edit `/data/portfolio.ts` → Save
2. Browser auto-refreshes (usually <1 second)
3. See your changes immediately

**No need to restart server!** That's the magic of Next.js.

---

## Production Build

```bash
npm run build
# Optimizes CSS, JavaScript, minifies everything
# Output: .next/ folder
# Size: Usually 100-200KB

npm start
# Runs the optimized build locally
# Same as deployed version
```

---

## Database? Backend?

❌ **NONE!** 

- All data: `/data/portfolio.ts`
- Storage: File system
- Hosting: Static files on Vercel

This makes it:
- ✅ Super fast (no database queries)
- ✅ Cheap (free hosting)
- ✅ Secure (nothing to hack)
- ✅ Easy (edit one file)

---

## Deployment Summary

| Platform | Cost | Setup | Update |
|----------|------|-------|--------|
| **Vercel** | Free | 2 min | Auto with git push |
| Netlify | Free | 3 min | Auto with git push |
| GitHub Pages | Free | 5 min | Manual |
| Traditional Hosting | $5-20/mo | 15 min | Manual |

**Recommendation**: Use Vercel (made by Next.js creators)

---

## Troubleshooting Quick Fixes

```bash
# Port 3000 in use?
npm run dev -- -p 3001

# Styling broken?
rm -rf node_modules
npm install
npm run dev

# Changes not showing?
Ctrl+C (stop dev server)
npm run dev (restart)

# Can't save?
Ctrl+S (save file)

# Git issues?
git status (see what changed)
git log (see history)
```

---

## Security Notes

✅ **Safe**: No login, no password, no sensitive data  
✅ **Public**: Portfolio is meant to be shared  
✅ **Simple**: Nothing complex to hack  

Keep your GitHub repo public (unless you want to keep it private for some reason).

---

## Tools You'll Use

| Tool | Purpose | Learn More |
|------|---------|-----------|
| VS Code | Code editor | https://code.visualstudio.com/ |
| Node.js/npm | Package manager | https://nodejs.org/ |
| GitHub | Version control | https://github.com/ |
| Vercel | Hosting | https://vercel.com/ |
| Tailwind CSS | Styling | https://tailwindcss.com/ |
| Next.js | Framework | https://nextjs.org/ |

---

## Extension Ideas (Optional Future)

- Add dark mode toggle (already there!)
- Add contact form email integration
- Add blog section
- Add animations
- Add image gallery
- Add PDF resume download
- Add newsletter signup

Start with these docs, then read `ARCHITECTURE.md` for advanced stuff.

---

## Still Stuck?

1. Check `README.md` - Comprehensive guide
2. Check `SETUP_GUIDE.md` - Detailed setup instructions
3. Check `ARCHITECTURE.md` - Technical deep-dive
4. Google the error message
5. Check official docs:
   - Next.js: https://nextjs.org/docs
   - Tailwind: https://tailwindcss.com/docs
   - React: https://react.dev

---

**You've got this! 🚀**
