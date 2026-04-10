# OTAKU-DEX // ANIME_TRACKER_v1.0

### [ SYSTEM_STATUS: OPERATIONAL ] 
**Project Objective:** A high-performance web interface for the fetching, filtering, and cataloging of terminal-grade anime data via the Jikan API. Built as a demonstration of mastery of JavaScript HOFs, API integration, and tactical UI.

**Description:** For people who can't decide what to watch. This app fetches top-trending anime and lets users filter by genre or "Top Rated."

---

### TECHNICAL_SPECIFICATIONS
* **CORE_ENGINE:** Vanilla JavaScript
* **INTERFACE:** Skeuomorphic Mecha-Industrial CSS
* **DATA_SOURCE:** Jikan API
* **HOF_PROTOCOLS:** `.filter()`, `.sort()`, `.map()`, `.reduce()`
* **DEPLOYMENT:** Netlify

---

### DATA_HARVESTING_STRATEGY
The system pulls telemetry directly from the **Jikan API**.
* **Top Feed:** Fetches trending titles via `https://api.jikan.moe/v4/top/anime`.
* **Search Protocol:** Queries specific titles through the `/anime?q=` endpoint.
* **Detail Extraction:** Pulls full narrative logs (synopsis), studio data, and score metrics for the Deep Dive view.

---

### SYSTEM_FEATURES
* **GRID_VAULT (Milestone 2):** Real-time data injection into tactical anime cards.
* **QUERY_ID (Milestone 3):** Keyword-based search filtering using `.filter()`.
* **SORT_BY (Milestone 3):** Score-based ranking (Ascending/Descending) using `.sort()`.
* **COLLECTION_SYNC:** Utilize Local Storage to save "Favorites" collection to the vault.
* **LUMINANCE_TOGGLE:** Enable switching between Dark and Light mode using the Technical Manual interface.
* **DIAGNOSTICS_PANEL:** Track live counter of total items stored in the current view.

---

### DIRECTORY_STRUCTURE
```text
ROOT/
├── index.html                  // Main Terminal Interface
├── style.css                   // Industrial Skeuomorphic Styles
├── app.js                      // Core Logic & API Protocols
└── assets/                     // UI Icons & Static Media
```

---

### INITIALIZATION_GUIDE
To boot the system locally:
1. Clone the repository: `git clone [[YOUR_REPO_URL]](https://github.com/SharanyoBanerjee/AnimeNextWatchGenerator)`
2. Navigate to the root directory.
3. Open `index.html` in a modern browser.
4. Ensure an active uplink (Internet) for Jikan API synchronization.

---

### PROJECT_TIMELINE
- [x] **Milestone 1:** Project Setup & README (21st March)
- [x] **Milestone 2:** API Integration & Grid Display (1st April)
- [x] **Milestone 3:** Core Features & HOF Logic (8th April)
- [x] **Milestone 4:** Final Submission (10th April)

---

**DEVELOPER_ID:** Sharanyo Banerjee
**SUBMISSION_TYPE:** Graded Individual Project (WAP)

***
