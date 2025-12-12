# Professional React Landing Page

🚀 A modern, responsive landing page built with React and Vite featuring a beautiful hero section, features showcase, testimonials, and contact form.

**Live Demo**: https://react-landing-page-cyan-pi.vercel.app

---

## Table of Contents
1. [Quick Start](#quick-start)
2. [How This Project Was Built](#how-this-project-was-built)
3. [Complete Setup Guide (For Beginners)](#complete-setup-guide-for-beginners)
4. [Project Structure](#project-structure)
5. [Features](#features)
6. [Available Scripts](#available-scripts)
7. [Customization Guide](#customization-guide)
8. [Deployment](#deployment)

---

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/boyila/react-landing-page.git
cd react-landing-page

# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173 in your browser.

---

## How This Project Was Built

This project was created using **Rovo Dev CLI** (Atlassian's AI coding agent) with natural language prompts. Instead of writing code manually, we asked AI to generate the entire landing page.

### The Process:

1. **Used Rovo Dev CLI** - An AI-powered terminal interface integrated with ACLI
2. **Gave Natural Language Prompts** - Simply described what we wanted
3. **AI Generated Code** - Complete React components, styling, and configuration
4. **Pushed to GitHub** - Uploaded the generated code
5. **Deployed to Vercel** - One-click deployment for free hosting

This approach is 10-100x faster than traditional development!

---

## Complete Setup Guide (For Beginners)

Following this guide, you'll build a complete React website from scratch using AI, push it to GitHub, and deploy it live to the internet.

### Step 1: Install ACLI (Atlassian Command Line Interface) on Windows

1. Open **PowerShell as Administrator**
2. Run this command:

```powershell
Invoke-WebRequest -Uri https://acli.atlassian.com/windows/latest/acli_windows_amd64/acli.exe -OutFile acli.exe
```

3. Verify installation:

```powershell
.\acli.exe --version
```

You should see: `acli version X.X.X`

### Step 2: Create Atlassian Account & API Token

1. Sign up at https://atlassian.com
2. Go to: https://id.atlassian.com/manage-profile/security/api-tokens
3. Click **"Create API token"**
4. Give it a name (e.g., "rovo-cli")
5. Set expiry date (90 days recommended)
6. Click **"Create"** and **copy the token**

### Step 3: Create Project Folder

```powershell
mkdir C:\projects\my-react-website
cd C:\projects\my-react-website
pwd  # Verify you're in the right folder
```

### Step 4: Login to Rovo Dev CLI

```powershell
C:\WINDOWS\system32\acli.exe rovodev auth login
```

When prompted:
- **Email**: Your Atlassian email
- **API Token**: Paste the token you copied in Step 2

You should see: `✓ Authentication successful`

### Step 5: Start Rovo Dev (AI Coding Agent)

```powershell
C:\WINDOWS\system32\acli.exe rovodev run
```

You'll see a welcome screen and a `>` prompt. This is your AI assistant!

### Step 6: Ask AI to Generate Your Website

At the `>` prompt, type:

```
Create me a professional React landing page with a hero section, features showcase, testimonials section, and a contact form. Make it modern and responsive with beautiful styling.
```

Press Enter and **wait** (don't interrupt it). Rovo Dev will:
- Generate React components
- Create styling (CSS)
- Setup configuration files
- Install dependencies
- Start local dev server

This takes 2-5 minutes.

### Step 7: View Your Website Locally

Look in the output for:

```
Local:   http://localhost:5173/
```

Open this URL in your browser to see your website!

### Step 8: Refine with More Prompts (Optional)

In Rovo Dev (at the `>` prompt), you can ask for changes:

```
# Fix broken images
Fix all broken images and replace them with images from Unsplash

# Add more sections
Add an About page and a Pricing section

# Change colors
Change the color scheme to dark mode
```

Each change is applied instantly!

### Step 9: Exit Rovo Dev

```
/exit
```

You're back to regular PowerShell. Your complete website is in `C:\projects\my-react-website`

### Step 10: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name**: `my-react-website` (or any name)
3. **Description**: "Professional React landing page"
4. **Public** (so it's visible to everyone)
5. Click **"Create repository"**

### Step 11: Upload Files to GitHub

1. On GitHub, click **"Add file"** → **"Upload files"**
2. In PowerShell, open File Explorer:

```powershell
explorer .
```

3. Select and drag these to GitHub (skip `node_modules`):
   - `src/` folder ✅
   - `public/` folder ✅ (if exists)
   - `package.json` ✅
   - `package-lock.json` ✅
   - `vite.config.js` ✅
   - `index.html` ✅
   - `README.md` ✅

4. Scroll down and click **"Commit changes"**

Your website code is now on GitHub!

### Step 12: Deploy to Vercel (Go Live)

1. Go to https://vercel.com/dashboard
2. Click **"Import Project"** → **"Import Git Repository"**
3. Find your repository in the list
4. Click **"Import"**
5. Vercel auto-detects settings (Vite + React)
6. Click **"Deploy"**

Wait 2-3 minutes for deployment to complete.

**Your website is now LIVE!** 🎉

Vercel gives you a public URL:
```
https://my-react-website-XXXX.vercel.app
```

Every time you push code to GitHub, Vercel automatically redeploys!

---

## Project Structure

```
react-landing-page/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── Features.jsx
│   │   ├── Features.css
│   │   ├── Testimonials.jsx
│   │   ├── Testimonials.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
│   └── vite.svg
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Features

✨ **Modern Design** - Beautiful gradients, animations, and transitions  
📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop  
⚡ **Fast Performance** - Built with Vite for lightning-fast development  
🎨 **Smooth Animations** - Elegant fade-in and hover effects  
📋 **Contact Form** - Functional form with validation  
🎯 **Easy to Customize** - Clean code structure with separate CSS files  

---

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server at http://localhost:5173

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing

---

## Customization Guide

### Change Colors

Edit `src/index.css` and modify the CSS variables:

```css
:root {
  --primary-color: #7c3aed;  /* Change this */
  --primary-hover: #6d28d9;  /* And this */
  /* ... other colors */
}
```

### Change Text Content

Edit the component files in `src/components/`:
- `Hero.jsx` - Main headline and tagline
- `Features.jsx` - Feature cards
- `Testimonials.jsx` - Customer testimonials
- `Contact.jsx` - Contact form and info
- `Footer.jsx` - Footer links

### Change Images

Replace image URLs in:
- `src/components/Features.jsx`
- `src/components/Testimonials.jsx`
- `src/components/Hero.jsx`

Use free image services:
- https://unsplash.com
- https://pexels.com
- https://pixabay.com

### Add Navigation Links

Edit `src/components/Navbar.jsx` to add/remove menu items

---

## Deployment

### Deploy to Vercel (Recommended - Free)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

**That's it!** Your site is live and updates automatically with each GitHub push.

### Deploy to Other Platforms

**Netlify**:
1. Connect your GitHub
2. Set build command: `npm run build`
3. Set publish directory: `dist`

**GitHub Pages**:
1. Follow Vite's guide: https://vitejs.dev/guide/static-deploy.html

---

## Tips for Next Projects

1. **Use Rovo Dev** - It's 10x faster than coding manually
2. **Start with clear prompts** - Describe exactly what you want
3. **Iterate with follow-up prompts** - Ask for refinements
4. **Keep GitHub & Vercel bookmarked** - You'll use them a lot
5. **Document your process** - Like this README!

---

## Made with ❤️ using Rovo Dev AI

Built faster with Atlassian's AI coding agent instead of writing code manually.

**Next project? Follow this guide again!**
