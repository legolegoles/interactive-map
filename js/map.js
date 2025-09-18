// Initialize the map centered at BGC, Taguig, Philippines coordinates with zoom level 15
const map = L.map('map').setView([14.5508, 121.0505], 15);

// Add the OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

// Handle map click events to add markers
map.on('click', function (e) {
    const { lat, lng } = e.latlng;
    
    // Create a marker at the clicked location
    const marker = L.marker([lat, lng], {
        draggable: true // Enable marker dragging (from "Could Have" requirements)
    }).addTo(map);

    // Create a circle around the marker with 250m radius
    const circle = L.circle([lat, lng], {
        radius: 250,  // radius in meters
        color: 'black',
        fill: false,
        weight: 1
    }).addTo(map);

    // Create popup content with formatted coordinates
    const popupContent = `
        <div class="text-center">
            <span class="font-semibold">${lat.toFixed(6)}, ${lng.toFixed(6)}</span>
        </div>
    `;

    // Bind popup to marker with custom options
    marker.bindPopup(popupContent, {
        closeButton: true,
        closeOnClick: false
    });

    // Show popup on hover
    marker.on('mouseover', function (e) {
        this.openPopup();
    });

    // Close popup when mouse leaves the marker or popup
    marker.on('mouseout', function (e) {
        // Add a small delay to allow moving the mouse to the popup
        setTimeout(() => {
            // Only close if the mouse isn't over the popup
            if (!document.querySelector('.leaflet-popup:hover')) {
                this.closePopup();
            }
        }, 100);
    });

    // Also close popup when mouse leaves the popup itself
    marker.on('popupopen', function (e) {
        const popup = e.popup;
        popup.getElement().addEventListener('mouseleave', () => {
            marker.closePopup();
        });
    });

    // Update coordinates and circle position while marker is being dragged
    marker.on('drag', function(e) {
        const newPos = e.target.getLatLng();
        const newContent = `
            <div class="text-center">
                <span class="font-semibold">${newPos.lat.toFixed(6)}, ${newPos.lng.toFixed(6)}</span>
            </div>
        `;
        e.target.setPopupContent(newContent);
        circle.setLatLng(newPos); // Update circle position to follow marker
    });

    // Show popup when dragging ends
    marker.on('dragend', function(e) {
        const finalPos = e.target.getLatLng();
        const finalContent = `
            <div class="text-center">
                <span class="font-semibold">${finalPos.lat.toFixed(6)}, ${finalPos.lng.toFixed(6)}</span>
            </div>
        `;
        e.target.setPopupContent(finalContent);
        e.target.openPopup();
    });
});
