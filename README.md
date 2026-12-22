<div align="center">

# 🌌 Cosmic Odyssey

### An Interactive 3D Universe, Space Exploration & Astronomy Learning Platform

**Explore the Solar System. Travel through the Milky Way. Discover black holes. Track the International Space Station. Learn space science through interactive experiences.**

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_Cosmic_Odyssey-06b6d4?style=for-the-badge)](https://ariba0904.github.io/Cosmic-Odyssey/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/ariba0904/Cosmic-Odyssey)

![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/3D_Engine-Three.js-black?style=flat)
![Vite](https://img.shields.io/badge/Build_Tool-Vite_6-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Deployment](https://img.shields.io/badge/Deployment-GitHub_Pages-222222?style=flat&logo=githubpages&logoColor=white)

**[Visit the Live Experience](https://ariba0904.github.io/Cosmic-Odyssey/) · [Explore the Source Code](https://github.com/ariba0904/Cosmic-Odyssey)**

</div>

---

## ✨ About the Project

**Cosmic Odyssey** is an interactive space exploration web application designed to make astronomy and space science more engaging, visual, and accessible. It combines real-time 3D rendering, interactive astronomical information, mission-style simulations, spaceflight resources, and educational activities in one browser-based experience.

Rather than presenting the universe through static pages alone, Cosmic Odyssey lets visitors navigate a 3D Solar System, explore the Milky Way, inspect celestial objects, experiment with a conceptual black hole encounter, follow the International Space Station's location, discover human spaceflight missions, and test their knowledge through a space quiz.

The project brings together **3D visualization, scientific storytelling, interactive controls, live external data, and self-guided learning** in a single space-themed interface.

> 🚀 **Start exploring:** [https://ariba0904.github.io/Cosmic-Odyssey/](https://ariba0904.github.io/Cosmic-Odyssey/)

## 🧭 Explore Cosmic Odyssey

| Experience | What it offers |
|---|---|
| ☀️ **3D Solar System** | Explore the Sun and all eight planets through an animated 3D environment. |
| 🌌 **Milky Way Galaxy** | Switch to a galaxy-scale view and explore our home galaxy. |
| 🪐 **Planet & Moon Explorer** | Search for celestial objects and open detailed scientific information panels. |
| 🛰️ **Mission Simulator** | Compare destination planets and trajectory models, inspect estimated mission metrics, and launch a 3D mission animation. |
| 🕳️ **Black Hole Explorer** | Explore an animated black hole scene and visualize illustrative encounters with different objects. |
| 🌍 **ISS Live Tracker** | View the International Space Station's reported position on a world map with location and orbital metrics. |
| 👩‍🚀 **ISS Crew** | Read a curated crew roster and information about life and research aboard the station. |
| 🕰️ **ISS History** | Browse selected expeditions and milestones from the station's history. |
| 📚 **Learning Hub** | Explore short, structured astronomy and Earth-science learning topics. |
| 🧠 **Space Quiz** | Test your knowledge with multiple-choice rounds, instant feedback, and score tracking. |
| 🔴 **Mars Rover Explorer** | Discover NASA's Perseverance rover, its mission, landing site, instruments, and sample-caching objectives. |
| 🚀 **Mission Spacecraft** | Learn about selected spacecraft and conceptual propulsion or orbital-transfer models. |

---

## 🚀 Features in Detail

### 1. ☀️ Interactive 3D Solar System

Explore the Sun and the eight major planets in an animated 3D solar system.

- Navigate between Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.
- Focus the camera on a selected celestial object.
- Search for supported planets and moons by name.
- Rotate and zoom through the 3D scene using interactive camera controls.
- Adjust simulation speed from **Pause to 6×**.
- Toggle orbital paths and object labels.
- Enable or disable ambient space audio.
- Reset the camera to return to the default view.

### 2. 🪐 Planet & Moon Information Explorer

Select a celestial body to open a dedicated scientific information panel. Depending on the selected object, the panel presents details such as:

- Scientific description and key facts
- Mass and mean diameter
- Average surface temperature and surface gravity
- Mean distance from the Sun and orbital speed
- Orbital period, rotation period, and axial tilt
- Atmospheric composition
- Moons and natural satellites

The information panel also includes **voice narration** for supported content, allowing visitors to listen while exploring.

### 3. 🌌 Milky Way Galaxy View

Move beyond the planetary system and switch to an interactive visualization of the Milky Way. The galaxy view provides a different spatial perspective while retaining the project's 3D exploration experience.

### 4. 🛰️ NASA Satellite Mission Simulator

Explore the fundamentals of interplanetary travel through an interactive mission calculator and 3D flight animation.

**Choose a destination planet** and compare the available spacecraft or trajectory models:

- Hohmann Transfer Model
- New Horizons high-speed trajectory model
- Voyager 1 deep-space trajectory model
- Ion Propulsion Probe concept

The simulator displays estimated mission information, including:

- Average distance to the destination
- Estimated travel duration
- Cruise velocity
- Closest-approach distance
- Mission progress and launch status

Visitors can start a **3D mission flight** and follow the animated journey from Earth toward the selected destination.

> **Note:** The mission simulator is an educational model. Its estimates and trajectory options simplify real mission design and should not be used for navigation, launch planning, or operational decisions.

### 5. 🕳️ Black Hole Explorer — *Into the Gravity Well*

Discover the science of black holes through a dedicated 3D visualization and interactive learning panel.

- Explore an animated black hole and its surrounding accretion-disk visual.
- Learn about the event horizon, gravitational lensing, orbital motion, and tidal disruption.
- Select an object to view an illustrative encounter:
  - Satellite
  - Aircraft *(fictional thought experiment)*
  - Star
  - Planet
- Run, inspect, and reset the visual simulation.
- Listen to the black hole science briefing through voice narration.
- Resize the information panel on wider screens.

> **Scientific accuracy:** This is a qualitative educational visualization. The animation does not numerically solve general-relativistic equations or predict a real object's trajectory. The aircraft option is explicitly fictional and is included only as a visual thought experiment.

### 6. 🌍 International Space Station — ISS Live Tracker

Follow the reported location of the International Space Station through a world-map interface.

- See the ISS marker plotted on a world map.
- View latitude and longitude.
- View reported altitude, velocity, and visibility information when available.
- Check the latest update time and tracker connection status.
- Refresh the position automatically at regular intervals.
- Use a fallback position source if the primary tracker endpoint is unavailable.

**Data services used by the tracker:**

- Primary: [WhereTheISS.at API](https://wheretheiss.at/)
- Fallback: [Open Notify ISS API](http://api.open-notify.org/iss-now.json)

The tracker attempts to refresh the ISS position every **8 seconds**. Live updates depend on the availability of the external services and the visitor's internet connection.

### 7. 👩‍🚀 Current ISS Crew

Explore a dedicated crew information view featuring astronaut names, roles, space agencies, and contextual information about work aboard the International Space Station.

The section also introduces the station's scientific research, maintenance activities, microgravity experiments, and contribution to future human space exploration.

**Please read the data-freshness note below:** the crew roster is currently embedded in the project source code as a curated snapshot. It is not fetched from a continuously updating crew API.

### 8. 🕰️ ISS History & Expeditions

Discover selected milestones from the history of the International Space Station through curated expedition cards and crew information.

The historical collection includes examples such as:

- Expedition 1 — the beginning of continuous human presence aboard the ISS
- Expedition 42
- The One-Year Mission (Expeditions 43–46)
- Commercial Crew Demo-2
- Expedition 70
- Expedition 75

The section links to NASA mission resources for further reading.

### 9. 📚 Learning Hub

The Learning Hub turns common space-science questions into short, approachable learning modules.

Available topics include:

| Topic | What you can learn |
|---|---|
| 🌤️ Atmosphere & Light | Why the daytime sky looks blue and why sunsets appear red or orange. |
| 🌌 Aurora & Space Weather | How charged particles from the Sun create auroras. |
| ☄️ Asteroids | Where asteroids are found and how small Solar System bodies differ. |
| 🌍 Earth | Continents, oceans, and the way Earth's surface is organized. |
| ☀️ Seasons | How Earth's axial tilt and orbit create seasonal changes. |
| 🌙 Moon Phases | Why the Moon appears to change shape during its orbit. |

Supported learning content includes voice narration, making the topics easier to follow while browsing.

### 10. 🧠 Interactive Space Quiz

Test what you have learned with a multiple-choice quiz built into the Learning Hub.

- A curated bank of **24 space and astronomy questions**
- **5 questions per round**
- Randomized question order
- Multiple-choice answers
- Instant correct/incorrect feedback with explanations
- Round-based score tracking
- No repeated questions within a session until the question bank has been used
- Automatic results and performance messages at the end of each round

### 11. 🔴 Mars Rover Explorer — Perseverance

Explore NASA's **Perseverance rover**, part of the Mars 2020 mission.

The dedicated rover information view covers:

- Landing on Mars on 18 February 2021
- Jezero Crater as the rover's landing and exploration site
- The search for signs of ancient microbial life
- Rock and regolith sample collection and caching
- Mission instruments, including Mastcam-Z, SuperCam, SHERLOC, PIXL, MEDA, RIMFAX, and MOXIE
- The Ingenuity helicopter technology demonstration
- Links to official NASA mission resources

The page also includes mission imagery and explanatory content to help visitors understand the goals and engineering behind robotic Mars exploration.

### 12. 🚀 Mission Spacecraft Collection

The Object Explorer includes selected spacecraft and conceptual models with mission facts and background information, including:

- **New Horizons** — NASA's Pluto and Kuiper Belt exploration mission
- **Voyager 1** — the deep-space spacecraft that entered interstellar space
- **Hohmann Transfer Model** — an educational model of an idealized two-impulse orbital transfer
- **Ion Propulsion Probe** — a conceptual example of electric propulsion

The collection distinguishes real spacecraft missions from idealized or conceptual models.

### 13. 🔊 Voice Narration & Audio Controls

Cosmic Odyssey uses the browser's **Web Speech API** for supported text-to-speech features.

- Listen to planet and celestial-object information.
- Listen to selected Explorer and Learning Hub content.
- Use available pause, resume, and stop controls.
- Enable or disable ambient audio from the main Solar System interface.

Voice availability and the voice used depend on the visitor's browser, operating system, and installed speech voices.

### 14. 📱 Responsive, Space-Themed Interface

The interface is designed around a dark space-inspired visual system, with glassmorphism panels, glowing accents, and clear navigation.

- Responsive layouts for desktop, tablet, and mobile screens
- Collapsible Explorer navigation
- Interactive information panels
- Context-aware navigation between exploration sections
- Touch-friendly controls and scrollable content areas

---

## 🛠️ Technology Stack

| Technology | Role in the Project |
|---|---|
| **HTML5** | Application structure and content layout |
| **CSS3** | Custom interface styling, responsive layouts, animations, and glassmorphism effects |
| **JavaScript (Vanilla)** | Application logic, data handling, UI interactions, simulation controls, and dynamic content |
| **Three.js (r128)** | WebGL-powered 3D scenes and celestial visualizations |
| **Three.js OrbitControls** | Interactive camera rotation, zoom, and scene navigation |
| **Tween.js (18.6.4)** | Smooth camera and scene transitions |
| **Tailwind CSS (CDN)** | Utility-first styling and responsive layout helpers |
| **Font Awesome 6.4** | Interface icons |
| **Google Fonts** | Inter and Orbitron typography |
| **Web Speech API** | Browser-based text-to-speech narration |
| **Vite 6** | Local development server and production build tooling |
| **GitHub Pages** | Static site hosting and deployment |

### Application Architecture

Cosmic Odyssey is a **client-side web application**. Its main interface is built with HTML, CSS, and JavaScript, while Three.js handles the 3D rendering. The ISS tracker communicates directly with external position services from the browser.

```mermaid
flowchart TD
    A[Visitor] --> B[Cosmic Odyssey Web Interface]
    B --> C[HTML / CSS / JavaScript]
    C --> D[Three.js 3D Scenes]
    C --> E[Interactive Explorer & Learning Modules]
    C --> F[Browser Web Speech API]
    C --> G[ISS Position Tracker]
    G --> H[WhereTheISS.at API]
    G -. fallback .-> I[Open Notify API]
```

**No application server or database is required** for the current version. The live ISS tracker requires an internet connection and access to its external data providers. Several libraries and visual assets are also loaded from CDNs.

---

## 📂 Project Structure

```text
Cosmic-Odyssey/
│
├── index.html              # Main application entry point and interface markup
│
├── src/
│   ├── main.js             # 3D scenes, application logic, data, and interactions
│   └── style.css           # Custom styling and responsive layout rules
│
├── public/                 # Public/static assets
│
├── package.json            # Project metadata and npm scripts
├── package-lock.json       # Locked npm dependency versions
├── vite.config.js          # Vite configuration, including GitHub Pages base path
├── .gitignore              # Ignored files and generated folders
└── README.md               # Project documentation
```

---

## 💻 Getting Started

Run Cosmic Odyssey locally to explore the project or work on its source code.

### Prerequisites

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/) — Node.js 18 or newer recommended
- npm — included with Node.js
- A modern browser with WebGL support

### 1. Clone the Repository

```bash
git clone https://github.com/ariba0904/Cosmic-Odyssey.git
```

### 2. Open the Project Folder

```bash
cd Cosmic-Odyssey
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL printed in your terminal (Vite commonly uses `http://localhost:5173`).

### 5. Create a Production Build

```bash
npm run build
```

Vite generates the production-ready files in the `dist/` directory.

### 6. Preview the Production Build

```bash
npm run preview
```

---

## 🌐 Deployment

The project is deployed with **GitHub Pages**:

**Live URL:** [https://ariba0904.github.io/Cosmic-Odyssey/](https://ariba0904.github.io/Cosmic-Odyssey/)

The Vite configuration sets the base path to `/Cosmic-Odyssey/` for GitHub Pages and uses `/` when running on supported root-domain deployment environments such as Vercel or Netlify.

For a new deployment, create a production build with `npm run build` and publish the generated `dist/` output using the hosting provider's static-site deployment workflow.

---

## 🔭 Data Sources & Scientific Accuracy

Cosmic Odyssey combines embedded educational content with selected external resources and live data services.

| Area | Data / Reference Approach |
|---|---|
| ISS location | Live position requested from WhereTheISS.at, with Open Notify as a fallback source |
| ISS crew | Curated roster embedded in the application source |
| ISS history | Selected expedition summaries with links to NASA mission pages |
| Perseverance Rover | Mission information and official NASA reference links |
| Black hole learning | Educational explanations with a NASA Science reference link |
| Mission calculator | Simplified estimates using NASA Horizons ephemeris and JPL orbital-parameter references, as identified in the interface |
| Planet information | Curated astronomical data embedded in the application |

### Important Data-Freshness Notes

- **ISS location is the live-data feature.** Its values are refreshed from external APIs; temporary outages or rate limits may prevent updates.
- **The ISS crew roster is not live.** The current source labels the roster as a November 2026 snapshot. It should be reviewed and updated against official NASA, Roscosmos, and partner-agency sources before being described as the latest crew list.
- **ISS history, planet facts, and rover information are curated content.** They are not continuously synchronized with NASA databases.
- **Mission calculations are educational estimates.** Real spacecraft trajectories involve many additional constraints and are not reproduced by this simplified simulator.
- **The black hole scene is illustrative.** It is intended to explain concepts visually, not to provide a physics-grade simulation.

For authoritative and up-to-date information, consult the official resources linked from the application and the agencies below.

### Helpful Space Science Resources

- [NASA](https://www.nasa.gov/)
- [NASA Solar System Exploration](https://science.nasa.gov/solar-system/)
- [NASA Missions](https://science.nasa.gov/mission/)
- [NASA Eyes](https://eyes.nasa.gov/)
- [NASA Image and Video Library](https://images.nasa.gov/)
- [NASA Jet Propulsion Laboratory](https://www.jpl.nasa.gov/)
- [NASA International Space Station Expeditions](https://www.nasa.gov/mission_pages/station/expeditions/index.html)
- [NASA Mars 2020 — Perseverance](https://science.nasa.gov/mission/mars-2020-perseverance/)
- [WhereTheISS.at](https://wheretheiss.at/)

---

## 🧩 Browser & Runtime Notes

- Use a modern browser with **WebGL** enabled for the 3D Solar System, galaxy, and black hole scenes.
- An active internet connection is recommended because the application loads libraries, fonts, images, audio, and ISS position data from external services.
- Voice narration requires browser support for the Web Speech API.
- If the ISS tracker cannot reach its data providers, its live position may be unavailable until connectivity is restored.

---

## 👩‍💻 Developer

**Jannatul Maowa Ariba**  
Computer Science & Engineering Student · Space Science & Astronomy Enthusiast

- **GitHub:** [@ariba0904](https://github.com/ariba0904)
- **Portfolio:** [j-m-ariba.vercel.app](https://j-m-ariba.vercel.app/)
- **Project Repository:** [Cosmic-Odyssey](https://github.com/ariba0904/Cosmic-Odyssey)

---

## 📄 License

No `LICENSE` file is currently included in the repository. Until a license is added, the project remains subject to the default copyright rules. Please contact the author before redistributing or reusing the source code beyond applicable legal exceptions.

---

<div align="center">

### 🌠 Explore Beyond Boundaries

**One universe. Countless discoveries. Your journey starts here.**

[🚀 Launch Cosmic Odyssey](https://ariba0904.github.io/Cosmic-Odyssey/)

Made with curiosity, code, and a love for the cosmos. 💙

</div>
