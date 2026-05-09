'use strict';

// ── Routing Logic & Intelligence ──────────────────────────

function calculateRouteScore(route, isCritical, isHighRisk) {
  let score = route.distance_km; // Base is distance
  let floodPenalty = 0;
  
  const risk = (route.flood_risk || '').toLowerCase();
  if (risk === 'low') floodPenalty += 5;
  else if (risk === 'medium') floodPenalty += 25;
  else if (risk === 'high') floodPenalty += 60;
  
  if (isHighRisk && risk === 'high') {
    floodPenalty += 50; // Extra penalty for high risk patients
  }
  
  const timePenalty = (route.estimated_time_min || 0) * 0.2;
  const floodedSegsPenalty = (route.flooded_segments || 0) * 15;
  const blockedSegsPenalty = (route.blocked_segments || 0) * 100; // Heavily penalize blocked roads
  
  score += timePenalty + floodPenalty + floodedSegsPenalty + blockedSegsPenalty;
  
  if (isCritical) {
    score -= 10; // Bias towards faster routes slightly
  }
  return score;
}

function filterRoutesByStartArea(routes, startAreaText) {
  if (!startAreaText) return routes; // Return all if no start area provided
  const target = startAreaText.toLowerCase();
  return routes.filter(r => (r.start_area || '').toLowerCase().includes(target) || (r.name || '').toLowerCase().includes(target));
}

function rankRoutes(routes, isCritical, isHighRisk) {
  return routes.map(r => {
    return {
      ...r,
      safety_score: calculateRouteScore(r, isCritical, isHighRisk)
    };
  }).sort((a, b) => {
    // If critical, never choose blocked if safe exists
    if (isCritical) {
      if (a.blocked_segments === 0 && b.blocked_segments > 0) return -1;
      if (b.blocked_segments === 0 && a.blocked_segments > 0) return 1;
    }
    return a.safety_score - b.safety_score;
  });
}

function selectBestRoute(routes, startAreaText, hp, pt) {
  const isCritical = ['snakebite', 'pregnancy emergency', 'breathing problem', 'heavy bleeding'].includes((hp||'').toLowerCase());
  const isHighRisk = ['pregnant woman', 'elderly person'].includes((pt||'').toLowerCase());
  
  let candidates = filterRoutesByStartArea(routes, startAreaText);
  if (candidates.length === 0) candidates = routes; // fallback to all routes
  
  return rankRoutes(candidates, isCritical, isHighRisk);
}

// ── Dashboard Route Intelligence ──────────────────────────
function updateDashboardRouteIntelligence(routes) {
  const intelContainer = document.getElementById('dashRouteIntel');
  if (!intelContainer) return;
  
  let activeSafe = 0;
  let risky = 0;
  let blockedAvoided = 0;
  let highestRiskRoute = "None";
  let maxRiskScore = -1;
  
  routes.forEach(r => {
    const s = calculateRouteScore(r, false, false);
    if (r.blocked_segments > 0) blockedAvoided += r.blocked_segments;
    
    if (r.flood_risk === 'Low' && r.blocked_segments === 0) activeSafe++;
    else risky++;
    
    if (s > maxRiskScore) {
      maxRiskScore = s;
      highestRiskRoute = r.name;
    }
  });
  
  intelContainer.innerHTML = `
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
      <div class="p-3 bg-teal-50 border border-teal-200 rounded-xl text-center">
        <div class="text-2xl font-black text-teal-700">${activeSafe}</div>
        <div class="text-xs font-bold text-teal-800 uppercase tracking-wide">Active Safe Routes</div>
      </div>
      <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-center">
        <div class="text-2xl font-black text-amber-700">${risky}</div>
        <div class="text-xs font-bold text-amber-800 uppercase tracking-wide">Risky Routes</div>
      </div>
      <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-center">
        <div class="text-2xl font-black text-blue-700">${blockedAvoided}</div>
        <div class="text-xs font-bold text-blue-800 uppercase tracking-wide" data-i18n="route.blocked_avoided">${t('route.blocked_avoided')}</div>
      </div>
      <div class="p-3 bg-red-50 border border-red-200 rounded-xl text-center flex flex-col justify-center">
        <div class="text-sm font-bold text-red-700 leading-tight">${highestRiskRoute}</div>
        <div class="text-[0.65rem] font-bold text-red-800 uppercase tracking-wide mt-1">Highest Risk Route</div>
      </div>
    </div>
  `;
}

// ── Rendering UI ──────────────────────────────────────────
function renderRouteComparison(rankedRoutes) {
  const container = document.getElementById('routeComparisonPanel');
  if (!container || rankedRoutes.length === 0) return;
  
  container.classList.remove('hidden');
  const tbody = document.getElementById('routeComparisonBody');
  tbody.innerHTML = '';
  
  rankedRoutes.slice(0, 3).forEach((r, idx) => {
    const tr = document.createElement('tr');
    
    let statusClass = 'bg-gray-100 text-gray-700';
    let statusText = t('route.status.alt');
    
    if (idx === 0) {
      statusClass = 'bg-teal-100 text-teal-800 border-teal-200 border';
      statusText = t('route.status.rec');
    } else if (r.blocked_segments > 0 || r.flood_risk === 'High') {
      statusClass = 'bg-red-100 text-red-800 border-red-200 border';
      statusText = t('route.status.avoid');
    } else {
      statusClass = 'bg-amber-100 text-amber-800 border-amber-200 border';
    }
    
    tr.innerHTML = `
      <td class="py-3 px-4 font-medium text-sm text-gray-900">${r.name}</td>
      <td class="py-3 px-4 text-sm text-gray-600">${r.distance_km}km / ${r.estimated_time_min}m</td>
      <td class="py-3 px-4 text-sm text-gray-600">${r.flood_risk} <span class="text-xs text-red-500 ml-1">(${r.blocked_segments} blocked)</span></td>
      <td class="py-3 px-4 text-sm font-bold text-gray-700">${r.safety_score.toFixed(1)}</td>
      <td class="py-3 px-4"><span class="px-2 py-1 rounded text-xs font-bold ${statusClass}">${statusText}</span></td>
    `;
    tbody.appendChild(tr);
  });
}
