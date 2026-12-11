# Adrian College Campus Life Super App

A responsive multi-page web application designed to help Adrian College students navigate campus buildings, check live building hours and local weather, view campus dining schedules, and browse or save upcoming campus events.

## Live Demo
- **GitHub Pages:** `https://alinawilgus.github.io/campus-life-super-app/`

## Features
- **Interactive Campus Buildings Directory (`index.html`):** Searchable and filterable grid of 10 Adrian College buildings with real-time Open/Closed status badges, collapsible hours, exterior photos with descriptive `alt` text, and one-click Google Maps directions.
- **Live Campus Weather Integration (`script.js`):** Fetches real-time temperature and wind conditions for Adrian, Michigan via the Open-Meteo API with error handling.
- **Campus Dining Hub (`dining.html`):** Interactive switcher comparing hours and food stations for Ritchie Marketplace and Caine Student Center, plus direct Google Maps directions.
- **Campus Events Feed (`events.html`):** Filterable event listings by category with a **Save / ★ Saved** toggle so students can bookmark events they plan to attend.
- **Responsive & Accessible Design:** Built with Bootstrap 5 and custom CSS to adapt smoothly across desktop, tablet, and mobile viewports, using semantic HTML and descriptive image `alt` attributes.

## Technologies Used
- **HTML5** (semantic page structure across `index.html`, `dining.html`, and `events.html`)
- **CSS3 & Bootstrap 5.3** (responsive grid layout, cards, badges, and utility spacing)
- **JavaScript (ES6+)** (DOM filtering, dynamic time-based status badges, interactive toggles, and `fetch()` API integration)
- **Open-Meteo Weather API** (live weather data for Adrian, MI)
- **Git & GitHub Pages** (version control and static hosting)

## Project Structure
```text
campus-life-super-app/
├── index.html          # Campus weather, directions, and searchable building directory
├── dining.html         # Dining hall hours switcher, food stations, and map directions
├── events.html         # Filterable campus events and saved events tracker
├── css/
│   └── style.css       # Custom styling and card image rules
├── js/
│   └── script.js       # Search, filters, saved state, dining switcher, hours, and API fetch
├── images/             # Exterior photos for all 10 featured Adrian College buildings
└── README.md           # Project documentation

## Potential Future Improvements
- **Persistent Saved Events (`localStorage`):** Store bookmarked events in browser `localStorage` so a student's saved events stay saved even after refreshing or closing the tab.
- **Interactive Embedded Campus Map (Leaflet):** Integrate an interactive campus map with clickable pins for all 10 Adrian College buildings alongside the existing Google Maps directions links.
- **Live Campus Events Feed:** Connect `events.html` to a dynamic JSON file or campus calendar API so upcoming Bulldog athletics and student life events update automatically.
- **Daily Dining Menu & Holiday Hours:** Expand `dining.html` to display daily rotating menus and special academic-break hours for Ritchie Marketplace and Caine Student Center.