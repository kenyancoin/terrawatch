(function () {
  // 1. Before & After Comparison Slider (on index.html & focus-areas.html)
  const path = location.pathname.toLowerCase();
  const showSlider = path.endsWith('index.html') || path.endsWith('focus-areas.html') || path.endsWith('/') || path === '';
  const anchor = document.querySelector('.share-bar-section') || document.querySelector('footer');

  if (showSlider && anchor && !document.querySelector('.ba-section')) {
    const comparisons = [
      {
        tab: 'Road Edge vs. Forest Canopy',
        leftLabel: 'Protected Canopy (Aberdare)',
        leftImg: 'https://images.unsplash.com/photo-1786519131930-44062b2b7378?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        rightLabel: 'Open Highway (Kainuk–Lodwar)',
        rightImg: 'https://images.unsplash.com/photo-1657030225489-8544be6bc112?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        note: 'Illustrative Kenyan comparison: drag the golden handle to contrast open transit corridors with protected forest canopy.'
      },
      {
        tab: 'Concrete Transit vs. Green Bypass',
        leftLabel: 'Forest Bypass (Ngong Road)',
        leftImg: 'https://images.unsplash.com/photo-1691515422216-031575edf2e6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        rightLabel: 'Urban Expressway (Westlands)',
        rightImg: 'https://images.unsplash.com/photo-1669127300649-940337f1487e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        note: 'Illustrative Kenyan comparison: how green buffers preserve canopy alongside growing urban infrastructure.'
      }
    ];

    const sec = document.createElement('section');
    sec.className = 'ba-section';
    sec.innerHTML = `
      <div class="container">
        <div class="section-head">
          <h2>Compare the Landscape</h2>
          <p>Slide left and right to compare green conservation buffers against open roads and urban expansion.</p>
        </div>
        <div class="ba-tabs"></div>
        <div class="ba-frame" id="baFrame">
          <img class="ba-img ba-before-img" alt="Comparison base view" />
          <div class="ba-after-wrap" id="baAfterWrap">
            <img class="ba-after-img" alt="Comparison overlay view" />
          </div>
          <span class="ba-label ba-label-left" id="baLeftLbl"></span>
          <span class="ba-label ba-label-right" id="baRightLbl"></span>
          <div class="ba-divider" id="baDivider"><div class="ba-handle">↔</div></div>
          <input type="range" class="ba-range" id="baRange" min="0" max="100" value="50" aria-label="Drag to compare landscapes" />
        </div>
        <p class="ba-note" id="baNote"></p>
      </div>
    `;
    anchor.parentNode.insertBefore(sec, anchor);

    const frame = sec.querySelector('#baFrame');
    const afterWrap = sec.querySelector('#baAfterWrap');
    const afterImg = sec.querySelector('.ba-after-img');
    const beforeImg = sec.querySelector('.ba-before-img');
    const divider = sec.querySelector('#baDivider');
    const range = sec.querySelector('#baRange');
    const leftLbl = sec.querySelector('#baLeftLbl');
    const rightLbl = sec.querySelector('#baRightLbl');
    const noteEl = sec.querySelector('#baNote');
    const tabsEl = sec.querySelector('.ba-tabs');

    function syncAfterWidth() {
      afterImg.style.width = `${frame.offsetWidth}px`;
    }
    function setSplit(val) {
      afterWrap.style.width = `${val}%`;
      divider.style.left = `${val}%`;
    }
    function loadComparison(idx) {
      const c = comparisons[idx];
      beforeImg.src = c.rightImg;
      afterImg.src = c.leftImg;
      leftLbl.textContent = c.leftLabel;
      rightLbl.textContent = c.rightLabel;
      noteEl.textContent = c.note;
      tabsEl.querySelectorAll('.ba-tab').forEach((b, i) => b.classList.toggle('active', i === idx));
      syncAfterWidth();
    }

    comparisons.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ba-tab';
      btn.textContent = c.tab;
      btn.addEventListener('click', () => loadComparison(idx));
      tabsEl.appendChild(btn);
    });

    range.addEventListener('input', () => setSplit(range.value));
    window.addEventListener('resize', syncAfterWidth);
    loadComparison(0);
    setSplit(50);
  }

  // 2. Full-Screen Photo Lightbox (works on every page)
  const lb = document.createElement('div');
  lb.className = 'tw-lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = `
    <button type="button" class="lb-btn lb-close" aria-label="Close">×</button>
    <button type="button" class="lb-btn lb-prev" aria-label="Previous">‹</button>
    <div class="lb-inner">
      <img class="lb-img" src="" alt="" />
      <div class="lb-caption"></div>
    </div>
    <button type="button" class="lb-btn lb-next" aria-label="Next">›</button>
  `;
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('.lb-img');
  const lbCap = lb.querySelector('.lb-caption');
  let galleryImgs = [];
  let currentIdx = 0;

  function getZoomableImages() {
    return Array.from(document.querySelectorAll(
      '.gallery-item img, .pillar-photo img, .campaign-card .card-media img, .project-card .card-media img, .report-photo'
    )).filter(img => !img.closest('.service-link-card'));
  }

  function showAt(idx) {
    if (!galleryImgs.length) return;
    currentIdx = (idx + galleryImgs.length) % galleryImgs.length;
    const img = galleryImgs[currentIdx];
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || 'Landscape photo';
    const figCap = img.closest('figure')?.querySelector('strong')?.textContent;
    lbCap.textContent = figCap || img.alt || 'TerraWatch Field Photo';
    const multi = galleryImgs.length > 1;
    lb.querySelector('.lb-prev').style.display = multi ? 'grid' : 'none';
    lb.querySelector('.lb-next').style.display = multi ? 'grid' : 'none';
  }

  function openLightbox(img) {
    galleryImgs = getZoomableImages();
    const idx = galleryImgs.indexOf(img);
    if (idx === -1) return;
    showAt(idx);
    lb.classList.add('open');
  }

  const closeLb = () => lb.classList.remove('open');
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.lb-prev').addEventListener('click', () => showAt(currentIdx - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => showAt(currentIdx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showAt(currentIdx - 1);
    if (e.key === 'ArrowRight') showAt(currentIdx + 1);
  });

  function wireImages() {
    getZoomableImages().forEach(img => {
      if (img.dataset.lbWired) return;
      img.dataset.lbWired = '1';
      img.classList.add('lightbox-zoomable');
      img.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(img);
      });
    });
  }

  wireImages();
  new MutationObserver(wireImages).observe(document.body, { childList: true, subtree: true });
})();
