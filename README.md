# 🚀 Anti-Gravity Simulation & Control Dashboard

> An experimental physics simulation control panel built with **SAP Fiori 3** and **SAPUI5 MVC architecture** — designed to look and feel like a space research facility's real-time operations center.

---

## 📋 Concept

This application simulates an anti-gravity laboratory where scientists can adjust physical parameters (mass, gravity level, lift force, object type) and observe real-time physics behavior. The dashboard combines rigorous enterprise UI patterns from SAP Fiori with interactive physics simulation, animated visualization, and data analysis charts.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Control Panel** | Sliders + preset buttons for Mass, Gravity (−15→+15 m/s²), and Lift Force |
| **Gravity Presets** | One-click switch between Earth, Moon, Mars, Zero-G, and Inverted gravity |
| **Object Library** | 5 object types with unique mass/drag properties (Ball, Cube, Satellite, Astronaut, Moon Rock) |
| **Simulation Chamber** | CSS-animated canvas with floating/rising/falling objects, thrust particles, starfield, and height ruler |
| **Real-time Readout** | Live HUD showing Height, Net Force, Acceleration, and Elapsed Time |
| **Smart Insights Panel** | Computed physics cards (Net Force, Acceleration, Levitation Energy, Weight Force) with formula display |
| **Energy Micro-Chart** | BulletMicroChart comparing Lift Force vs Weight Force (energy budget) |
| **Height vs Time Chart** | VizFrame line chart plotting 10-second trajectory |
| **Force vs Acceleration Chart** | VizFrame bar chart across mass spectrum at current gravity |
| **Simulation History** | Persistent run log with search, filter, and CSV export |
| **Dark / Light Theme** | Toggle between `sap_fiori_3_dark` and `sap_fiori_3` with localStorage persistence |

---

## 🧮 Physics Formulas

```
Net Force (N)         = Lift Force − (Mass × Gravity)
Acceleration (m/s²)   = Net Force / Mass
Height at time t (m)  = 0.5 × Acceleration × t²
Levitation Energy (J) = Mass × |Gravity| × Height
Weight Force (N)      = Mass × Gravity
```

---

## 🗂️ Project Structure

```
sap_fiori/
├── index.html                  ← App entry point
├── manifest.json               ← App descriptor (routes, models)
├── Component.js                ← UIComponent root
├── init.js                     ← Bootstrap module
│
├── controller/
│   ├── App.controller.js       ← Shell controller
│   ├── Dashboard.controller.js ← Main simulation logic
│   └── History.controller.js   ← History table + CSV export
│
├── view/
│   ├── App.view.xml            ← Shell + NavContainer
│   ├── Dashboard.view.xml      ← Main panel (DynamicPage)
│   └── History.view.xml        ← Run log table
│
├── model/
│   └── PhysicsEngine.js        ← Reusable physics module
│
├── data/
│   └── objects.json            ← Object library metadata
│
├── css/
│   └── style.css               ← Custom space-panel styles + animations
│
└── i18n/
    └── i18n.properties         ← UI text strings
```

---

## 🛠️ Technologies Used

| Technology | Role |
|---|---|
| **SAPUI5 1.120** | Core UI framework (via OpenUI5 CDN) |
| **SAP Fiori 3 Dark Theme** | `sap_fiori_3_dark` / `sap_fiori_3` |
| **sap.f.DynamicPage** | Main page layout |
| **sap.f.Card** | All metric and control panels |
| **sap.viz.VizFrame** | Height-Time and Force-Acceleration charts |
| **sap.suite.ui.microchart** | Energy BulletMicroChart |
| **sap.ui.model.json.JSONModel** | In-memory state (sim, history) |
| **CSS Keyframe Animations** | Floating, rising, falling object motion |
| **Orbitron / Share Tech Mono** | HUD-style Google Fonts |
| **Custom PhysicsEngine.js** | Reusable physics formula module |

---

## 🚀 How to Run

### Prerequisites
- Node.js installed (for local HTTP server)

### Steps

```powershell
# 1. Navigate to project folder
cd C:\Users\KIIT0001\Downloads\sap_fiori

# 2. Start a local server (any of these work)
npx serve .
# OR
npx http-server . -p 8080
# OR use VS Code Live Server extension

# 3. Open in browser
# http://localhost:3000  (or whichever port is shown)
```

> ⚠️ **Must be served over HTTP** — SAPUI5 requires a web server (cannot open `index.html` directly as a `file://` URL due to CORS restrictions on module loading).

---

## 🎮 How to Use

1. **Select an Object** from the dropdown (Astronaut, Cube, Satellite, etc.)
2. **Adjust sliders** for Mass, Gravity, and Lift Force — the Smart Insights panel updates live
3. **Use Gravity Presets** to instantly switch to Moon/Mars/Zero-G/Inverted conditions
4. **Click "Launch Simulation"** — the object animates, height counter runs for 10 seconds
5. **View the Charts** below for trajectory and force spectrum analysis
6. **Navigate to "Run History"** to see all saved runs, search them, and export as CSV
7. **Toggle Dark/Light** theme using the button in the top-right

---

## 👨‍💻 Author

Built for SAP Fiori / SAPUI5 course project  
Demonstrates: MVC Architecture · Physics Simulation · Enterprise UI · Data Visualization
