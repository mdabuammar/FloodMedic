'use strict';

const MAP_CENTER = [23.8103, 90.4125];
const MAP_ZOOM = 12;

let citizenMap, reportMap, dashboardMap;
let reportMarker;
let hospitalsData = [];
let floodReportsData = [];
let sampleRoutesData = [];

// ── Shared Data Loaders ──────────────────────────────────
async function loadHospitals() {
  try {
    const res = await fetch('/static/../data/hospitals.json');
    hospitalsData = await res.json();
  } catch (err) { console.error("Error loading hospitals", err); }
}

async function loadFloodReports() {
  try {
    const res = await fetch('http://127.0.0.1:5001/api/reports');
    if (!res.ok) throw new Error("Backend offline");
    floodReportsData = await res.json();
    return true; // Success
  } catch (err) {
    console.warn("Backend offline, loading fallback flood reports");
    try {
      const fb = await fetch('/static/../data/flood_reports.json');
      floodReportsData = await fb.json();
    } catch (e) { console.error("Fallback failed", e); }
    return false; // Fallback used
  }
}

async function loadSampleRoutes() {
  try {
    const res = await fetch('/static/../data/sample_routes.json');
    sampleRoutesData = await res.json();
  } catch (err) { console.error("Error loading routes", err); }
}

// ── Shared Map Helpers ────────────────────────────────────
function getBaseTileLayer() {
  return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  });
}

function getMarkerColor(status, water) {
  const s = (status || '').toLowerCase();
  const w = (water || '').toLowerCase();
  if (s === 'blocked' || w === 'high') return 'red';
  if (s === 'risky' || w === 'medium') return 'orange';
  return 'green';
}

function createCircleIcon(color) {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color:${color}; width:16px; height:16px; border-radius:50%; border:2px solid white; box-shadow:0 0 4px rgba(0,0,0,0.5);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
}

function addHospitalMarkers(mapInstance) {
  hospitalsData.forEach(h => {
    if (!h.lat || !h.lng) return;
    const m = L.marker([h.lat, h.lng], { icon: createCircleIcon('#0284c7') }).addTo(mapInstance);
    m.bindPopup(`
      <div class="font-sans text-sm">
        <strong class="text-gray-900">${h.name}</strong><br/>
        <span class="text-xs text-gray-500">${h.type}</span><br/>
        <span class="text-xs font-bold text-green-600">${h.status}</span><br/>
        <button class="mt-2 text-xs bg-cyan-600 text-white px-2 py-1 rounded hover:bg-cyan-700" data-i18n="report.form.submit">Select as destination</button>
      </div>
    `);
  });
}

function addFloodReportMarkers(mapInstance) {
  floodReportsData.forEach(r => {
    if (!r.latitude || !r.longitude) return;
    const color = getMarkerColor(r.road_status, r.water_level);
    const m = L.marker([r.latitude, r.longitude], { icon: createCircleIcon(color) }).addTo(mapInstance);
    m.bindPopup(`
      <div class="font-sans text-sm">
        <strong class="text-gray-900">${r.road_area_name || 'Unknown Location'}</strong><br/>
        <span class="text-xs text-gray-700">Water: ${r.water_level || 'N/A'}</span><br/>
        <span class="text-xs text-gray-700">Status: ${r.road_status || 'N/A'}</span><br/>
        <span class="text-xs font-bold" style="color:${color}">${r.priority || 'N/A'} Priority</span>
      </div>
    `);
  });
}

// ── Routing logic moved to route.js ────────────────────────

// ── Init Maps ─────────────────────────────────────────────

async function initDashboardMap() {
  const el = document.getElementById('dashboardMap');
  if (!el) return;
  dashboardMap = L.map('dashboardMap').setView(MAP_CENTER, MAP_ZOOM);
  getBaseTileLayer().addTo(dashboardMap);

  await Promise.all([loadHospitals(), loadSampleRoutes()]);
  const backendOnline = await loadFloodReports();

  if (!backendOnline) {
    const badge = document.getElementById('systemStatusBadge');
    if (badge) {
      badge.innerHTML = '<i class="fa-solid fa-wifi" style="text-decoration:line-through"></i> <span data-i18n="dash.offline">Backend offline. Showing demo map data.</span>';
      badge.className = 'flex items-center gap-2 text-xs px-4 py-2 rounded-full border text-amber-500 border-amber-500 bg-transparent';
    }
  }

  addHospitalMarkers(dashboardMap);
  addFloodReportMarkers(dashboardMap);
  
  // Update dashboard route intelligence
  if (typeof updateDashboardRouteIntelligence === 'function') {
    updateDashboardRouteIntelligence(sampleRoutesData);
  }
  
  // Add sample routes as polylines
  sampleRoutesData.forEach(r => {
    if (r.coordinates && r.coordinates.length > 0) {
      const color = r.blocked_segments > 0 ? '#ef4444' : '#8b5cf6';
      L.polyline(r.coordinates, { color: color, weight: 4, opacity: 0.7, dashArray: r.blocked_segments > 0 ? '5, 10' : '' }).addTo(dashboardMap);
    }
  });

  document.getElementById('refreshMapBtn')?.addEventListener('click', async () => {
    // Basic refresh simulation
    dashboardMap.eachLayer(layer => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        dashboardMap.removeLayer(layer);
      }
    });
    await loadFloodReports();
    addHospitalMarkers(dashboardMap);
    addFloodReportMarkers(dashboardMap);
    sampleRoutesData.forEach(r => {
      if (r.coordinates) L.polyline(r.coordinates, { color: '#8b5cf6', weight: 4 }).addTo(dashboardMap);
    });
    // Trigger dashboard stats refresh
    if(typeof initDashboard === 'function') initDashboard();
  });
}

async function initReportMap() {
  const el = document.getElementById('reportMap');
  if (!el) return;
  reportMap = L.map('reportMap').setView(MAP_CENTER, MAP_ZOOM);
  getBaseTileLayer().addTo(reportMap);

  const latField = document.getElementById('latField');
  const lngField = document.getElementById('lngField');

  reportMap.on('click', function(e) {
    if (reportMarker) reportMap.removeLayer(reportMarker);
    reportMarker = L.marker(e.latlng).addTo(reportMap);
    latField.value = e.latlng.lat.toFixed(6);
    lngField.value = e.latlng.lng.toFixed(6);
  });

  const locBtn = document.getElementById('locBtn');
  if(locBtn) {
    const oldClick = locBtn.onclick; // We hooked it in main.js, let's just listen
    locBtn.addEventListener('click', () => {
      setTimeout(() => {
        if(latField.value && lngField.value) {
          const latlng = [parseFloat(latField.value), parseFloat(lngField.value)];
          if (reportMarker) reportMap.removeLayer(reportMarker);
          reportMarker = L.marker(latlng).addTo(reportMap);
          reportMap.setView(latlng, 15);
        }
      }, 2000); // Wait for GPS
    });
  }
}

let citizenRouteLayer = null;

async function initCitizenMap() {
  const el = document.getElementById('citizenMap');
  if (!el) return;
  citizenMap = L.map('citizenMap').setView(MAP_CENTER, MAP_ZOOM);
  getBaseTileLayer().addTo(citizenMap);

  await Promise.all([loadHospitals(), loadSampleRoutes()]);
  await loadFloodReports();

  addHospitalMarkers(citizenMap);
  addFloodReportMarkers(citizenMap);

  // Hook into form submission for triage routing
  const form = document.getElementById('routeForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      setTimeout(() => {
        const hp = document.getElementById('healthProblem').value;
        const pt = document.getElementById('patientType').value;
        const startLoc = document.getElementById('locationInput').value || document.getElementById('locationText')?.value || '';

        const ranked = typeof selectBestRoute === 'function' ? selectBestRoute(sampleRoutesData, startLoc, hp, pt) : [];
        const best = ranked.length > 0 ? ranked[0] : null;

        if (citizenRouteLayer) citizenMap.removeLayer(citizenRouteLayer);

        if (best && best.coordinates && best.coordinates.length > 0) {
          citizenRouteLayer = L.polyline(best.coordinates, { color: '#0ea5e9', weight: 6, opacity: 0.9 }).addTo(citizenMap);
          citizenMap.fitBounds(citizenRouteLayer.getBounds(), { padding: [30, 30] });

          // Show floating note on map
          const mapPanel = document.querySelector('.fm-map-float');
          if (mapPanel) {
            mapPanel.innerHTML = `
              <div class="text-xs font-semibold" style="color:var(--text-2)" data-i18n="route.recommended">${t('route.recommended')}</div>
              <div class="text-sm font-bold text-sky-600 mt-0.5">${best.name}</div>
              <div class="text-xs mt-1 text-gray-500"><span data-i18n="route.time">Time</span>: ${best.estimated_time_min}m | Risk: ${best.flood_risk}</div>
              <div class="text-[0.65rem] text-sky-800 mt-2 p-1.5 bg-sky-50 rounded" data-i18n="route.explanation">${t('route.explanation')}</div>
            `;
            applyTranslations(); // apply late if t() didn't fire natively
          }
        }
        
        // Render comparison table
        if (typeof renderRouteComparison === 'function' && ranked.length > 0) {
          renderRouteComparison(ranked);
        }
      }, 500);
    });
  }
}

// Bootstrap
document.addEventListener('DOMContentLoaded', () => {
  initDashboardMap();
  initReportMap();
  initCitizenMap();
});
