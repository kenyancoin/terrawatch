(function () {
  const sw = {
    'Home': 'Nyumbani',
    'Focus Areas': 'Maeneo Makuu',
    'Projects': 'Miradi',
    'Campaigns': 'Kampeni',
    'Resources': 'Rasilimali',
    'Report': 'Ripoti',
    'Join Movement': 'Jiunge Nasi',
    'Community Conservancy & Public Accountability': 'Uhifadhi wa Jamii na Uwajibikaji wa Umma',
    'Protecting Forests. Building Smarter Roads & Infrastructure.': 'Kulinda Misitu. Kujenga Barabara na Miundombinu Bora.',
    "Development and nature don't have to be enemies. We unite citizens, planners, and conservationists to defend forest ecosystems, champion resilient eco-friendly roads, and hold public infrastructure projects accountable.":
      'Maendeleo na mazingira si maadui. Tunawaunganisha wananchi, wapangaji na wahifadhi kulinda misitu, kutetea barabara imara rafiki wa mazingira, na kusimamia uwajibikaji wa miradi ya umma.',
    'Report an Issue': 'Ripoti Tatizo',
    'Track Projects': 'Fuatilia Miradi',
    'Trees protected & replanted': 'Miti iliyolindwa na kupandwa',
    'Road corridors audited': 'Barabara zilizokaguliwa',
    'Community alerts logged': 'Taarifa za jamii zilizorekodiwa',
    'Active policy proposals': 'Mapendekezo ya sera yanayoendelea',
    'Explore Our Services': 'Huduma Zetu',
    'From the Ground in Kenya': 'Kutoka Nyanjani Kenya',
    'Project Audits': 'Ukaguzi wa Miradi',
    'Active Campaigns': 'Kampeni Zinazoendelea',
    'Issue Map & Reports': 'Ramani na Ripoti',
    'Join & Volunteer': 'Jiunge na Kujitolea',
    'View Focus Areas →': 'Tazama Maeneo Makuu →',
    'Open Project Tracker →': 'Fungua Ufuatiliaji →',
    'Browse Campaigns →': 'Tazama Kampeni →',
    'Report an Issue →': 'Ripoti Tatizo →',
    'Get Involved →': 'Shiriki Nasi →',
    'Our Advocacy Pillars': 'Nguzo Zetu za Utetezi',
    'What We Advocate For': 'Tunachotetea',
    'Forests & Biodiversity': 'Misitu na Bioanuwai',
    'Responsible Roads & Mobility': 'Barabara Bora na Usafiri',
    'Sustainable Infrastructure': 'Miundombinu Endelevu',
    'Water, Waste & Land Stewardship': 'Maji, Taka na Utunzaji Ardhi',
    'Public Accountability & EIA Audits': 'Uwajibikaji wa Umma na Ukaguzi wa EIA',
    'Infrastructure & Road Audit Tracker': 'Ufuatiliaji wa Miradi na Barabara',
    'Projects Tracked': 'Miradi Inayofuatiliwa',
    'EIA Approved': 'EIA Imeidhinishwa',
    'Under Review / Flagged': 'Inakaguliwa / Imewekwa Alama',
    'Audit Notes': 'Maoni ya Ukaguzi',
    'Add a Project to Track': 'Ongeza Mradi wa Kufuatilia',
    'Add Project to Tracker': 'Ongeza Mradi',
    'Public Petitions & Policy Pushes': 'Maombi ya Umma na Sera',
    'Active Advocacy Campaigns': 'Kampeni Zinazoendelea',
    'All Causes': 'Sababu Zote',
    'Forests': 'Misitu',
    'Roads': 'Barabara',
    'Infrastructure': 'Miundombinu',
    'Water & Waste': 'Maji na Taka',
    'Know Your Rights • Take Action': 'Jua Haki Zako • Chukua Hatua',
    'Citizen Action & Rights Hub': 'Haki na Hatua za Wananchi',
    'Your Environmental Rights in Kenya': 'Haki Zako za Mazingira Kenya',
    'Official Letter & Petition Generator': 'Mtengenezaji wa Barua na Maombi',
    'Live Draft Preview': 'Hakiki ya Barua',
    'Copy Letter': 'Nakili Barua',
    'Download .txt': 'Pakua .txt',
    'Field Audit Checklist': 'Orodha ya Ukaguzi wa Nyanjani',
    'Reset Checklist': 'Anza Upya Orodha',
    'Independent Escalation Channels': 'Njia Huru za Rufaa na Malalamiko',
    'Official Kenya Reporting Directory': 'Namba Rasmi za Kuripoti Kenya',
    'Community Issue Tracker': 'Ufuatiliaji wa Matatizo ya Jamii',
    'Report an Environmental or Infrastructure Issue': 'Ripoti Tatizo la Mazingira au Miundombinu',
    'Live Kenya Issue Map': 'Ramani ya Matatizo Kenya',
    'Reset View': 'Rudisha Ramani',
    'Submit an Observation': 'Tuma Taarifa',
    'Log Community Report & Pin': 'Hifadhi Ripoti na Pini',
    'Get Involved': 'Shiriki Nasi',
    'Join the Movement': 'Jiunge na Harakati',
    'Volunteer Signup': 'Usajili wa Kujitolea',
    'Sign Up to Volunteer': 'Jisajili Kujitolea',
    'Upcoming Community Actions': 'Shughuli Zijazo za Jamii',
    'Reach Out Directly': 'Wasiliana Moja kwa Moja',
    'Monthly Advocacy Briefing': 'Jarida la Kila Mwezi',
    'Subscribe': 'Jisajili',
    'Spread the Word': 'Sambaza Ujumbe',
    'Share this page with your community WhatsApp groups, youth forums, and local leaders.':
      'Shiriki ukurasa huu katika vikundi vya WhatsApp vya jamii, vijana na viongozi wa eneo lako.',
    'Pages': 'Kurasa',
    'Contact': 'Wasiliana'
  };

  const nav = document.getElementById('navLinks');
  let enBtn = null;
  let swBtn = null;

  if (nav && !nav.querySelector('.lang-toggle')) {
    const wrap = document.createElement('div');
    wrap.className = 'lang-toggle';
    wrap.setAttribute('aria-label', 'Language switch');
    enBtn = document.createElement('button');
    enBtn.type = 'button'; enBtn.className = 'lang-btn'; enBtn.textContent = 'EN';
    swBtn = document.createElement('button');
    swBtn.type = 'button'; swBtn.className = 'lang-btn'; swBtn.textContent = 'SW';
    wrap.append(enBtn, swBtn);
    nav.appendChild(wrap);
  }

  const selector = 'a, button, h1, h2, h3, h4, p, span';

  function applyLang(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem('tw_lang', lang);

    if (enBtn && swBtn) {
      enBtn.classList.toggle('active', lang === 'en');
      swBtn.classList.toggle('active', lang === 'sw');
    }

    document.querySelectorAll(selector).forEach(el => {
      if (el.closest('.lang-toggle') || el.children.length > 0) return;
      const current = el.textContent.trim();
      if (!current) return;

      if (!el.dataset.enText) {
        if (sw[current]) el.dataset.enText = current;
        else return;
      }

      const enText = el.dataset.enText;
      el.textContent = lang === 'sw' ? (sw[enText] || enText) : enText;
    });
  }

  if (enBtn && swBtn) {
    enBtn.addEventListener('click', () => applyLang('en'));
    swBtn.addEventListener('click', () => applyLang('sw'));
  }

  const saved = localStorage.getItem('tw_lang') || 'en';
  // Run after share.js injects the bottom share bar
  setTimeout(() => applyLang(saved), 0);
})();
