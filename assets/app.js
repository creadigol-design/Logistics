/* ============================================================
   NCN Express Parcels — shared front-end behaviour
   ============================================================ */
(function () {
  'use strict';

  /* Mark JS active immediately so reveal hidden-states only apply with JS running */
  document.documentElement.classList.add('js');

  /* ---------------- Bilingual engine (EN default / CY) ----------------
     Mark translatable nodes with data-i18n="key" (text) or
     data-i18n-ph="key" (placeholder). English is the in-DOM default. */
  var CY = {
    /* nav + global */
    'nav.home': 'Hafan',
    'nav.services': 'Gwasanaethau',
    'nav.about': 'Amdanom Ni',
    'nav.portal': 'Porth Cwsmeriaid',
    'nav.contact': 'Cysylltu',
    'cta.track': 'Olrhain Llwyth',
    'cta.quote': 'Cael Dyfynbris',
    'cta.login': 'Mewngofnodi',
    'cta.talk': 'Siaradwch â ni',
    'cta.explore': 'Archwilio gwasanaethau',
    'cta.allservices': 'Pob gwasanaeth',
    'cta.openportal': 'Agor y Porth',
    'cta.getquote': 'Cael dyfynbris wedi’i deilwra',

    /* hero */
    'hero.eyebrow': 'Bangor · Porth Caergybi · Coridor yr A55',
    'hero.h1a': 'Logisteg Cyflym.',
    'hero.h1b': 'Wedi’i wreiddio yng Ngogledd Cymru, wedi’i gysylltu’n fyd-eang.',
    'hero.sub': 'Symleiddio cadwyni cyflenwi ar hyd coridor yr A55 ac ar draws Môr Iwerddon — gwelededd amser real, dosbarthu asedau clyfar, a chludo nwyddau trawsffiniol wedi’i beiriannu ar gyfer mentrau modern.',
    'widget.track': 'Olrhain Llwyth',
    'widget.rate': 'Gofyn am Bris',
    'widget.trackph': 'Rhowch eich ID olrhain 12 digid…',
    'widget.trackbtn': 'Olrhain Llwyth',
    'widget.origin': 'Cod post tarddiad',
    'widget.dest': 'Cod post cyrchfan',
    'widget.pallets': 'Nifer y paledi',
    'widget.weight': 'Pwysau (kg)',
    'widget.ratebtn': 'Cyfrifo Amcangyfrif',
    'widget.try': 'Rhowch gynnig ar sampl:',

    /* advantage */
    'adv.eyebrow': 'Mantais NCN',
    'adv.h2': 'Pam mae’r cludwyr gorau yn dewis NCN Express Parcels',
    'adv.1t': 'Porth Caergybi',
    'adv.1b': 'Wedi’i leoli’n strategol ym Mangor i reoli coridorau cludo nwyddau llyfn rhwng y DU ac Iwerddon gyda chydlynu tollau di-ffrithiant.',
    'adv.2t': 'Fflyd Brif Goridor yr A55',
    'adv.2b': 'Mynediad uniongyrchol, cyflym i rwydweithiau diwydiannol y DU — gan gysylltu Gogledd Cymru â Manceinion, Lerpwl a chanolfannau cenedlaethol.',
    'adv.3t': 'Tryloywder Digidol 100%',
    'adv.3b': 'Ffarwél i gludo cyfrinachol. Caiff pob milltir, paled a charreg filltir ei wthio’n fyw i’ch dangosfwrdd cwsmer pwrpasol.',

    /* network band */
    'net.eyebrow': 'Y rhwydwaith byw',
    'net.h2': 'Un coridor. Gwelededd llwyr.',
    'net.sub': 'O lanfa Caergybi i ganolfannau diwydiannol y DU — wedi’i fapio, ei fesur a’i fonitro o’n canolfan ddigidol ym Mangor.',
    'net.s1': 'Amser cylchdaith Caergybi → Manceinion',
    'net.s2': 'Uptime gwelededd llwyth',
    'net.s3': 'Lonydd trawsffiniol byw',
    'net.s4': 'Clirio tollau ar gyfartaledd',

    /* services preview */
    'sv.eyebrow': 'Portffolio gwasanaethau',
    'sv.h2': 'Galluoedd cadwyn gyflenwi pen-i-ben',
    'sv.1t': 'Llwyth Llawn & Rhan-lwyth',
    'sv.1b': 'Dosbarthu dibynadwy ar draws y DU ac Ewrop, wedi’i gefnogi gan telemateg amser real.',
    'sv.2t': 'Cludo Môr Iwerddon & Tollau',
    'sv.2b': 'Lonydd trawsffiniol di-ffrithiant drwy Gaergybi gyda desg glirio tollau fewnol.',
    'sv.3t': 'Logisteg 3PL & Warysau',
    'sv.3b': 'Rheoli stoc mewn-pryd gydag olrhain wedi’i yrru gan API a llwybro aml-foddol.',

    /* portal teaser */
    'pt.eyebrow': 'Canolfan reoli',
    'pt.h2': 'Eich cadwyn gyflenwi, mewn un golwg',
    'pt.sub': 'Rheoli llwythi, gofyn am lwybrau archwilio, lawrlwytho maniffestau a thracio cerbydau byw ar fap daearyddol byw.',
    'pt.f1': 'Porth y Cludwr',
    'pt.f2': 'Hyb Rhwydwaith Gyrwyr',
    'pt.f3': 'Dogfennau Integreiddio API',

    /* cta band */
    'end.h2': 'Gadewch i ni optimeiddio pensaernïaeth eich cadwyn gyflenwi',
    'end.sub': 'Siaradwch â pheiriannydd llwybro yn ein swyddfa ranbarthol ym Mangor. Ar gael 24/7, yn ddwyieithog.',

    /* footer */
    'foot.tag': 'Logisteg gyflym wedi’i gwreiddio yng Ngogledd Cymru — yn cysylltu coridor yr A55 a Môr Iwerddon ag economi’r byd.',
    'foot.company': 'Cwmni',
    'foot.platform': 'Platfform',
    'foot.contact': 'Cysylltu',
    'foot.rights': 'Cedwir pob hawl.',
    'foot.lang': 'Yn falch o fod yn ddwyieithog',

    /* trust */
    'trust.bi': 'Yn falch o fod yn ddwyieithog',
    'trust.gdpr': 'Hyb data sofran UK GDPR',

    /* page heros (services/about/portal/contact) */
    'sp.eyebrow': 'Portffolio gwasanaethau',
    'sp.h1': 'Galluoedd logisteg, wedi’u peiriannu o amgylch eich llwybr',
    'ab.eyebrow': 'Amdanom ni',
    'ab.h1': 'Pontio’r bwlch rhwng ymddiriedaeth leol a graddfa fenter',
    'po.eyebrow': 'Canolfan reoli',
    'po.h1': 'Croeso i Ganolfan Reoli NCN',
    'co.eyebrow': 'Cysylltu',
    'co.h1': 'Gadewch i ni optimeiddio eich cadwyn gyflenwi'
  };

  var langButtons = [];
  function applyLang(lang) {
    var isCY = lang === 'cy';
    document.documentElement.setAttribute('lang', isCY ? 'cy' : 'en');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!el.dataset.en) el.dataset.en = el.textContent;
      el.textContent = isCY && CY[key] ? CY[key] : el.dataset.en;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (!el.dataset.enPh) el.dataset.enPh = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', isCY && CY[key] ? CY[key] : el.dataset.enPh);
    });
    langButtons.forEach(function (b) { b.classList.toggle('on', b.dataset.lang === lang); });
    try { localStorage.setItem('gol-lang', lang); } catch (e) {}
  }

  /* ---------------- Header scroll state + light/dark theme spy ----------------
     Switches the header to white text over dark sections and dark text over
     light sections, so the nav is always legible (never white-on-cream). */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var darkZones = Array.prototype.slice.call(
      document.querySelectorAll('.hero, .page-hero, .section.dark, .site-footer')
    );
    var probeY = header.offsetHeight + 8;
    var update = function () {
      header.classList.toggle('solid', window.scrollY > 12);
      var overDark = false;
      for (var i = 0; i < darkZones.length; i++) {
        var r = darkZones[i].getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) { overDark = true; break; }
      }
      header.classList.toggle('on-dark', overDark);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', function () { probeY = header.offsetHeight + 8; update(); }, { passive: true });
  }

  /* ---------------- Mobile nav ---------------- */
  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.querySelector('.nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    var showAll = function () { els.forEach(function (e) { e.classList.add('in'); }); };
    if (!('IntersectionObserver' in window)) { showAll(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    requestAnimationFrame(function () {
      els.forEach(function (e) { io.observe(e); });
    });
    /* safety net: never leave content hidden */
    setTimeout(showAll, 2600);
  }

  /* ---------------- Language init ---------------- */
  function initLang() {
    langButtons = Array.prototype.slice.call(document.querySelectorAll('.lang button'));
    langButtons.forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.dataset.lang); });
    });
    var saved = 'en';
    try { saved = localStorage.getItem('gol-lang') || 'en'; } catch (e) {}
    applyLang(saved);
  }

  /* ---------------- Tracking demo ---------------- */
  var SAMPLE_TRACK = {
    'NCN7K42XQ9PD': {
      service: 'Irish Sea Freight · FTL',
      from: 'Dublin Port, IE', to: 'Manchester RDC, UK',
      eta: 'Today, 17:40', progress: 78,
      events: [
        ['Order booked & manifest cleared', 'Bangor HQ', '08 Jun · 06:12', 'done'],
        ['Collected — curtain-sider NCN-118', 'Dublin Port, IE', '08 Jun · 09:40', 'done'],
        ['HMRC customs clearance confirmed', 'Holyhead Gateway', '08 Jun · 12:05', 'done'],
        ['In transit — A55 arterial corridor', 'Conwy, Wales', '08 Jun · 14:22', 'active'],
        ['Out for delivery', 'Manchester RDC, UK', 'Est. 17:40', 'pending']
      ]
    },
    'NCN3F88MN1KT': {
      service: 'LTL Distribution · 4 pallets',
      from: 'Bangor Depot, UK', to: 'Liverpool, UK',
      eta: 'Tomorrow, 11:15', progress: 35,
      events: [
        ['Order booked & manifest cleared', 'Bangor HQ', '08 Jun · 07:50', 'done'],
        ['Loaded — consolidation line 2', 'Bangor Depot', '08 Jun · 13:10', 'active'],
        ['Scheduled departure', 'A55 corridor', 'Est. 06:00', 'pending'],
        ['Arrival at Liverpool hub', 'Liverpool, UK', 'Est. 11:15', 'pending']
      ]
    }
  };

  function statusMeta(s) {
    if (s === 'done') return { dot: 'ok', label: 'Cleared' };
    if (s === 'active') return { dot: 'go', label: 'Live' };
    return { dot: 'sig', label: 'Scheduled' };
  }

  function initTracking() {
    var form = document.querySelector('[data-track-form]');
    if (!form) return;
    var input = form.querySelector('input');
    var out = document.querySelector('[data-track-result]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var id = (input.value || '').trim().toUpperCase().replace(/\s+/g, '');
      var data = SAMPLE_TRACK[id];
      if (!data) {
        out.innerHTML = '<div class="track-empty">No consignment found for <span class="mono">' +
          (id ? id.replace(/[<>&]/g, '') : '—') +
          '</span>. Try a sample ID below.</div>';
        out.classList.add('show');
        return;
      }
      var rows = data.events.map(function (ev) {
        var m = statusMeta(ev[3]);
        return '<li class="tl-item ' + ev[3] + '">' +
          '<span class="tl-dot dot ' + m.dot + '"></span>' +
          '<div class="tl-body"><div class="tl-top"><strong>' + ev[0] + '</strong>' +
          '<span class="tl-time mono">' + ev[2] + '</span></div>' +
          '<span class="tl-loc mono">' + ev[1] + '</span></div></li>';
      }).join('');
      out.innerHTML =
        '<div class="track-head">' +
          '<div><span class="mono track-id">' + id + '</span>' +
          '<div class="track-route">' + data.from + ' <span class="arr">→</span> ' + data.to + '</div></div>' +
          '<div class="track-eta"><span class="stat-lab" style="margin:0">ETA</span><strong>' + data.eta + '</strong></div>' +
        '</div>' +
        '<div class="track-bar"><span style="width:' + data.progress + '%"></span></div>' +
        '<div class="track-svc mono">' + data.service + '</div>' +
        '<ul class="timeline">' + rows + '</ul>';
      out.classList.add('show');
      out.scrollTop = 0;
    });

    document.querySelectorAll('[data-sample-id]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.dataset.sampleId;
        form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true }));
      });
    });
  }

  /* ---------------- Quote calculator ---------------- */
  function initQuote() {
    var form = document.querySelector('[data-quote-form]');
    if (!form) return;
    var out = document.querySelector('[data-quote-result]');

    function area(pc) {
      pc = (pc || '').toUpperCase().trim();
      if (/^(LL|LL5|LL57)/.test(pc)) return 0;     // home turf
      if (/^(CH|L|M|WA|CW)/.test(pc)) return 1;     // NW England corridor
      if (/^(D0|D1|IE|D2|D)/.test(pc)) return 2;    // Ireland / cross-border
      return 1.4;                                    // wider UK
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var o = fd.get('origin'), d = fd.get('dest');
      var pallets = Math.max(1, parseInt(fd.get('pallets') || '1', 10));
      var weight = Math.max(0, parseFloat(fd.get('weight') || '0'));
      var base = 48;
      var dist = (area(o) + area(d)) * 64 + 40;
      var palletCost = pallets * 26;
      var weightCost = weight * 0.085;
      var crossBorder = (area(o) >= 2 || area(d) >= 2) ? 145 : 0;
      var low = Math.round((base + dist + palletCost + weightCost + crossBorder) * 0.95);
      var high = Math.round((base + dist + palletCost + weightCost + crossBorder) * 1.18);
      var transit = crossBorder ? '36–48 hrs' : (area(o) + area(d) <= 1 ? '12–24 hrs' : '24–36 hrs');
      var lane = crossBorder ? 'Irish Sea · Holyhead Gateway' : 'A55 arterial corridor';

      out.innerHTML =
        '<div class="q-band mono">Indicative estimate · ' + lane + '</div>' +
        '<div class="q-price">£' + low.toLocaleString() + '<span>–£' + high.toLocaleString() + '</span></div>' +
        '<div class="q-meta">' +
          '<div><span class="stat-lab" style="margin:0">Transit</span><strong>' + transit + '</strong></div>' +
          '<div><span class="stat-lab" style="margin:0">Pallets</span><strong>' + pallets + '</strong></div>' +
          '<div><span class="stat-lab" style="margin:0">Billable wt.</span><strong>' + (weight || 0) + ' kg</strong></div>' +
        '</div>' +
        '<p class="q-note">Indicative only. A routing engineer confirms a fixed contract rate within 1 working hour.</p>' +
        '<a class="btn btn-primary btn-lg" href="contact.html" style="width:100%;justify-content:center;margin-top:6px">Lock in this rate <span class="arr">→</span></a>';
      out.classList.add('show');
    });
  }

  /* ---------------- Hero widget tabs ---------------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      var tabs = group.querySelectorAll('[data-tab]');
      var panels = document.querySelectorAll('[data-panel]');
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('on'); });
          t.classList.add('on');
          panels.forEach(function (p) {
            p.classList.toggle('on', p.dataset.panel === t.dataset.tab);
          });
        });
      });
    });
    /* CTAs that should open the widget's Instant Rate tab */
    document.querySelectorAll('[data-rate-cta]').forEach(function (a) {
      a.addEventListener('click', function () {
        var rt = document.querySelector('[data-tab="rate"]');
        if (rt) rt.click();
      });
    });
  }

  /* ---------------- Simple form acknowledgements ---------------- */
  function initForms() {
    var contact = document.querySelector('[data-contact-form]');
    if (contact) {
      contact.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = document.querySelector('[data-contact-ok]');
        if (ok) ok.classList.add('show');
        contact.querySelector('button[type=submit]').textContent = 'Enquiry sent ✓';
      });
    }
    var login = document.querySelector('[data-login-form]');
    if (login) {
      var fillBtn = document.querySelector('[data-demo-fill]');
      if (fillBtn) {
        fillBtn.addEventListener('click', function () {
          login.email.value = 'demo@ncnexpress.com';
          login.password.value = 'ncn-demo';
          login.email.focus();
        });
      }
      login.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = document.querySelector('[data-login-ok]');
        if (ok) ok.classList.add('show');
        login.querySelector('button[type=submit]').textContent = 'Signed in ✓';
        try { localStorage.removeItem('ncn-signedout'); localStorage.setItem('ncn-session', '1'); } catch (_) {}
        setTimeout(function () { window.location.href = 'portal-dashboard.html'; }, 700);
      });
    }

    /* sign-out: clear the mock session and return to the public site */
    Array.prototype.forEach.call(document.querySelectorAll('[data-signout]'), function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        try { localStorage.setItem('ncn-signedout', '1'); localStorage.removeItem('ncn-session'); } catch (_) {}
        window.location.href = 'index.html';
      });
    });
  }

  /* ---------------- Boot ---------------- */
  function safe(fn) { try { fn(); } catch (e) { /* keep page usable */ } }
  function boot() {
    safe(initReveal); safe(initHeader); safe(initMenu); safe(initLang);
    safe(initTabs); safe(initTracking); safe(initQuote); safe(initForms);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
