# 🚀 3D Interactive Portfolio

![3D Portfolio Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Threejs](https://img.shields.io/badge/threejs-black?style=for-the-badge&logo=three.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

Welcome to my 3D Interactive Portfolio! This project re-imagines the traditional resume as an immersive space flight experience. Built using **React**, **Three.js** (via React Three Fiber), and **Tailwind CSS**, you can pilot a fully procedural Space Shuttle to explore different "Data Nodes" representing my skills, experience, and projects.

🔗 **[Live Demo](https://kadamprashant1.github.io/portfolio/)**

---

## ✨ Features

- **🚀 3D Flight Simulator:** Take control of a highly detailed, procedurally generated Space Shuttle.
- **🪐 Procedural Planets:** Each resume section (Bio, Experience, Projects, etc.) is represented by a unique, coded 3D planet with rings, wireframes, and orbits.
- **📱 Full Mobile Support:** Responsive on-screen thumb controls (D-Pad, Thrust, Boost) designed for a smooth mobile flight experience.
- **⌨️ Keyboard Controls:** Fly using standard `WASD` or Arrow keys, `Space` for Thrust, and `Shift` for Boost.
- **📄 2D Fallback Mode:** Not a fan of flying? Instantly toggle to a clean, traditional 2D document view.
- **📡 Dynamic HUD:** Real-time telemetry overlay showing position, velocity, node proximity alerts, and system status.

---

## 🎮 How to Play / Navigate

| Action | Desktop (Keyboard) | Mobile (Touch) |
| :--- | :--- | :--- |
| **Pitch & Yaw** | `W` `A` `S` `D` / Arrows | Left D-Pad |
| **Thrust** | `Space` (Hold) | Right 🚀 Button (Hold) |
| **Boost** | `Shift` (Hold with Thrust) | Hold 🚀 for 0.5s to auto-upgrade to ⚡ Boost |
| **Dock / Access Node** | `E` (When near a planet) | `DOCK` Button (Center of D-Pad) |
| **Reset Position** | `R` | Reload Page |

Fly near a data node (planet). When the proximity alert flashes, press **Dock** to open the terminal and read about that specific section of my portfolio!

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **3D Engine:** [Three.js](https://threejs.org/)
- **React 3D Integration:** [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction) & [@react-three/drei](https://github.com/pmndrs/drei)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Deployment:** [gh-pages](https://www.npmjs.com/package/gh-pages) (GitHub Pages)

---

## 🚀 Running Locally

Want to run the simulation on your own machine? 

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kadamprashant1/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:** Navigate to `http://localhost:5173/portfolio/`

---

## 📦 Deployment

This project is configured to deploy automatically to GitHub Pages using the `gh-pages` package. 

To deploy manually:
```bash
npm run deploy
```

---

## 👨‍💻 About the Author

**Prashant Kadam**  
*Cisco Trainee & Software Developer*  

Check out my profiles:
- [GitHub](https://github.com/kadamprashant1)
- [LeetCode](https://leetcode.com/u/Oxima_e/)
- [Codeforces](https://codeforces.com/profile/kadamprashantnotofficial)

---
*If you find this project interesting, feel free to give it a ⭐️!*
