# 📊 Data Analytics Command Center | Professional Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-orange?style=flat&logo=three.js)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A premium, interactive, and recruiter-focused web-based **Data Analytics Command Center** showcasing the professional profile, skills, and projects of **Ghouri Sohel Khan**, a Senior Data Analyst & Business Intelligence Developer.

Designed with a high-end, cyberpunk red-and-black aesthetic, the portfolio replicates an active data operations center, featuring live telemetry diagnostic readouts, animated HUD widgets, dynamic charts, and floating holographic KPI panels.

---

## 🖥️ Command Center Interface Preview

The application features:
* **Global Glassmorphism UI**: High-contrast, semi-transparent frosted cards with neon-red borders and micro-glow shadows.
* **Single WebGL Canvas Node-Network**: A persistent, page-height particle-plexus simulation that floats seamlessly behind all sections without rendering duplicate Canvas instances.
* **Holographic KPI Panels**: Slow-floating widgets representing real-time analyst performance metrics:
  - **Data Accuracy**: `98.7%`
  - **Dashboard Performance**: `+24%`
  - **SQL Queries Written**: `1K+`
  - **AI Workflows Built**: `5+`

---

## 🛠️ Tech Stack & Architecture

This project is built using a modern, performant web development stack:

* **Framework:** [Next.js](https://nextjs.org/) (React 19, App Router)
* **Animations:** [Framer Motion](https://www.framer.com/motion/) (For interactive transitions, hover physics, and smooth entry animations)
* **Styling:** Vanilla CSS & Tailwind CSS (Custom-themed palette leveraging rich dark tones `#050505` and cyber-neon red `#ff3131`)
* **Icons & UI Elements:** [Lucide React](https://lucide.dev/) for clean telemetry vector icons
* **Client-Side Dynamics:** High-fidelity HTML5 Canvas with custom particle math for interactive background networks

---

## 📂 Project Structure

```text
portfolio-website/
├── src/
│   ├── app/                    # Next.js App Router Pages & Global Configs
│   │   ├── globals.css         # Custom animations, glassmorphism utility classes, & neon glows
│   │   ├── layout.js           # Page wrapper and global HTML definitions
│   │   └── page.js             # Main landing template rendering command modules
│   └── components/             # Reusable Dashboard & Section Components
│       ├── About.jsx           # Diagnostics terminal and bio visualization
│       ├── AnimatedBackground.jsx # Plexus physics background & holographic KPI panels
│       ├── Certifications.jsx  # Categorized certificate grid (PDF/Image preview modal)
│       ├── Contact.jsx         # Telemetry connection test contact form
│       ├── CustomCursor.jsx    # Custom interactive cyber-dot cursor
│       ├── Hero.jsx            # Dynamic Circular HUD, telemetry stats, and custom profile image
│       ├── Navbar.jsx          # Sleek high-tech header with node connection status
│       ├── Projects.jsx        # Project showcases, SQL/Python EDA case studies, and live links
│       ├── Skills.jsx          # Interactive hexagonal diagnostics skills grid
│       └── Timeline.jsx        # Cyberpunk milestone tracker for professional experience
├── public/
│   ├── certificates/           # Root directory containing certificates (PDF/Images)
│   └── hero-image.png          # Integrates with Circular HUD in the Hero module
```

---

## 🚀 Getting Started

To run the Data Analytics Command Center locally, execute the following steps:

### Prerequisites
* [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
* [npm](https://www.npmjs.com/) (installed with Node.js)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/portfolio-website.git
   cd portfolio-website
   ```
2. Install package dependencies:
   ```bash
   npm install
   ```

### Running the Development Server
Start the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser to interact with the dashboard.

### Building for Production
To optimize the codebase and run verification checks:
```bash
npm run build
```
Start the production server:
```bash
npm run start
```

---

## 🛡️ Git & Vercel Deployment Optimization

* **Custom `.gitignore`**: Pre-configured to prevent node dependencies (`node_modules/`), build caches (`.next/`), system configuration files (`.DS_Store`), and local environment variables (`.env*`) from being committed to source control.
* **Responsive Design**: Designed from the ground up to scale telemetry cards and diagnostic grids seamlessly from ultra-wide 4K displays down to mobile screens.
