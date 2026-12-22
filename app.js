function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function parseCoordsFromText(text) {
  const m = String(text || '').match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
  if (!m) return null;
  const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
  if (Number.isNaN(lat) || Number.isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return { lat, lng };
}

// Homepage video toggle
const heroVideo = document.getElementById('heroVideo');
const motionToggle = document.getElementById('motionToggle');
if (heroVideo && motionToggle) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
    motionToggle.textContent = '▶ Play Video';
  }
  motionToggle.addEventListener('click', () => {
    if (heroVideo.paused) { heroVideo.play().catch(() => {}); motionToggle.textContent = '⏸ Pause Video'; }
    else { heroVideo.pause(); motionToggle.textContent = '▶ Play Video'; }
  });
}

// Mobile menu & footer year
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const categoryColors = { Forests: '#1f8a4c', Roads: '#c96836', Infrastructure: '#2b6cb0', Water: '#0d9488', Other: '#c99714' };

const seedReports = [
  { title: 'Blocked roadside culvert causing runoff erosion', category: 'Roads', location: 'Mau Summit – Kericho Corridor, km 14', severity: 'Urgent', desc: 'Stormwater is cutting into nearby farm terraces and weakening the road shoulder after heavy rain.', date: '2 days ago', lat: -0.245, lng: 35.63 },
  { title: 'Unlicensed tree cutting along boundary line', category: 'Forests', location: 'Aberdare Forest Edge Block C', severity: 'Urgent', desc: 'Fresh stumps and haul tracks spotted near the stream buffer. Needs ranger inspection.', date: '5 days ago', lat: -0.42, lng: 36.7 },
  { title: 'Construction debris dumped beside bridge pier', category: 'Infrastructure', location: 'Old River Crossing, Athi River', severity: 'Standard', desc: 'Leftover gravel mounds and plastic waste remain 3 weeks after contractor demobilization.', date: '1 week ago', lat: -1.456, lng: 36.978 },
  { title: 'Plastic waste piling up near river intake', category: 'Water', location: 'Upper Nanyuki River Bank', severity: 'Standard', desc: 'Weekend dumping affecting downstream irrigation and community watering points.', date: '1 week ago', lat: 0.015, lng: 37.074 }
];

let reports = (JSON.parse(localStorage.getItem('tw_reports') || 'null') || seedReports).map(r => {
  if (typeof r.lat === 'number' && typeof r.lng === 'number') return r;
  const sm = seedReports.find(s => s.title === r.title);
  if (sm) return { ...r, lat: sm.lat, lng: sm.lng };
  const p = parseCoordsFromText(r.location);
  return p ? { ...r, lat: p.lat, lng: p.lng } : r;
});

const reportCountStat = document.getElementById('reportCountStat');
if (reportCountStat) reportCountStat.textContent = reports.length;

// Campaigns page
const campaignsGrid = document.getElementById('campaignsGrid');
if (campaignsGrid) {
  const defaultCampaigns = [
    { id: 'forest-buffer', category: 'forests', label: 'Forests', badgeClass: '', location: 'Aberdare Range, Kenya', image: 'https://images.unsplash.com/photo-1786519131930-44062b2b7378?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', alt: 'Aberdare National Park, Kenya', title: 'Protect Highland Forest Corridors', desc: 'Demand stronger boundary enforcement and indigenous reforestation across threatened Kenyan water towers.', signatures: 1842, goal: 2500 },
    { id: 'eco-roads', category: 'roads', label: 'Roads', badgeClass: 'roads', location: 'Oserengoni, Kenya', image: 'https://images.unsplash.com/photo-1630440170812-5af258ad2303?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', alt: 'Rural road in Kenya', title: 'Fix Rural Road Drainage & Wildlife Crossings', desc: 'Petition engineers to install reinforced culverts, speed calming, and fauna corridors on key transit routes.', signatures: 936, goal: 1500 },
    { id: 'eia-transparency', category: 'infra', label: 'Infrastructure', badgeClass: 'infra', location: 'Westlands, Nairobi', image: 'https://images.unsplash.com/photo-1669127300649-940337f1487e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', alt: 'Nairobi Expressway bridge', title: 'Publish Open Environmental Impact Reports', desc: 'Require publicly funded highways, bridges, and utility projects to share plain-language audits before breaking ground.', signatures: 2110, goal: 3000 },
    { id: 'riparian-water', category: 'water', label: 'Water & Waste', badgeClass: 'water', location: 'Mount Kenya Region', image: 'https://images.unsplash.com/photo-1651754164251-27e7017c8ede?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', alt: 'Mount Kenya waterfall', title: 'Clear Illegal Dumping From Watershed Streams', desc: 'Fund community cleanups, proper transfer stations, and riparian enforcement along rivers feeding local boreholes.', signatures: 1294, goal: 2000 }
  ];
  const signedIds = new Set(JSON.parse(localStorage.getItem('tw_signed') || '[]'));
  let activeFilter = 'all';

  function renderCampaigns() {
    campaignsGrid.innerHTML = '';
    (activeFilter === 'all' ? defaultCampaigns : defaultCampaigns.filter(c => c.category === activeFilter)).forEach(c => {
      const isSigned = signedIds.has(c.id), total = c.signatures + (isSigned ? 1 : 0), pct = Math.min(100, Math.round((total / c.goal) * 100));
      const card = document.createElement('article');
      card.className = 'card media-card campaign-card';
      card.innerHTML = `
        <div class="card-media"><img src="${c.image}" alt="${escapeHTML(c.alt)}" loading="lazy" /><span class="location-pill">📍 ${escapeHTML(c.location)}</span></div>
        <div class="media-body">
          <div><span class="badge ${c.badgeClass}">${escapeHTML(c.label)}</span><h3>${escapeHTML(c.title)}</h3><p>${escapeHTML(c.desc)}</p></div>
          <div>
            <div class="progress-wrap"><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><div class="progress-meta"><span>${total.toLocaleString()} supporters</span><span>Goal: ${c.goal.toLocaleString()}</span></div></div>
            <button type="button" class="${isSigned ? 'btn btn-outline btn-sm signed-btn' : 'btn btn-dark btn-sm'}" style="width:100%;">${isSigned ? '✓ Supported (Undo)' : 'Add Your Support'}</button>
          </div>
        </div>`;
      card.querySelector('button').addEventListener('click', () => {
        if (signedIds.has(c.id)) signedIds.delete(c.id); else signedIds.add(c.id);
        localStorage.setItem('tw_signed', JSON.stringify([...signedIds]));
        renderCampaigns();
      });
      campaignsGrid.appendChild(card);
    });
  }
  document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); activeFilter = btn.dataset.filter; renderCampaigns();
  }));
  renderCampaigns();
}

// Build FREE + Optional API Key Map Modes
function buildMapModes() {
  const cfg = window.TERRAWATCH_CONFIG || {};
  const provider = String(cfg.MAP_PROVIDER || 'osm').toLowerCase().trim();
  const key = String(cfg.MAP_API_KEY || '').trim();

  const osmStreet = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' });
  const osmDark = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' });
  const topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '&copy; OpenStreetMap &copy; OpenTopoMap' });
  const esriSat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles &copy; Esri, Earthstar Geographics' });
  const esriLabels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: '&copy; Esri' });
  const hybridFree = L.layerGroup([esriSat, esriLabels]);

  const modes = {
    street: { label: 'Street', layer: osmStreet, badge: 'Map: OpenStreetMap Street', dark: false },
    satellite: { label: 'Satellite', layer: esriSat, badge: 'Map: Esri World Imagery (Satellite)', dark: false },
    hybrid: { label: 'Hybrid', layer: hybridFree, badge: 'Map: Satellite + Labels', dark: false },
    terrain: { label: 'Terrain', layer: topo, badge: 'Map: OpenTopoMap Terrain', dark: false },
    dark: { label: 'Dark', layer: osmDark, badge: 'Map: Dark Street View', dark: true }
  };

  if (provider === 'mapbox' && key) {
    modes.satellite = { label: 'Satellite', layer: L.tileLayer(`https://api.mapbox.com/styles/v1/${cfg.MAPBOX_STYLE || 'mapbox/satellite-streets-v12'}/tiles/256/{z}/{x}/{y}@2x?access_token=${encodeURIComponent(key)}`, { maxZoom: 19, attribution: '&copy; Mapbox &copy; OSM' }), badge: 'Map: Mapbox Satellite', dark: false };
    modes.terrain = { label: 'Terrain', layer: L.tileLayer(`https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/tiles/256/{z}/{x}/{y}@2x?access_token=${encodeURIComponent(key)}`, { maxZoom: 19, attribution: '&copy; Mapbox &copy; OSM' }), badge: 'Map: Mapbox Outdoors', dark: false };
  } else if (provider === 'maptiler' && key) {
    modes.satellite = { label: 'Satellite', layer: L.tileLayer(`https://api.maptiler.com/maps/${cfg.MAPTILER_STYLE || 'hybrid'}/{z}/{x}/{y}.jpg?key=${encodeURIComponent(key)}`, { maxZoom: 19, attribution: '&copy; MapTiler &copy; OSM' }), badge: 'Map: MapTiler Hybrid', dark: false };
    modes.terrain = { label: 'Terrain', layer: L.tileLayer(`https://api.maptiler.com/maps/outdoor-v2/{z}/{x}/{y}.png?key=${encodeURIComponent(key)}`, { maxZoom: 19, attribution: '&copy; MapTiler &copy; OSM' }), badge: 'Map: MapTiler Outdoor', dark: false };
  } else if (provider === 'stadia' && key) {
    modes.terrain = { label: 'Terrain', layer: L.tileLayer(`https://tiles.stadiamaps.com/tiles/outdoors/{z}/{x}/{y}{r}.png?api_key=${encodeURIComponent(key)}`, { maxZoom: 20, attribution: '&copy; Stadia &copy; OSM' }), badge: 'Map: Stadia Outdoors', dark: false };
  }
  return modes;
}

function compressImage(file, maxWidth = 900, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Read error'));
    reader.onload = ev => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const s = Math.min(1, maxWidth / img.width), c = document.createElement('canvas');
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', quality));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// Report Issue page + Interactive Map + Mode Switcher
const reportsFeed = document.getElementById('reportsFeed');
if (reportsFeed) {
  const reportForm = document.getElementById('reportForm');
  const locateBtn = document.getElementById('locateBtn');
  const mapContainer = document.getElementById('issueMap');
  const resetMapBtn = document.getElementById('resetMapBtn');
  const mapSelectionStatus = document.getElementById('mapSelectionStatus');
  const mapSourceBadge = document.getElementById('mapSourceBadge');
  const reportSearch = document.getElementById('reportSearch');
  const filterCategory = document.getElementById('filterCategory');
  const filterSeverity = document.getElementById('filterSeverity');
  const printReportsBtn = document.getElementById('printReportsBtn');
  const printMeta = document.getElementById('printMeta');
  const repPhoto = document.getElementById('repPhoto');
  const photoPreviewWrap = document.getElementById('photoPreviewWrap');
  const photoPreviewImg = document.getElementById('photoPreviewImg');
  const removePhotoBtn = document.getElementById('removePhotoBtn');

  let map = null, markersLayer = null, activeBaseLayer = null, selectedPin = null, selectedCoords = null, uploadedPhotoData = null;
  const markerByReport = new Map();
  const KENYA_CENTER = [-0.25, 36.85], KENYA_ZOOM = 7;

  if (mapContainer && typeof L !== 'undefined') {
    map = L.map('issueMap').setView(KENYA_CENTER, KENYA_ZOOM);
    const modes = buildMapModes();
    const icons = { street: '🗺️', satellite: '🛰️', hybrid: '🌍', terrain: '⛰️', dark: '🌑' };

    const modeBar = document.createElement('div');
    modeBar.className = 'map-mode-bar';
    modeBar.innerHTML = '<span class="map-mode-label">Map View:</span>';

    function switchMode(key) {
      const m = modes[key] || modes.street;
      if (activeBaseLayer) map.removeLayer(activeBaseLayer);
      activeBaseLayer = m.layer;
      activeBaseLayer.addTo(map);
      if (activeBaseLayer.bringToBack) activeBaseLayer.bringToBack();
      mapContainer.classList.toggle('map-dark-filter', Boolean(m.dark));
      if (mapSourceBadge) mapSourceBadge.textContent = m.badge;
      localStorage.setItem('tw_map_mode', key);
      modeBar.querySelectorAll('.map-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === key));
    }

    Object.keys(modes).forEach(k => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-mode-btn';
      btn.dataset.mode = k;
      btn.textContent = `${icons[k] || ''} ${modes[k].label}`;
      btn.addEventListener('click', () => switchMode(k));
      modeBar.appendChild(btn);
    });

    const wrap = mapContainer.closest('.map-wrapper');
    if (wrap && wrap.parentNode) wrap.parentNode.insertBefore(modeBar, wrap);

    const savedMode = localStorage.getItem('tw_map_mode') || 'street';
    switchMode(modes[savedMode] ? savedMode : 'street');

    markersLayer = L.layerGroup().addTo(map);
    map.on('click', e => setSelectedLocation(e.latlng.lat, e.latlng.lng, false));
    if (resetMapBtn) resetMapBtn.addEventListener('click', () => map.flyTo(KENYA_CENTER, KENYA_ZOOM, { duration: 0.7 }));
  }

  function setSelectedLocation(lat, lng, shouldFly) {
    selectedCoords = { lat, lng };
    const locInput = document.getElementById('repLocation');
    if (locInput) locInput.value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    if (mapSelectionStatus) mapSelectionStatus.textContent = `📍 Pin selected: ${lat.toFixed(5)}, ${lng.toFixed(5)} — fill in the form below to submit.`;
    if (map) {
      if (selectedPin) map.removeLayer(selectedPin);
      selectedPin = L.circleMarker([lat, lng], { radius: 11, color: '#142f22', weight: 3, dashArray: '4 3', fillColor: '#fff3a6', fillOpacity: 0.92 })
        .addTo(map).bindPopup('<strong>Selected Location</strong><br>Ready to submit below.').openPopup();
      if (shouldFly) map.flyTo([lat, lng], 13, { duration: 0.8 });
    }
  }

  function getFilteredReports() {
    const q = (reportSearch?.value || '').trim().toLowerCase();
    const cat = filterCategory?.value || 'All';
    const sev = filterSeverity?.value || 'All';
    return reports.filter(r =>
      (cat === 'All' || r.category === cat) &&
      (sev === 'All' || r.severity === sev) &&
      (!q || `${r.title} ${r.location} ${r.desc} ${r.category}`.toLowerCase().includes(q))
    );
  }

  function renderMapMarkers(list) {
    if (!map || !markersLayer) return;
    markersLayer.clearLayers(); markerByReport.clear();
    list.forEach(r => {
      if (typeof r.lat !== 'number' || typeof r.lng !== 'number') return;
      const color = categoryColors[r.category] || categoryColors.Other, urgent = r.severity === 'Urgent';
      const marker = L.circleMarker([r.lat, r.lng], { radius: urgent ? 10 : 8, color: urgent ? '#ffe875' : '#ffffff', weight: urgent ? 3 : 2, fillColor: color, fillOpacity: 0.92 });
      const photoHTML = r.photo ? `<img src="${r.photo}" alt="Evidence photo" class="popup-photo" />` : '';
      marker.bindPopup(`<div><span class="popup-badge" style="background:${color};">${escapeHTML(r.category)} • ${escapeHTML(r.severity)}</span><div class="popup-title">${escapeHTML(r.title)}</div><div class="popup-loc">📍 ${escapeHTML(r.location)}</div>${photoHTML}<div class="popup-desc">${escapeHTML(r.desc)}</div><div class="popup-date">${escapeHTML(r.date)}</div></div>`, { maxWidth: 260 });
      marker.addTo(markersLayer);
      markerByReport.set(r, marker);
    });
  }

  function renderReports() {
    const filtered = getFilteredReports();
    reportsFeed.innerHTML = '';
    if (reportCountStat) reportCountStat.textContent = filtered.length === reports.length ? `${reports.length}` : `${filtered.length} of ${reports.length}`;
    if (!filtered.length) {
      reportsFeed.innerHTML = '<div class="empty-feed">No reports match your current search or filters.</div>';
      renderMapMarkers([]);
      return;
    }
    filtered.forEach(r => {
      const hasCoords = typeof r.lat === 'number' && typeof r.lng === 'number';
      const item = document.createElement('article');
      item.className = `report-item ${r.severity === 'Urgent' ? 'urgent' : ''} ${hasCoords ? 'has-pin' : ''}`;
      item.innerHTML = `<div class="report-meta"><span style="font-weight:700;${r.severity === 'Urgent' ? 'color:var(--accent-dark);' : ''}">${escapeHTML(r.category)} • ${escapeHTML(r.severity)}</span><span>${escapeHTML(r.date)}</span></div><h4>${escapeHTML(r.title)}</h4><p style="font-weight:600;color:var(--forest);margin-bottom:0.2rem;">📍 ${escapeHTML(r.location)}</p><p>${escapeHTML(r.desc)}</p>`;
      if (r.photo) {
        const img = document.createElement('img'); img.src = r.photo; img.alt = `Evidence for ${r.title}`; img.className = 'report-photo';
        item.appendChild(img);
      }
      if (hasCoords) {
        const h = document.createElement('span'); h.className = 'pin-cta'; h.textContent = 'View pin on map ↑';
        item.appendChild(h);
        item.addEventListener('click', () => {
          const mk = markerByReport.get(r);
          if (map && mk) { document.getElementById('issueMap')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); map.flyTo([r.lat, r.lng], 12, { duration: 0.75 }); setTimeout(() => mk.openPopup(), 350); }
        });
      }
      reportsFeed.appendChild(item);
    });
    renderMapMarkers(filtered);
  }
  renderReports();

  [reportSearch, filterCategory, filterSeverity].forEach(el => el && el.addEventListener(el === reportSearch ? 'input' : 'change', renderReports));
  if (printReportsBtn) printReportsBtn.addEventListener('click', () => {
    if (printMeta) printMeta.textContent = `Generated ${new Date().toLocaleString()} • Category: ${filterCategory?.value || 'All'} • Urgency: ${filterSeverity?.value || 'All'}`;
    window.print();
  });

  if (repPhoto) repPhoto.addEventListener('change', async () => {
    const file = repPhoto.files?.[0]; if (!file) return;
    try { uploadedPhotoData = await compressImage(file); photoPreviewImg.src = uploadedPhotoData; photoPreviewWrap.style.display = 'block'; }
    catch { uploadedPhotoData = null; repPhoto.value = ''; alert('Please pick a valid JPG or PNG image.'); }
  });
  if (removePhotoBtn) removePhotoBtn.addEventListener('click', () => {
    uploadedPhotoData = null; repPhoto.value = ''; photoPreviewWrap.style.display = 'none'; photoPreviewImg.src = '';
  });
  if (locateBtn) locateBtn.addEventListener('click', () => {
    const loc = document.getElementById('repLocation');
    if (!navigator.geolocation) { loc.placeholder = 'GPS not supported — click map'; return; }
    loc.value = 'Locating...';
    navigator.geolocation.getCurrentPosition(p => setSelectedLocation(p.coords.latitude, p.coords.longitude, true), () => { loc.value = ''; loc.placeholder = 'Permission denied — click map'; });
  });

  if (reportForm) reportForm.addEventListener('submit', e => {
    e.preventDefault();
    const locText = document.getElementById('repLocation').value.trim();
    const parsed = selectedCoords || parseCoordsFromText(locText);
    const nr = {
      title: document.getElementById('repTitle').value.trim(), category: document.getElementById('repCategory').value,
      location: locText, severity: document.getElementById('repSeverity').value, desc: document.getElementById('repDesc').value.trim(),
      date: 'Just now', lat: parsed ? parsed.lat : null, lng: parsed ? parsed.lng : null, photo: uploadedPhotoData || null
    };
    reports.unshift(nr);
    const notice = document.getElementById('reportNotice');
    try { localStorage.setItem('tw_reports', JSON.stringify(reports)); notice.textContent = 'Report logged and pinned on the map!'; }
    catch { notice.textContent = 'Report added for this session (browser storage full).'; }
    if (reportSearch) reportSearch.value = ''; if (filterCategory) filterCategory.value = 'All'; if (filterSeverity) filterSeverity.value = 'All';
    if (selectedPin && map) { map.removeLayer(selectedPin); selectedPin = null; }
    selectedCoords = null; uploadedPhotoData = null; photoPreviewWrap.style.display = 'none'; photoPreviewImg.src = '';
    if (mapSelectionStatus) mapSelectionStatus.textContent = '';
    renderReports(); e.target.reset();
    const mk = markerByReport.get(nr);
    if (map && mk) { map.flyTo([nr.lat, nr.lng], 12, { duration: 0.75 }); setTimeout(() => mk.openPopup(), 350); }
    notice.style.display = 'block'; setTimeout(() => (notice.style.display = 'none'), 5000);
  });
}

// Volunteer & Newsletter forms
[['volunteerForm', 'volunteerNotice'], ['newsletterForm', 'newsletterNotice']].forEach(([fId, nId]) => {
  const f = document.getElementById(fId);
  if (f) f.addEventListener('submit', e => {
    e.preventDefault(); e.target.reset();
    const n = document.getElementById(nId);
    if (n) { n.style.display = 'block'; setTimeout(() => (n.style.display = 'none'), 4500); }
  });
});
