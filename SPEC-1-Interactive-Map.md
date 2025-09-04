# SPEC-1-Interactive Map with Pins

## Background

This project aims to create a lightweight web-based interactive mapping tool. 
The application will use **HTML5**, **Tailwind CSS**, and **JavaScript** along with **Leaflet.js** 
to render a full-browser map. Users will be able to click anywhere on the map to drop a pin, 
and when hovering over the pin, a popup will display the geographic coordinates (latitude 
and longitude) formatted to four decimal places. The popup will also feature a close button (x) 
for dismissal. The tool is meant to be simple, performant, and accessible as a standalone 
web page without requiring a backend service.

## Requirements

### Must Have
- Full-browser map rendered using **Leaflet.js**.  
- Ability for the user to **click on the map** to place a pin.  
- Pin hover action shows a **popup** with latitude/longitude formatted to **four decimal places**.  
- Popup contains a **close (x) button** to dismiss it.  
- Styling handled by **Tailwind CSS** for a clean and responsive look.  
- Pure **frontend implementation** with no backend dependencies.  

### Should Have
- Support for **multiple pins** without interfering with each other.  
- Smooth map interactions (zoom, pan, etc. as supported by Leaflet).  
- Lightweight performance footprint for fast load times.  

### Could Have
- Mobile-friendly adjustments for touch interactions.  
- Custom pin icons (instead of default Leaflet markers).  
- The ability to drag pins after placing them.  

### Won't Have (for MVP)
- No persistence of pins across sessions (no database).  
- No advanced GIS functionality like layers or geocoding.  
- No user authentication or personalization.  

## Method

### Architecture Overview
This is a **client-only web application**. No backend services are required.  
The stack:  
- **HTML5** for structure  
- **Tailwind CSS** for styling  
- **JavaScript** (vanilla) for interactivity  
- **Leaflet.js** for map rendering and pin management  

The app runs entirely in the browser, so it can be hosted on any static hosting service (e.g., GitHub Pages, Netlify, Vercel).

### Component Responsibilities
- **Map Container**: `<div id="map"></div>` spans the full viewport.  
- **Leaflet Initialization**: Creates the map instance and loads OpenStreetMap tiles.  
- **Event Listener**: On map click, creates a pin (Leaflet marker).  
- **Popup Renderer**: On pin hover, shows a popup with coordinates (lat, lng formatted to 4 decimals) + a small `x` close button.  
- **Styling**: Tailwind ensures responsive UI and neat popup styling.  

### Coordinate Formatting
```js
function formatCoord(coord) {
  return coord.toFixed(4);
}
```

### Database / Data Persistence
- **None** for MVP (pins are ephemeral, disappear on reload).  
- Future extension: LocalStorage or backend persistence if required.  

### Component Diagram (PlantUML)
```plantuml
@startuml
actor User
User --> BrowserUI : Click on Map
BrowserUI --> LeafletMap : Add Pin
LeafletMap --> Popup : Show Coordinates
Popup --> User : Coordinates + Close Button
@enduml
```

## Implementation

### Complete HTML File

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Interactive Map with Pins</title>
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Leaflet CSS -->
  <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />

  <style>
    #map { height: 100vh; width: 100vw; }
    .custom-popup {
      background: white;
      padding: 0.5rem;
      border-radius: 0.5rem;
      box-shadow: 0 2px 6px rgba(0,0,0,0.2);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .popup-close {
      cursor: pointer;
      font-weight: bold;
      color: #ef4444; /* Tailwind red-500 */
    }
  </style>
</head>
<body class="m-0 p-0">

  <div id="map"></div>

  <!-- Leaflet JS -->
  <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>

  <script>
    const map = L.map('map').setView([0, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    function formatCoord(coord) {
      return coord.toFixed(4);
    }

    map.on('click', function (e) {
      const { lat, lng } = e.latlng;
      const marker = L.marker([lat, lng]).addTo(map);

      const popupContent = document.createElement('div');
      popupContent.className = "custom-popup";

      const text = document.createElement('span');
      text.textContent = `${formatCoord(lat)}, ${formatCoord(lng)}`;

      const closeBtn = document.createElement('span');
      closeBtn.className = "popup-close";
      closeBtn.textContent = "×";

      closeBtn.addEventListener('click', () => {
        map.closePopup();
      });

      popupContent.appendChild(text);
      popupContent.appendChild(closeBtn);

      marker.bindPopup(popupContent);
    });
  </script>
</body>
</html>
```
