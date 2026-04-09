# Pranav Kamble - Modern Developer Portfolio

A premium, highly interactive personal portfolio website built to showcase my background as a **Java Full Stack Developer** and **AI/ML Enthusiast**. The site utilizes industry-standard frontend web technologies and features a robust, dynamic scroll-linked canvas animation mapped to a high-framerate image sequence.

## 🚀 Live Preview
Deploy the site easily via [Vercel](https://vercel.com/) or preview it locally. 

## 🧠 Core Technologies Used
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling / CSS**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations / Scroll Tracking**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: Lucide React
- **Typography**: Inter (optimized via `next/font`)

## ✨ Key Features & Architecture

1. **Scroll-Driven HTML5 Canvas Hero Sequence (`CanvasScroll.tsx`)**
   - The primary hero section relies on an advanced `requestAnimationFrame` loop synced directly to the user's mouse scroll via Framer Motion's `useScroll` and `useMotionValueEvent`. 
   - Dynamically scrubs through a 26-frame high-resolution pre-rendered image sequence smoothly without jittering.
   - Features dynamic viewport scaling logic via `object-cover` calculations embedded inside the JavaScript coordinate mapper to guarantee a perfect edge-to-edge ratio exactly identical to background-size specifications.

2. **Clean Modular Components**
   - **`About.tsx`**: Dynamic split-layout containing biography tracking Core Java and Spring Boot expertise alongside a fully gradient-blended profile photo block.
   - **`Skills.tsx`**: A structured grid map sorting the exact tech stack into segmented data pillars (Languages, Backend, Frontend, Tools) highlighted with glowing `bg-zinc-800` chips.
   - **`Projects.tsx`**: Dual card presentation mapping AI capabilities (YOLO Lane Detection and SMS Spam ML Architecture) complete with blurred radial glows (`blur-3xl`) and top-border colored neon accents.
   - **`Dock.tsx`**: Floating bottom navigation bar styled utilizing macOS-tier frosted glass (`backdrop-blur-xl bg-[#111113]/80`) bridging quick page anchors to distinct layout ids.

3. **Smooth Scroll Routing**
   - Native integration of smooth scrolling enabled via CSS globals `html { scroll-behavior: smooth; }` perfectly syncing with the Dock component.

4. **Deep Dark Theme Customization**
   - Styled against a rich custom `bg-[#0a0a0c]` void. Borders and glass overlays simulate a modern "Dark Web App" interface leveraging varying opacities of `white/5` and `white/10`. 

## ⚙️ Running Locally

1. Add your pre-rendered hero frames sequence directly into the `/public/sequence/` directory as `ezgif-frame-001.png` out to `ezgif-frame-026.png`. 
2. Add your local portrait image mapped tracking out of `public/profile.jpeg`. 

Install all module dependencies:
```bash
npm install
```

Start the primary developer server on Port 3000:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in the browser to test the full portfolio sequence.

## 📦 Deployment Protocol
The project utilizes the standard Next.js compilation phase, verified completely decoupled of memory or routing errors:
```bash
npm run build 
```

**Designed and coded with modern design principles for maximum performance.**
