(function () {
  const tplSelect = document.getElementById('tplType');
  const nameEl = document.getElementById('tplName');
  const countyEl = document.getElementById('tplCounty');
  const targetEl = document.getElementById('tplTarget');
  const detailsEl = document.getElementById('tplDetails');
  const outputEl = document.getElementById('letterOutput');
  const copyBtn = document.getElementById('copyLetterBtn');
  const downloadBtn = document.getElementById('downloadLetterBtn');
  const noticeEl = document.getElementById('letterNotice');

  function buildLetter() {
    const today = new Date().toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' });
    const sender = (nameEl.value || '[Your Full Name]').trim();
    const county = (countyEl.value || '[County / Ward]').trim();
    const target = (targetEl.value || '[Project, Road, or Forest Block]').trim();
    const details = (detailsEl.value || '[Describe key facts, dates, GPS coordinates, and attached photos.]').trim();
    const type = tplSelect.value;

    if (type === 'eia') {
      return `Date: ${today}
To: Director General / County Director of Environment, NEMA (info@nema.go.ke)
From: ${sender}, ${county}

SUBJECT: PUBLIC COMMENT ON EIA FOR ${target.toUpperCase()}

Dear Sir/Madam,

Pursuant to Articles 42 and 69 of the Constitution of Kenya and the Environmental Management and Co-ordination Act (EMCA), I submit this written comment regarding the proposed ${target} in ${county}.

Key Concerns & Evidence:
${details}

Request:
1. Kindly confirm public participation meetings were held with affected residents.
2. Please require mitigation measures for trees, riparian buffers, and drainage before issuing or renewing any licence.
3. Kindly acknowledge receipt and share any conditions attached to the decision.

Yours faithfully,
${sender}`;
    }

    if (type === 'ati') {
      return `Date: ${today}
To: Head of Public Agency / Access to Information Officer
From: ${sender}, ${county}

SUBJECT: REQUEST FOR INFORMATION UNDER ARTICLE 35 — ${target.toUpperCase()}

Dear Sir/Madam,

Under Article 35 of the Constitution of Kenya, I respectfully request access to the following public records concerning ${target} in ${county}:
1. The approved Environmental Impact Assessment (EIA) / licence and conditions.
2. Project scope, contractor details, drainage/tree-replacement plans, and timeline.
3. Public participation attendance records and response summary.

Additional Context:
${details}

I would appreciate receiving these documents electronically or confirmation of where they may be inspected.

Yours faithfully,
${sender}`;
    }

    if (type === 'logging') {
      return `Date: ${today}
To: Kenya Forest Service (info@kenyaforestservice.org) / Toll-Free Forest Hotline: 0800 724 570
From: ${sender}, ${county}

SUBJECT: REPORT OF SUSPECTED ILLEGAL FOREST / ENVIRONMENTAL ACTIVITY — ${target.toUpperCase()}

Dear Sir/Madam,

I am reporting suspected illegal forest activity observed at ${target} in ${county}.

Observed Details:
${details}

Kindly dispatch the nearest forest officer or ranger team to inspect and take appropriate enforcement action. Please confirm a reference number for follow-up.

Yours faithfully,
${sender}`;
    }

    return `Date: ${today}
To: Road Authority / County Roads Department (KeNHA / KeRRA / KURA as applicable)
From: ${sender}, ${county}

SUBJECT: ROAD DRAINAGE, EROSION & SAFETY AUDIT REQUEST — ${target.toUpperCase()}

Dear Sir/Madam,

On behalf of road users and residents of ${county}, I request a technical inspection of ${target}.

Issues Identified:
${details}

Requested Action:
1. Inspect culverts, road shoulders, stormwater runoff channels, and safety signage.
2. Protect adjacent farmland, streams, and roadside trees during repair works.
3. Share the planned maintenance timeline with the affected community.

Yours faithfully,
${sender}`;
  }

  function updatePreview() {
    if (outputEl) outputEl.textContent = buildLetter();
  }

  if (tplSelect) {
    [tplSelect, nameEl, countyEl, targetEl, detailsEl].forEach(el => {
      el.addEventListener(el === tplSelect ? 'change' : 'input', updatePreview);
    });
    updatePreview();

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildLetter());
        noticeEl.textContent = 'Letter copied to clipboard!';
      } catch {
        noticeEl.textContent = 'Select the letter text and press Ctrl+C to copy.';
      }
      noticeEl.style.display = 'block';
      setTimeout(() => (noticeEl.style.display = 'none'), 3500);
    });

    downloadBtn.addEventListener('click', () => {
      const blob = new Blob([buildLetter()], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `terrawatch-${tplSelect.value}-letter.txt`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Interactive Audit Checklist (saved in localStorage)
  const items = [
    'Take clear wide and close-up photos (with date/time enabled on your phone)',
    'Capture GPS pin or nearest highway marker / forest block name',
    'Check if an EIA notice or contractor signboard is displayed on site',
    'Document affected rivers, drainage culverts, farmland, or mature trees',
    'Note whether residents report receiving public participation notice',
    'Submit to TerraWatch Report page AND the relevant agency hotline/email'
  ];

  const listEl = document.getElementById('auditChecklist');
  const countEl = document.getElementById('checklistProgress');
  const resetBtn = document.getElementById('resetChecklistBtn');
  let checked = new Set(JSON.parse(localStorage.getItem('tw_checklist') || '[]'));

  function renderChecklist() {
    if (!listEl) return;
    listEl.innerHTML = '';
    items.forEach((text, i) => {
      const isDone = checked.has(i);
      const label = document.createElement('label');
      label.className = `check-item ${isDone ? 'done' : ''}`;
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isDone;
      cb.addEventListener('change', () => {
        if (cb.checked) checked.add(i); else checked.delete(i);
        localStorage.setItem('tw_checklist', JSON.stringify([...checked]));
        renderChecklist();
      });
      const span = document.createElement('span');
      span.textContent = text;
      label.append(cb, span);
      listEl.appendChild(label);
    });
    if (countEl) countEl.textContent = `${checked.size} of ${items.length} completed`;
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      checked.clear();
      localStorage.removeItem('tw_checklist');
      renderChecklist();
    });
  }
  renderChecklist();
})();
