(function () {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const photos = {
    Roads: 'https://images.unsplash.com/photo-1657030225489-8544be6bc112?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    Forests: 'https://images.unsplash.com/photo-1786519131930-44062b2b7378?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    Infrastructure: 'https://images.unsplash.com/photo-1669127300649-940337f1487e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    Water: 'https://images.unsplash.com/photo-1651754164251-27e7017c8ede?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  };

  const seed = [
    {
      id: 'proj-bypass',
      title: 'Forest Edge Bypass Drainage & Wildlife Culverts',
      county: 'Nairobi / Kiambu',
      sector: 'Roads',
      agency: 'Sample Road Authority Tender',
      budget: 'KES 420M (Sample)',
      eiaStatus: 'Under Review',
      progress: 45,
      hearingDate: 'Open for public comments',
      desc: 'Upgrading stormwater culverts, silt traps, and fauna crossings beside urban woodland.',
      image: 'https://images.unsplash.com/photo-1691515422216-031575edf2e6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      notes: [{ author: 'Field Audit Team', text: 'Drainage aprons on km 3 need sizing check before heavy rains.', date: 'Sample note' }]
    },
    {
      id: 'proj-aberdare',
      title: 'Indigenous Forest Boundary Fencing & Replanting',
      county: 'Nyandarua / Nyeri',
      sector: 'Forests',
      agency: 'Sample Conservation Program',
      budget: 'KES 185M (Sample)',
      eiaStatus: 'Approved',
      progress: 72,
      hearingDate: 'Quarterly review — Next Month',
      desc: 'Wildlife-friendly boundary fencing and indigenous seedlings around key water tower edges.',
      image: photos.Forests,
      notes: [{ author: 'Community Forest Assoc.', text: 'Seedling survival looks strong along the southern ridge.', date: 'Sample note' }]
    },
    {
      id: 'proj-westlands',
      title: 'Elevated Corridor Pedestrian & Green Buffer Works',
      county: 'Nairobi',
      sector: 'Infrastructure',
      agency: 'Sample Urban Works Office',
      budget: 'KES 610M (Sample)',
      eiaStatus: 'Flagged',
      progress: 30,
      hearingDate: 'Audit requested by residents',
      desc: 'Footbridges, tree replacement strips, and stormwater soak pits along transit pillars.',
      image: photos.Infrastructure,
      notes: [{ author: 'Resident Group', text: 'Requested EIA addendum confirming replacement tree count.', date: 'Sample note' }]
    },
    {
      id: 'proj-mtkenya',
      title: 'Watershed Riverbank Protection & Waste Hubs',
      county: 'Laikipia / Meru',
      sector: 'Water',
      agency: 'Sample County Water Board',
      budget: 'KES 95M (Sample)',
      eiaStatus: 'Approved',
      progress: 60,
      hearingDate: 'Public inspection ongoing',
      desc: 'Riparian buffers and community waste sorting stations protecting river intakes.',
      image: photos.Water,
      notes: []
    }
  ];

  let projects = JSON.parse(localStorage.getItem('tw_projects') || 'null') || seed;
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const qEl = document.getElementById('projectSearch');
  const secEl = document.getElementById('projectSectorFilter');
  const statEl = document.getElementById('projectStatusFilter');
  const printBtn = document.getElementById('printProjectsBtn');
  const addForm = document.getElementById('addProjectForm');

  const save = () => { try { localStorage.setItem('tw_projects', JSON.stringify(projects)); } catch {} };
  const statusCls = s => s === 'Approved' ? 'status-approved' : s === 'Flagged' ? 'status-flagged' : 'status-review';
  const badgeCls = s => s === 'Roads' ? 'roads' : s === 'Infrastructure' ? 'infra' : s === 'Water' ? 'water' : '';

  function render() {
    document.getElementById('kpiTotal').textContent = projects.length;
    document.getElementById('kpiApproved').textContent = projects.filter(p => p.eiaStatus === 'Approved').length;
    document.getElementById('kpiFlagged').textContent = projects.filter(p => p.eiaStatus !== 'Approved').length;
    document.getElementById('kpiNotes').textContent = projects.reduce((sum, p) => sum + ((p.notes || []).length), 0);

    const q = (qEl.value || '').trim().toLowerCase();
    const list = projects.filter(p =>
      (secEl.value === 'All' || p.sector === secEl.value) &&
      (statEl.value === 'All' || p.eiaStatus === statEl.value) &&
      (!q || `${p.title} ${p.county} ${p.agency} ${p.desc}`.toLowerCase().includes(q))
    );

    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<div class="empty-feed" style="grid-column:1/-1;">No projects match your filters.</div>';
      return;
    }

    list.forEach(p => {
      const pct = Math.max(0, Math.min(100, Number(p.progress) || 0));
      const notes = p.notes || [];
      const card = document.createElement('article');
      card.className = 'card media-card project-card';
      card.dataset.pid = p.id;
      card.innerHTML = `
        <div class="card-media">
          <img src="${esc(p.image || photos[p.sector] || photos.Infrastructure)}" alt="${esc(p.title)}" loading="lazy" />
          <span class="location-pill">📍 ${esc(p.county)}</span>
          <span class="status-pill-top ${statusCls(p.eiaStatus)}">EIA: ${esc(p.eiaStatus)}</span>
        </div>
        <div class="media-body">
          <div>
            <span class="badge ${badgeCls(p.sector)}">${esc(p.sector)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.desc)}</p>
            <div class="project-meta-grid">
              <div><span>Agency / Lead</span><strong>${esc(p.agency)}</strong></div>
              <div><span>Est. Budget</span><strong>${esc(p.budget)}</strong></div>
              <div style="grid-column:1/-1;"><span>Public Review</span><strong>${esc(p.hearingDate)}</strong></div>
            </div>
            <div class="progress-wrap">
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div class="progress-meta"><span>Completion</span><span>${pct}%</span></div>
            </div>
          </div>
          <div>
            <div class="project-actions">
              <button type="button" class="btn btn-dark btn-sm toggle-notes">💬 Audit Notes (${notes.length})</button>
              <a href="report.html" class="btn btn-outline btn-sm">Report Issue</a>
            </div>
            <div class="notes-panel">
              <div class="notes-list"></div>
              <form class="note-form">
                <input type="text" placeholder="Your name or group (optional)" />
                <textarea rows="2" placeholder="Add a field audit note..." required></textarea>
                <button type="submit" class="btn btn-primary btn-sm">Post Note</button>
              </form>
            </div>
          </div>
        </div>
      `;

      const notesList = card.querySelector('.notes-list');
      if (!notes.length) {
        notesList.innerHTML = '<p style="font-size:0.82rem;">No audit notes yet.</p>';
      } else {
        notes.forEach(n => {
          const d = document.createElement('div');
          d.className = 'note-item';
          d.innerHTML = `<div>${esc(n.text)}</div><small>${esc(n.author)} • ${esc(n.date)}</small>`;
          notesList.appendChild(d);
        });
      }

      const panel = card.querySelector('.notes-panel');
      card.querySelector('.toggle-notes').addEventListener('click', () => panel.classList.toggle('open'));
      card.querySelector('.note-form').addEventListener('submit', e => {
        e.preventDefault();
        const author = e.target.querySelector('input').value.trim() || 'Community Auditor';
        const text = e.target.querySelector('textarea').value.trim();
        p.notes = [{ author, text, date: new Date().toLocaleDateString() }, ...(p.notes || [])];
        save();
        render();
        const reopen = grid.querySelector(`[data-pid="${p.id}"] .notes-panel`);
        if (reopen) reopen.classList.add('open');
      });

      grid.appendChild(card);
    });
  }

  [qEl, secEl, statEl].forEach(el => el && el.addEventListener(el === qEl ? 'input' : 'change', render));

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      document.getElementById('printProjectsMeta').textContent = `Generated ${new Date().toLocaleString()} • ${projects.length} project(s)`;
      window.print();
    });
  }

  if (addForm) {
    addForm.addEventListener('submit', e => {
      e.preventDefault();
      const sector = document.getElementById('projSector').value;
      projects.unshift({
        id: 'proj-' + Date.now(),
        title: document.getElementById('projTitle').value.trim(),
        county: document.getElementById('projCounty').value.trim(),
        sector,
        agency: document.getElementById('projAgency').value.trim() || 'TBD',
        budget: document.getElementById('projBudget').value.trim() || 'Not disclosed',
        eiaStatus: document.getElementById('projEia').value,
        progress: Number(document.getElementById('projProgress').value) || 0,
        hearingDate: document.getElementById('projHearing').value.trim() || 'TBA',
        desc: document.getElementById('projDesc').value.trim(),
        image: photos[sector] || photos.Infrastructure,
        notes: []
      });
      save();
      qEl.value = ''; secEl.value = 'All'; statEl.value = 'All';
      render();
      e.target.reset();
      const n = document.getElementById('projectNotice');
      n.style.display = 'block';
      setTimeout(() => (n.style.display = 'none'), 4000);
    });
  }

  render();
})();
