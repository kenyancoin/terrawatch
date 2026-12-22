(function () {
  const getLiveUrl = () => /^https?:/.test(location.href) ? location.href : '';

  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'tw-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied! Ready to paste in WhatsApp or email.');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Copied! Ready to share.');
    }
  }

  function makeBtn(label, cls, href, onClick) {
    const el = document.createElement(href ? 'a' : 'button');
    el.className = `share-btn ${cls}`;
    el.textContent = label;
    if (href) {
      el.href = href;
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.type = 'button';
    }
    el.addEventListener('click', e => {
      e.stopPropagation();
      if (onClick) onClick(e);
    });
    return el;
  }

  function buildShareRow(message, compact) {
    const url = getLiveUrl();
    const fullMsg = url ? `${message}\n${url}` : `${message}\n— TerraWatch Conservancy Advocacy`;

    const row = document.createElement('div');
    row.className = compact ? 'card-share-row' : 'share-btn-group';
    if (compact) {
      const lbl = document.createElement('span');
      lbl.className = 'card-share-label';
      lbl.textContent = 'Share:';
      row.appendChild(lbl);
    }

    row.appendChild(makeBtn('WhatsApp', 'share-wa', `https://wa.me/?text=${encodeURIComponent(fullMsg)}`));
    row.appendChild(makeBtn('X', 'share-x', `https://twitter.com/intent/tweet?text=${encodeURIComponent(fullMsg)}`));

    if (!compact && url) {
      row.appendChild(makeBtn('Facebook', 'share-fb', `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`));
    }

    if (!compact && navigator.share) {
      row.appendChild(makeBtn('Share…', 'share-native', null, () => {
        navigator.share({ title: document.title, text: message, url: url || undefined }).catch(() => {});
      }));
    }

    row.appendChild(makeBtn('Copy', 'share-copy', null, () => copyText(fullMsg)));
    return row;
  }

  // Page-level share strip right above the footer
  const footer = document.querySelector('footer');
  if (footer && !document.querySelector('.share-bar-section')) {
    const pageTitle = (document.querySelector('h1')?.textContent || document.title).trim();
    const section = document.createElement('section');
    section.className = 'share-bar-section';
    section.innerHTML = `
      <div class="container">
        <div class="share-strip">
          <div>
            <h3>Spread the Word</h3>
            <p>Share this page with your community WhatsApp groups, youth forums, and local leaders.</p>
          </div>
        </div>
      </div>
    `;
    section.querySelector('.share-strip').appendChild(
      buildShareRow(`🌿 ${pageTitle} — Protecting forests, smarter roads & accountable infrastructure in Kenya.`, false)
    );
    footer.parentNode.insertBefore(section, footer);
  }

  // Auto-attach share buttons to dynamic cards
  function enhanceCards(containerId, cardSelector, getMessage) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const attach = () => {
      container.querySelectorAll(cardSelector).forEach(card => {
        if (card.querySelector('.card-share-row')) return;
        const msg = getMessage(card);
        if (!msg) return;
        const target = card.querySelector('.media-body') || card;
        target.appendChild(buildShareRow(msg, true));
      });
    };

    attach();
    new MutationObserver(attach).observe(container, { childList: true });
  }

  enhanceCards('campaignsGrid', '.campaign-card', card => {
    const t = card.querySelector('h3')?.textContent?.trim();
    const d = card.querySelector('p')?.textContent?.trim();
    return t ? `📣 Campaign: ${t} — ${d || 'Join us on TerraWatch.'}` : '';
  });

  enhanceCards('projectsGrid', '.project-card', card => {
    const t = card.querySelector('h3')?.textContent?.trim();
    const loc = card.querySelector('.location-pill')?.textContent?.trim() || '';
    const st = card.querySelector('.status-pill-top')?.textContent?.trim() || '';
    return t ? `🏗️ Project Audit: ${t} (${loc} | ${st}) — Tracked on TerraWatch.` : '';
  });

  enhanceCards('reportsFeed', '.report-item', card => {
    const meta = card.querySelector('.report-meta span')?.textContent?.trim() || 'Alert';
    const t = card.querySelector('h4')?.textContent?.trim();
    const loc = card.querySelectorAll('p')[0]?.textContent?.trim() || '';
    return t ? `⚠️ ${meta}: ${t} (${loc}) — Logged via TerraWatch.` : '';
  });
})();
