// Helper: escape HTML for safe Leaflet popups
function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Parse "lat, lng" string if someone types coordinates manually
function parseCoordsFromText(text) {
  const match = String(text || '').match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
  if (!match) return null;
  const lat = parseFloat(match[1]);
  const lng = parseFloat(match[2]);
  if (Number.isNaN(lat) || Number.isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return { lat, lng };
}

// Homepage background video Pause / Play control
const heroVideo = document.getElementById('heroVideo');
const motionToggle = document.getElementById('motionToggle');

if (heroVideo && motionToggle) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
    motionToggle.textContent = '▶ Play Video';
  }

  motionToggle.addEventListener('click', () => {
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
      motionToggle.textContent = '⏸ Pause Video';
    } else {
      heroVideo.pause();
      motionToggle.textContent = '▶ Play Video';
    }
  });
}

// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Category color mapping for interactive map pins
const categoryColors = {
  Forests: '#1f8a4c',
  Roads: '#c96836',
  Infrastructure: '#2b6cb0',
  Water: '#0d9488',
  Other: '#c99714'
};

// Shared report store with Kenyan GPS coordinates
const seedReports = [
  {
    title: 'Blocked roadside culvert causing runoff erosion',
    category: 'Roads',
    location: 'Mau Summit – Kericho Corridor, km 14',
    severity: 'Urgent',
    desc: 'Stormwater is cutting into nearby farm terraces and weakening the road shoulder after heavy rain.',
    date: '2 days ago',
    lat: -0.245,
    lng: 35.63
  },
  {
    title: 'Unlicensed tree cutting along boundary line',
    category: 'Forests',
    location: 'Aberdare Forest Edge Block C',
    severity: 'Urgent',
    desc: 'Fresh stumps and haul tracks spotted near the stream buffer. Needs ranger inspection.',
    date: '5 days ago',
    lat: -0.42,
    lng: 36.7
  },
  {
    title: 'Construction debris dumped beside bridge pier',
    category: 'Infrastructure',
    location: 'Old River Crossing, Athi River',
    severity: 'Standard',
    desc: 'Leftover gravel mounds and plastic waste remain 3 weeks after contractor demobilization.',
    date: '1 week ago',
    lat: -1.456,
    lng: 36.978
  },
  {
    title: 'Plastic waste piling up near river intake',
    category: 'Water',
    location: 'Upper Nanyuki River Bank',
    severity: 'Standard',
    desc: 'Weekend dumping affecting downstream irrigation and community watering points.',
    date: '1 week ago',
    lat: 0.015,
    lng: 37.074
  }
];

let reports = JSON.parse(localStorage.getItem('tw_reports') || 'null') || seedReports;

// Upgrade older saved reports if they lack coordinates but match seed titles
reports = reports.map(r => {
  if (typeof r.lat === 'number' && typeof r.lng === 'number') return r;
  const seedMatch = seedReports.find(s => s.title === r.title);
  if (seedMatch) return { ...r, lat: seedMatch.lat, lng: seedMatch.lng };
  const parsed = parseCoordsFromText(r.location);
  return parsed ? { ...r, lat: parsed.lat, lng: parsed.lng } : r;
});

const reportCountStat = document.getElementById('reportCountStat');
if (reportCountStat) reportCountStat.textContent = reports.length;

// Campaigns page logic (with real Kenyan photography)
const campaignsGrid = document.getElementById('campaignsGrid');
if (campaignsGrid) {
  const defaultCampaigns = [
    {
      id: 'forest-buffer',
      category: 'forests',
      label: 'Forests',
      badgeClass: '',
      location: 'Aberdare Range, Kenya',
      image: 'https://images.unsplash.com/photo-1786519131930-44062b2b7378?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      alt: 'Deep green forested valley in Aberdare National Park, Kenya',
      title: 'Protect Highland Forest Corridors',
      desc: 'Demand stronger boundary enforcement and indigenous reforestation across threatened Kenyan water towers.',
      signatures: 1842,
      goal: 2500
    },
    {
      id: 'eco-roads',
      category: 'roads',
      label: 'Roads',
      badgeClass: 'roads',
      location: 'Oserengoni, Kenya',
      image: 'https://images.unsplash.com/photo-1630440170812-5af258ad2303?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      alt: 'Rural road running through green conservancy landscape in Kenya',
      title: 'Fix Rural Road Drainage & Wildlife Crossings',
      desc: 'Petition county and national engineers to install reinforced culverts, speed calming, and fauna corridors on key transit routes.',
      signatures: 936,
      goal: 1500
    },
    {
      id: 'eia-transparency',
      category: 'infra',
      label: 'Infrastructure',
      badgeClass: 'infra',
      location: 'Westlands, Nairobi',
      image: 'https://images.unsplash.com/photo-1669127300649-940337f1487e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      alt: 'Nairobi Expressway bridge structure and city skyline in Kenya',
      title: 'Publish Open Environmental Impact Reports',
      desc: 'Require publicly funded highways, bridges, and utility projects to share plain-language audits before breaking ground.',
      signatures: 2110,
      goal: 3000
    },
    {
      id: 'riparian-water',
      category: 'water',
      label: 'Water & Waste',
      badgeClass: 'water',
      location: 'Mount Kenya Region',
      image: 'https://images.unsplash.com/photo-1651754164251-27e7017c8ede?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      alt: 'Forest waterfall cascading over mossy rock on Mount Kenya',
      title: 'Clear Illegal Dumping From Watershed Streams',
      desc: 'Fund community cleanups, proper transfer stations, and riparian enforcement along rivers feeding local boreholes.',
      signatures: 1294,
      goal: 2000
    }
  ];

  const signedIds = new Set(JSON.parse(localStorage.getItem('tw_signed') || '[]'));
  let activeFilter = 'all';

  function renderCampaigns() {
    campaignsGrid.innerHTML = '';
    const filtered = activeFilter === 'all'
      ? defaultCampaigns
      : defaultCampaigns.filter(c => c.category === activeFilter);

    filtered.forEach(c => {
      const isSigned = signedIds.has(c.id);
      const total = c.signatures + (isSigned ? 1 : 0);
      const pct = Math.min(100, Math.round((total / c.goal) * 100));

      const card = document.createElement('article');
      card.className = 'card media-card campaign-card';

      const media = document.createElement('div');
      media.className = 'card-media';
      const img = document.createElement('img');
      img.src = c.image;
      img.alt = c.alt;
      img.loading = 'lazy';
      const locPill = document.createElement('span');
      locPill.className = 'location-pill';
      locPill.textContent = `📍 ${c.location}`;
      media.append(img, locPill);

      const body = document.createElement('div');
      body.className = 'media-body';

      const top = document.createElement('div');
      const badge = document.createElement('span');
      badge.className = `badge ${c.badgeClass}`;
      badge.textContent = c.label;

      const title = document.createElement('h3');
      title.textContent = c.title;

      const desc = document.createElement('p');
      desc.textContent = c.desc;
      top.append(badge, title, desc);

      const bottom = document.createElement('div');
      const progWrap = document.createElement('div');
      progWrap.className = 'progress-wrap';
      progWrap.innerHTML = `
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="progress-meta"><span>${total.toLocaleString()} supporters</span><span>Goal: ${c.goal.toLocaleString()}</span></div>
      `;

      const btn = document.createElement('button');
      btn.className = isSigned ? 'btn btn-outline btn-sm signed-btn' : 'btn btn-dark btn-sm';
      btn.style.width = '100%';
      btn.textContent = isSigned ? '✓ Supported (Undo)' : 'Add Your Support';
      btn.addEventListener('click', () => {
        if (signedIds.has(c.id)) signedIds.delete(c.id);
        else signedIds.add(c.id);
        localStorage.setItem('tw_signed', JSON.stringify([...signedIds]));
        renderCampaigns();
      });

      bottom.append(progWrap, btn);
      body.append(top, bottom);
      card.append(media, body);
      campaignsGrid.appendChild(card);
    });
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderCampaigns();
    });
  });

  renderCampaigns();
}

// Report Issue page logic + Interactive Leaflet Map
const reportsFeed = document.getElementById('reportsFeed');
const reportForm = document.getElementById('reportForm');
const locateBtn = document.getElementById('locateBtn');
const mapContainer = document.getElementById('issueMap');
const resetMapBtn = document.getElementById('resetMapBtn');
const mapSelectionStatus = document.getElementById('mapSelectionStatus');

if (reportsFeed) {
  let map = null;
  let markersLayer = null;
  let markerByIndex = [];
  let selectedPin = null;
  let selectedCoords = null;
  const KENYA_CENTER = [-0.25, 36.85];
  const KENYA_ZOOM = 7;

  if (mapContainer && typeof L !== 'undefined') {
    map = L.map('issueMap').setView(KENYA_CENTER, KENYA_ZOOM);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);

    map.on('click', e => {
      setSelectedLocation(e.latlng.lat, e.latlng.lng, false);
    });

    if (resetMapBtn) {
      resetMapBtn.addEventListener('click', () => {
        map.flyTo(KENYA_CENTER, KENYA_ZOOM, { duration: 0.7 });
      });
    }
  } else if (mapSelectionStatus && mapContainer) {
    mapSelectionStatus.textContent = 'Map tiles require an internet connection — reporting still works below.';
  }

  function setSelectedLocation(lat, lng, shouldFly) {
    selectedCoords = { lat, lng };
    const locInput = document.getElementById('repLocation');
    if (locInput) {
      locInput.value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    }
    if (mapSelectionStatus) {
      mapSelectionStatus.textContent = `📍 Pin selected on map: ${lat.toFixed(5)}, ${lng.toFixed(5)} — fill in the form below to submit.`;
    }
    if (map) {
      if (selectedPin) map.removeLayer(selectedPin);
      selectedPin = L.circleMarker([lat, lng], {
        radius: 11,
        color: '#142f22',
        weight: 3,
        dashArray: '4 3',
        fillColor: '#fff3a6',
        fillOpacity: 0.92
      }).addTo(map).bindPopup('<strong>Selected Report Location</strong><br>Ready to log in the form below.').openPopup();

      if (shouldFly) {
        map.flyTo([lat, lng], 13, { duration: 0.8 });
      }
    }
  }

  function renderMapMarkers() {
    if (!map || !markersLayer) return;
    markersLayer.clearLayers();
    markerByIndex = [];

    reports.forEach((r, idx) => {
      if (typeof r.lat !== 'number' || typeof r.lng !== 'number') {
        markerByIndex[idx] = null;
        return;
      }
      const color = categoryColors[r.category] || categoryColors.Other;
      const isUrgent = r.severity === 'Urgent';

      const marker = L.circleMarker([r.lat, r.lng], {
        radius: isUrgent ? 10 : 8,
        color: isUrgent ? '#ffe875' : '#ffffff',
        weight: isUrgent ? 3 : 2,
        fillColor: color,
        fillOpacity: 0.92
      });

      const popupHTML = `
        <div>
          <span class="popup-badge" style="background:${color};">${escapeHTML(r.category)} • ${escapeHTML(r.severity)}</span>
          <div class="popup-title">${escapeHTML(r.title)}</div>
          <div class="popup-loc">📍 ${escapeHTML(r.location)}</div>
          <div class="popup-desc">${escapeHTML(r.desc)}</div>
          <div class="popup-date">${escapeHTML(r.date)}</div>
        </div>
      `;
      marker.bindPopup(popupHTML);
      marker.addTo(markersLayer);
      markerByIndex[idx] = marker;
    });
  }

  function renderReports() {
    reportsFeed.innerHTML = '';
    if (reportCountStat) reportCountStat.textContent = reports.length;

    reports.forEach((r, idx) => {
      const hasCoords = typeof r.lat === 'number' && typeof r.lng === 'number';
      const item = document.createElement('article');
      item.className = `report-item ${r.severity === 'Urgent' ? 'urgent' : ''} ${hasCoords ? 'has-pin' : ''}`;

      const meta = document.createElement('div');
      meta.className = 'report-meta';
      const left = document.createElement('span');
      left.textContent = `${r.category} • ${r.severity}`;
      left.style.fontWeight = '700';
      if (r.severity === 'Urgent') left.style.color = 'var(--accent-dark)';

      const right = document.createElement('span');
      right.textContent = r.date;
      meta.append(left, right);

      const h4 = document.createElement('h4');
      h4.textContent = r.title;

      const loc = document.createElement('p');
      loc.style.fontWeight = '600';
      loc.style.color = 'var(--forest)';
      loc.style.marginBottom = '0.2rem';
      loc.textContent = `📍 ${r.location}`;

      const desc = document.createElement('p');
      desc.textContent = r.desc;

      item.append(meta, h4, loc, desc);

      if (hasCoords) {
        const pinHint = document.createElement('span');
        pinHint.className = 'pin-cta';
        pinHint.textContent = 'View pin on map ↑';
        item.appendChild(pinHint);

        item.addEventListener('click', () => {
          if (map && markerByIndex[idx]) {
            document.getElementById('issueMap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            map.flyTo([r.lat, r.lng], 12, { duration: 0.75 });
            setTimeout(() => markerByIndex[idx].openPopup(), 350);
          }
        });
      }

      reportsFeed.appendChild(item);
    });

    renderMapMarkers();
  }
  renderReports();

  if (locateBtn) {
    locateBtn.addEventListener('click', () => {
      const locInput = document.getElementById('repLocation');
      if (!navigator.geolocation) {
        locInput.placeholder = 'GPS not supported — click map or type location';
        return;
      }
      locInput.value = 'Locating...';
      navigator.geolocation.getCurrentPosition(
        pos => {
          setSelectedLocation(pos.coords.latitude, pos.coords.longitude, true);
        },
        () => {
          locInput.value = '';
          locInput.placeholder = 'Permission denied — click map or type location';
        }
      );
    });
  }

  if (reportForm) {
    reportForm.addEventListener('submit', e => {
      e.preventDefault();
      const locText = document.getElementById('repLocation').value.trim();
      const parsed = selectedCoords || parseCoordsFromText(locText);

      const newReport = {
        title: document.getElementById('repTitle').value.trim(),
        category: document.getElementById('repCategory').value,
        location: locText,
        severity: document.getElementById('repSeverity').value,
        desc: document.getElementById('repDesc').value.trim(),
        date: 'Just now',
        lat: parsed ? parsed.lat : null,
        lng: parsed ? parsed.lng : null
      };

      reports.unshift(newReport);
      localStorage.setItem('tw_reports', JSON.stringify(reports));

      if (selectedPin && map) {
        map.removeLayer(selectedPin);
        selectedPin = null;
      }
      selectedCoords = null;
      if (mapSelectionStatus) mapSelectionStatus.textContent = '';

      renderReports();
      e.target.reset();

      if (map && typeof newReport.lat === 'number' && markerByIndex[0]) {
        map.flyTo([newReport.lat, newReport.lng], 12, { duration: 0.75 });
        setTimeout(() => markerByIndex[0].openPopup(), 350);
      }

      const notice = document.getElementById('reportNotice');
      if (notice) {
        notice.style.display = 'block';
        setTimeout(() => (notice.style.display = 'none'), 4500);
      }
    });
  }
}

// Volunteer & Newsletter forms
const volunteerForm = document.getElementById('volunteerForm');
if (volunteerForm) {
  volunteerForm.addEventListener('submit', e => {
    e.preventDefault();
    e.target.reset();
    const notice = document.getElementById('volunteerNotice');
    if (notice) {
      notice.style.display = 'block';
      setTimeout(() => (notice.style.display = 'none'), 4500);
    }
  });
}

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    e.target.reset();
    const notice = document.getElementById('newsletterNotice');
    if (notice) {
      notice.style.display = 'block';
      setTimeout(() => (notice.style.display = 'none'), 4500);
    }
  });
}
