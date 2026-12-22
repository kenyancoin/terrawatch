(function () {
  const cfg = window.TERRAWATCH_CONFIG || {};
  const url = String(cfg.SUPABASE_URL || '').replace(/\/+$/, '');
  const key = String(cfg.SUPABASE_ANON_KEY || '').trim();
  const isLive = Boolean(url && key && url.startsWith('https://'));

  const headers = () => ({
    'apikey': key,
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=minimal'
  });

  async function insertRow(table, data) {
    if (!isLive) return false;
    const res = await fetch(`${url}/rest/v1/${table}`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(data)
    });
    return res.ok;
  }

  async function uploadPhoto(file) {
    if (!isLive || !file) return null;
    const bucket = cfg.SUPABASE_BUCKET || 'report-photos';
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const res = await fetch(`${url}/storage/v1/object/${bucket}/${safeName}`, {
      method: 'POST',
      headers: { 'apikey': key, 'Authorization': `Bearer ${key}`, 'Content-Type': file.type || 'image/jpeg' },
      body: file
    });
    return res.ok ? `${url}/storage/v1/object/public/${bucket}/${safeName}` : null;
  }

  window.TerraWatchDB = { isConfigured: () => isLive, insertRow, uploadPhoto };

  // Subtle status badge on pages with forms
  const badgeTarget = document.querySelector('#reportForm h3, #volunteerForm h3');
  if (badgeTarget && !document.getElementById('dbStatusBadge')) {
    const b = document.createElement('span');
    b.id = 'dbStatusBadge';
    b.style.cssText = 'display:inline-block;margin-left:0.5rem;font-size:0.7rem;font-weight:700;padding:0.18rem 0.55rem;border-radius:999px;vertical-align:middle;border:1px solid var(--gold);';
    b.style.background = isLive ? '#15663b' : '#f2f4ee';
    b.style.color = isLive ? '#fff3b0' : '#46544a';
    b.textContent = isLive ? '● Live DB Connected' : '○ Local Mode';
    badgeTarget.appendChild(b);
  }

  // Capture-phase listeners read form fields BEFORE app.js resets the form
  const repForm = document.getElementById('reportForm');
  if (repForm && isLive) {
    repForm.addEventListener('submit', () => {
      const loc = document.getElementById('repLocation')?.value.trim() || '';
      const m = loc.match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
      const file = document.getElementById('repPhoto')?.files?.[0] || null;
      const payload = {
        title: document.getElementById('repTitle')?.value.trim() || '',
        category: document.getElementById('repCategory')?.value || 'Other',
        location: loc,
        severity: document.getElementById('repSeverity')?.value || 'Standard',
        description: document.getElementById('repDesc')?.value.trim() || '',
        lat: m ? parseFloat(m[1]) : null,
        lng: m ? parseFloat(m[2]) : null
      };
      if (!payload.title) return;
      (async () => {
        if (file) payload.photo_url = await uploadPhoto(file);
        await insertRow('reports', payload);
      })().catch(() => {});
    }, true);
  }

  const volForm = document.getElementById('volunteerForm');
  if (volForm && isLive) {
    volForm.addEventListener('submit', () => {
      const data = {
        full_name: document.getElementById('volName')?.value.trim() || '',
        email: document.getElementById('volEmail')?.value.trim() || '',
        area: document.getElementById('volArea')?.value || '',
        availability: document.getElementById('volNote')?.value.trim() || ''
      };
      if (!data.email) return;
      insertRow('volunteers', data).catch(() => {});
    }, true);
  }

  const newsForm = document.getElementById('newsletterForm');
  if (newsForm && isLive) {
    newsForm.addEventListener('submit', () => {
      const email = document.getElementById('newsletterEmail')?.value.trim() || '';
      if (!email) return;
      insertRow('newsletter_subscribers', { email }).catch(() => {});
    }, true);
  }
})();
