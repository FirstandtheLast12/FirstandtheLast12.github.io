# Portfolio Site

A clean, minimal, single-page portfolio site for showcasing projects and skills.
Built with plain HTML, CSS, and JavaScript — no frameworks.

**Live site:** https://[your-github-username].github.io

## What's Inside

### Files

- **index.html** — The main page. Contains all sections: header, hero, skills, projects, contact, footer.
- **style.css** — All styling. Dark theme with cyan accents. Fully responsive (desktop, tablet, mobile).
- **script.js** — Light interactivity. Smooth scrolling and fade-in animations.
- **README.md** — This file.

### How It's Organized

```
index.html
├── Header (navigation)
├── Hero (intro, name, buttons)
├── Skills (4 skill categories in a grid)
├── Projects (3 project cards with links)
├── Contact (email, LinkedIn, GitHub)
└── Footer

style.css
├── Root variables (colors, fonts, spacing)
├── Global styles (body, links, containers)
├── Component styles (header, hero, buttons, cards, etc.)
└── Responsive breakpoints (mobile, tablet)

script.js
├── Smooth scroll handling
└── Intersection observer for fade-in animations
```

## What You Own

### HTML Structure (index.html)

The page is built with **semantic HTML**:
- `<header>` — Navigation at top
- `<section>` — Each major area (hero, skills, projects, contact)
- `<nav>`, `<h1>`, `<h2>`, `<p>`, `<a>` — Standard elements

**Why this matters:** Search engines understand it, screen readers work with it, it's fast.

**Customize it:** Replace:
- "Aaron (Sky)" with your name
- "Is senior at UTEP..." with your bio
- GitHub/LinkedIn URLs with yours
- Email address with yours
- Project descriptions and links
- Skill categories and items

### CSS Structure (style.css)

All styling is in **one file**. It's organized by section:

**Color scheme:**
- `--bg-primary: #0f0f0f` — Very dark background
- `--text-primary: #ffffff` — White text
- `--accent: #00d9ff` — Cyan (highlight color)

**Change the theme:** Edit the `:root` variables at the top. Example:
- Change `--accent` to `#ff00ff` for magenta instead of cyan
- Change `--bg-primary` to `#1a1a2e` for a different shade of dark
- Change font sizes in `:root` to make text bigger/smaller globally

**Responsive design:** The CSS automatically adapts to mobile, tablet, desktop. Three breakpoints at the bottom.

### JavaScript (script.js)

Very light. Does two things:

1. **Intersection Observer** — Fade in sections as you scroll. Smooth, not distracting.
2. **Smooth scrolling** — Nav links scroll smoothly to sections (modern browsers do this by default).

**Keep it simple:** If you want to add more features (like a contact form), add them here. But the site works without it.

## How to Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

**Option A: Use `[username].github.io` (recommended)**

1. Go to GitHub and create a **new repository**
2. Name it exactly: `FirstandtheLast12.github.io`
3. Make it **public**
4. Leave "Initialize with README" unchecked
5. Click **Create repository**

Your site will be live at `https://FirstandtheLast12.github.io`

**Option B: Use a named repository**

1. Create a repository named anything (e.g., `portfolio`)
2. Site will be at `https://FirstandtheLast12.github.io/portfolio`
3. **Skip to "GitHub Pages Settings" below**

### Step 2: Push Your Files to GitHub

Assuming you have **Git installed** and are in your project folder:

```bash
# Initialize local git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "initial: portfolio site"

# Add remote (replace FirstandtheLast12 with your username)
git remote add origin https://github.com/FirstandtheLast12/FirstandtheLast12.github.io.git

# Push to GitHub
git push -u origin main
```

**On Windows PowerShell:**
```powershell
git add .
git commit -m "initial: portfolio site"
git remote add origin https://github.com/FirstandtheLast12/FirstandtheLast12.github.io.git
git push -u origin main
```

### Step 3: GitHub Pages Settings

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Scroll down to **Pages** section (left sidebar)
4. Under "Source," select **main branch** (if using `[username].github.io`, it's automatic)
5. Click **Save**

GitHub will build and deploy automatically. Wait 1–2 minutes.

### Step 4: Check Your Site

Visit `https://FirstandtheLast12.github.io` (or your repo URL) in a browser.

**Troubleshooting:**
- If it's blank, check that `index.html` is in the **root** (not in a folder)
- If styling doesn't load, ensure `style.css` is in the same folder as `index.html`
- Wait 5 minutes — GitHub Pages caching can take time

## Customization Guide

### Change Your Name

In `index.html`, find:
```html
<h1 class="hero-title">Aaron (Sky)</h1>
<title>Aaron (Sky) — Portfolio</title>
```

Replace "Aaron (Sky)" with your name.

### Change Your Bio

In `index.html`, find:
```html
<p class="hero-subtitle">Information Systems | Cybersecurity | Builder</p>
```

Replace with your own subtitle.

### Update Links

Replace these URLs with yours:

```html
<!-- GitHub -->
<a href="https://github.com/FirstandtheLast12" target="_blank">GitHub</a>

<!-- LinkedIn -->
<a href="https://linkedin.com/in/your-profile" target="_blank">LinkedIn</a>

<!-- Email -->
<a href="mailto:your-email@example.com">Email</a>
```

### Change Skills

In `index.html`, edit the skill cards. Example:

```html
<div class="skill-card">
    <h3>Your Skill Category</h3>
    <ul>
        <li>Skill 1</li>
        <li>Skill 2</li>
        <li>Skill 3</li>
    </ul>
</div>
```

### Add/Remove Projects

In `index.html`, duplicate or remove project cards:

```html
<div class="project-card">
    <div class="project-header">
        <h3>Project Name</h3>
    </div>
    <p class="project-description">What it does...</p>
    <div class="project-tags">
        <span class="tag">Tag1</span>
        <span class="tag">Tag2</span>
    </div>
    <div class="project-links">
        <a href="[link]" target="_blank" class="link">GitHub Repo</a>
    </div>
</div>
```

### Change Colors

In `style.css`, edit the `:root` variables:

```css
:root {
    --bg-primary: #0f0f0f;      /* Background */
    --text-primary: #ffffff;    /* Text */
    --accent: #00d9ff;          /* Highlight (buttons, links) */
    --accent-hover: #00a8cc;    /* Hover state */
}
```

**Color tool:** Use https://colorhexa.com to explore colors.

## Performance

This site is **fast**:
- No external dependencies or frameworks
- Single CSS file (~8KB)
- Single JS file (~1KB)
- No build process needed
- GitHub Pages CDN is globally distributed

**Load time:** < 1 second on most connections.

## Browser Support

Works on:
- ✅ Chrome, Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ⚠️ IE 11 (basic styling, no CSS custom properties)

## Next Steps

1. **Personalize:** Update your name, bio, skills, projects, links
2. **Add photos:** If desired, create an `assets/` folder for images and reference them in HTML
3. **QR code:** Generate a QR code linking to this site and add it to your resume
4. **Keep it live:** Push updates whenever you add projects or skills
5. **Analytics (optional):** Add Google Analytics or Vercel Analytics if you want to track visitors

## Deployment Summary

| Step | Command | Time |
|------|---------|------|
| 1. Create GitHub repo | GitHub UI | 1 min |
| 2. Clone repo locally | `git clone [url]` | 1 min |
| 3. Add files | Copy index.html, style.css, script.js | 1 min |
| 4. Push to GitHub | `git add .` + `git commit` + `git push` | 1 min |
| 5. Enable Pages | GitHub Settings | 2–5 min |
| **Total** | — | **10 min** |

Your site is live in 10 minutes.

## What You've Built

You now own:
- ✅ A professional portfolio site
- ✅ Understanding of HTML, CSS, JavaScript
- ✅ A GitHub repo (version control, portfolio piece)
- ✅ A deployment process (push code → live instantly)
- ✅ A foundation to build on (easy to customize, extend)

This is **real work**. You can link to it on your resume, LinkedIn, GitHub profile.

---

**Built with HTML, CSS, and determination.**

Hosted on GitHub Pages. Free. Forever.
