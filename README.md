#  Retro / Neo-Brutalist Developer Portfolio

![React](https://img.shields.io/badge/React-19.2.6-blue?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.2-blue?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0.12-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.4-38B2AC?logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0.0-black?logo=framer&logoColor=white)

A high-performance, interactive personal developer portfolio built with a unique **Neo-Brutalist** and **Retro OS** aesthetic. The application showcases full-stack projects, technical architecture, and system design expertise wrapped in an engaging, pixel-perfect user interface.

##  Features

- **Neo-Brutalist UI Design:** High-contrast borders, stark shadows (`shadow-retro`), and bold typography to create a memorable "quiet luxury" meets "retro" aesthetic.
- **Interactive OS Windows:** Project showcases are displayed within interactive "OS Window" components, simulating a retro desktop environment.
- **Dynamic Project Slideshow & Lightbox:** Built-in image slideshows for projects that can be expanded into an immersive, zoomable lightbox overlay.
- **Fluid Animations:** Powered by **Framer Motion** for smooth mounting/unmounting transitions, page reveals, and micro-interactions.
- **Fully Responsive:** Carefully crafted layouts that scale perfectly from mobile devices to ultra-wide desktop monitors.
- **Accessible & Performant:** Semantic HTML, highly optimized asset loading with Vite, and responsive state management (React 19).

##  Technologies & Tools

- **Frontend Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Customized for Neo-Brutalist tokens)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

##  Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ma44ass/assmadevportfolio.git
   cd assmadevportfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173` in your browser.

##  Build for Production

To create an optimized production build:

```bash
npm run build
```

You can preview the built application locally using:
```bash
npm run preview
```

##  Project Structure (Overview)

```text
├── src/
│   ├── components/      # Reusable UI components (ProjectSwitcher, OSWindow, etc.)
│   ├── assets/          # Static assets, images, fonts
│   ├── App.tsx          # Main application root component
│   ├── main.tsx         # React DOM rendering entry point
│   └── index.css        # Global CSS and Tailwind directives (Neo-brutalist variables)
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind theme extensions (colors, shadows, fonts)
└── vite.config.ts       # Vite configuration
```

##  License

Designed and developed by Assma. All rights reserved.
