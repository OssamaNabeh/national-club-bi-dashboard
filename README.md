# 🏆 National Club Analytics | Executive Sports BI Dashboard

An interactive, full-featured **Executive Sports & Financial Business Intelligence (BI) Dashboard** built with **AmCharts 5**, **Vanilla JavaScript (ES6+)**, and **Modern Responsive CSS3**.

It analyzes **6 years of multi-branch operational and financial performance (2020–2025)** across **6 sport disciplines** (*Football, Basketball, Swimming, Tennis, Padel, Gymnastics*) and **5 regional branches** (*Cairo, Alexandria, Giza, Mansoura, Assiut*).

---

## ✨ Key Features

- **6 Executive KPI Cards:**
  - **Total Annual Revenue:** Compact currency formatting (`EGP 569.64M`) with YoY growth tracking (`+49.0%`) and monthly revenue averages.
  - **Cumulative Athletes:** Active player roster count (`76,940`) and average revenue generated per athlete.
  - **Match Win Rate:** Aggregate win percentage (`76.8%`) with total Wins vs. Losses breakdown (`12,533W – 3,787L`).
  - **Best Ranked Discipline:** Automated detection of the top-performing sport in national league standings.
  - **Leading Club Branch:** Top revenue-generating branch with percentage share and athlete count.
  - **Highest Win-Rate Sport:** Peak competitive efficiency indicator across all disciplines.
- **6 Interactive AmCharts 5 Visualizations:**
  1. **Dual-Axis Financial & Roster Trajectory (2020–2025):** Smoothed area line tracking annual revenue alongside dashed athlete growth curve.
  2. **Players Enrolled by Sport Discipline:** Brand-colored column chart with click-to-filter interactivity.
  3. **Income Share by Sport Discipline:** Interactive Donut chart with dynamic center total revenue summary.
  4. **Competitive Efficiency (Wins vs. Losses & Win %):** Clustered column and line combo chart comparing victories, defeats, and win ratio.
  5. **Regional Footprint (Stacked Column Chart):** Athlete distribution across Cairo, Alexandria, Giza, Mansoura, and Assiut branches.
  6. **National League Ranking Benchmark:** Horizontal tier-coded bar chart comparing average, best, and worst rankings.
- **Granular Data Explorer Table:**
  - Instant real-time search by sport, branch, or year.
  - Multi-column sorting and pagination.
  - Visual win-rate progress bars and color-coded ranking badges.
- **Dark & Light Mode Theme Engine:**
  - Seamless one-click theme switching that dynamically updates both UI surfaces and AmCharts 5 canvas palettes.
- **Zero-Config & Server-Ready:**
  - Works out-of-the-box via direct `index.html` opening (embedded dataset fallback) or through the included `python server.py` local HTTP server.
  - One-click **Export Filtered CSV** and **Print Executive Report** support.

---

## 🚀 Quick Start

### Option 1: Direct Launch (No Server Required)
Simply open `index.html` in any modern web browser.

### Option 2: Local Python Web Server
```bash
python server.py
```
Then open `http://localhost:8000/index.html` in your browser.

---

## 🛠️ Tech Stack

- **Visualization Engine:** [AmCharts 5](https://www.amcharts.com/) (`XYChart`, `PieChart`, `SmoothedXLineSeries`, Animated Theme)
- **Frontend:** HTML5, CSS3 Custom Properties (Dark/Light Mode), Vanilla JavaScript (ES6+)
- **Typography & Icons:** Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`) & Font Awesome 6
