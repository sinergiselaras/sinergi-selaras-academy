/* =====================================================================
   classes.js — membaca assets/data/classes-data.js dan menampilkan kartu kelas
   Anda TIDAK perlu mengubah file ini untuk menambah/mengubah kelas.
   Ubah data di assets/data/classes-data.js.

   Cara kerja singkat:
   - Setiap kelas diperiksa satu per satu. Kelas yang datanya salah dilewati
     (dengan pesan di Console), kelas lain tetap tampil.
   - Bagian yang kosong disembunyikan atau memakai teks netral.
   - Tombol menyesuaikan status kelas (lihat classes-data.js).
   ===================================================================== */
(function () {
  'use strict';
  var host = window.location.hostname || '';
  var API = window.SSA_API_BASE || ((host.indexOf('feature-webinar-landing-page') >= 0 || host.indexOf('staging') >= 0) ? 'https://ssa-backend-staging-staging.up.railway.app' : 'https://ssa-backend-production-acabdd0d.up.railway.app');
  var S = window.SSA_SITE || {};
  var SSA = (window.SSA = window.SSA || {});
  var esc = SSA.esc || function (s) { return String(s == null ? '' : s); };
  var icon = SSA.icon || function () { return ''; };

  var MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var DASH = '\u2013';
  var STATUS = {
    'segera-hadir': { label: 'Segera Hadir', cls: 'badge--soon', rank: 1 },
    'dibuka':       { label: 'Pendaftaran Dibuka', cls: 'badge--open', rank: 0 },
    'ditutup':      { label: 'Pendaftaran Ditutup', cls: 'badge--closed', rank: 2 }
  };

  function warn(msg, item) {
    if (window.console && console.warn) console.warn('[SSA kelas] ' + msg, item || '');
  }
  /* Teks bersih; kata "placeholder" dianggap kosong */
  function text(v) {
    if (v == null) return '';
    var s = String(v).trim();
    return /placeholder/i.test(s) ? '' : s;
  }
  function parseDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text(v));
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3];
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return { y: y, m: mo, d: d, key: y * 10000 + mo * 100 + d };
  }
  function formatRange(a, b) {
    if (!a) return '';
    if (!b || b.key <= a.key) return a.d + ' ' + MONTHS[a.m - 1] + ' ' + a.y;
    if (a.y === b.y && a.m === b.m) return a.d + DASH + b.d + ' ' + MONTHS[a.m - 1] + ' ' + a.y;
    if (a.y === b.y) return a.d + ' ' + MONTHS[a.m - 1] + ' ' + DASH + ' ' + b.d + ' ' + MONTHS[b.m - 1] + ' ' + a.y;
    return a.d + ' ' + MONTHS[a.m - 1] + ' ' + a.y + ' ' + DASH + ' ' + b.d + ' ' + MONTHS[b.m - 1] + ' ' + b.y;
  }

  function normalize(item, index) {
    try {
      if (!item || typeof item !== 'object') throw new Error('bukan data kelas yang valid');
      var slug = text(item.slug), title = text(item.title);
      if (!slug || !title) { warn('Kelas #' + (index + 1) + ' dilewati: slug dan title wajib diisi.', item); return null; }
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) { warn('Kelas "' + title + '": slug sebaiknya huruf kecil, angka, dan tanda hubung saja.', slug); }
      if (item.visible === false) return null;

      var status = text(item.status);
      if (!STATUS[status]) {
        if (status) warn('Kelas "' + title + '": status "' + status + '" tidak dikenal. Dianggap "segera-hadir".');
        status = 'segera-hadir';
      }
      var url = text(item.registrationUrl);
      if (url && !/^https?:\/\//i.test(url)) { warn('Kelas "' + title + '": registrationUrl harus diawali https://', url); url = ''; }
      if (status === 'dibuka' && !url) warn('Kelas "' + title + '": status "dibuka" tetapi registrationUrl kosong. Tombol dialihkan ke WhatsApp.');

      var desc = item.description;
      if (typeof desc === 'string') desc = [desc];
      if (!Array.isArray(desc)) desc = [];
      desc = desc.map(text).filter(Boolean);

      var start = parseDate(item.startDate), end = parseDate(item.endDate);
      if (text(item.startDate) && !start) warn('Kelas "' + title + '": startDate harus berformat 2026-12-03.', item.startDate);

      var venue = text(item.venue), city = text(item.city);
      return {
        slug: slug, title: title, status: status,
        summary: text(item.summary), description: desc, category: text(item.category),
        poster: text(item.poster), posterAlt: text(item.posterAlt),
        start: start, end: end, dateText: formatRange(start, end), timeText: text(item.timeText),
        location: [venue, city].filter(Boolean).join(', '), mode: text(item.mode),
        price: text(item.price), priceNote: text(item.priceNote),
        registrationUrl: url, featured: item.featured === true,
        hasLandingPage: item.hasLandingPage === true,
        landingPage: item.landingPage || item.landing_page || {},
        programType: text(item.programType || item.program_type),
        trainerPhoto: text(item.trainerPhoto || item.trainer_photo_url),
        whatsappMessage: text(item.whatsappMessage), order: index
      };
    } catch (e) {
      warn('Kelas #' + (index + 1) + ' dilewati karena ada kesalahan penulisan data.', e && e.message);
      return null;
    }
  }

  function loadAll() {
    var raw = window.SSA_CLASSES;
    if (!Array.isArray(raw)) { warn('SSA_CLASSES tidak ditemukan atau bukan daftar. Periksa assets/data/classes-data.js'); return []; }
    var seen = {}, out = [];
    raw.forEach(function (item, i) {
      var c = normalize(item, i);
      if (!c) return;
      if (seen[c.slug]) { warn('Slug "' + c.slug + '" dipakai dua kali. Kelas kedua dilewati.'); return; }
      seen[c.slug] = true; out.push(c);
    });
    out.sort(function (a, b) {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (STATUS[a.status].rank !== STATUS[b.status].rank) return STATUS[a.status].rank - STATUS[b.status].rank;
      var ak = a.start ? a.start.key : 99999999, bk = b.start ? b.start.key : 99999999;
      if (ak !== bk) return ak - bk;
      return a.order - b.order;
    });
    return out;
  }

  function waHref(c) {
    return SSA.waLink ? SSA.waLink('kelas', { title: c.title }, c.whatsappMessage) : 'https://wa.me/' + ((S.whatsapp && S.whatsapp.number) || '');
  }

  function waButton(c, label, cls) {
    return '<a class="btn ' + cls + '" href="' + esc(waHref(c)) + '" target="_blank" rel="noopener noreferrer" data-wa="kelas" data-wa-title="' + esc(c.title) + '"' +
      (c.whatsappMessage ? ' data-wa-message="' + esc(c.whatsappMessage) + '"' : '') + '>' + icon('wa', 'icon--fill') + esc(label) + '</a>';
  }

  function actions(c, noDetail) {
    var h = '';
    if (c.status === 'dibuka') {
      h += waButton(c, 'Tanya via WhatsApp', 'btn--outline');
      if (!c.hasLandingPage && c.registrationUrl) h += '<a class="btn btn--primary" href="' + esc(c.registrationUrl) + '" target="_blank" rel="noopener noreferrer" data-register>Daftar via Form</a>';
    } else if (c.status === 'ditutup') {
      h += '<span class="btn btn--disabled" aria-disabled="true">Pendaftaran Ditutup</span>';
      h += waButton(c, 'Tanya Jadwal Berikutnya', 'btn--outline');
    } else {
      h += waButton(c, 'Tanya via WhatsApp', 'btn--outline');
    }
    if (c.hasLandingPage && !noDetail) {
      var detailUrl = c.programType ? '/programs/?slug=' + encodeURIComponent(c.slug) : '/programs/' + esc(c.slug) + '/';
      h += '<a class="btn btn--primary" href="' + detailUrl + '">Lihat Kelas</a>';
    }
    return h;
  }

  function jakartaTodayKey() {
    var parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()), map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    return map.year + '-' + map.month + '-' + map.day;
  }
  function validPromoDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return false;
    var d = new Date(value + 'T00:00:00');
    return !Number.isNaN(d.getTime()) && d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0') === value;
  }
  function promoIsActive(normal, promo, name, start, end, forever) {
    var amount = function (v) { var n = String(v || '').replace(/[^0-9]/g, ''); return n ? Number(n) : 0; };
    var promoAmount = amount(promo), normalAmount = amount(normal);
    if (!name || !promoAmount || (normalAmount && promoAmount >= normalAmount)) return false;
    if (forever === true || String(forever).toLowerCase() === 'true') return true;
    if ((start && !validPromoDate(start)) || (end && !validPromoDate(end))) return false;
    if (start && end && start > end) return false;
    var today = jakartaTodayKey();
    return (!start || today >= start) && (!end || today <= end);
  }
  function cardPrice(c) {
    var lp = c.landingPage || {}, normal = lp.normal_price || '', promo = lp.promo_price || '', fallback = normal || c.price || '';
    var active = promoIsActive(normal, promo, lp.promo_name, lp.promo_start_date, lp.promo_end_date, lp.promo_forever);
    function money(value) { var s = text(value); return /^rp\s*/i.test(s) ? s : (s ? 'Rp ' + s : ''); }
    if (active) return '<span class="class-card__promo-name">' + esc(lp.promo_name) + '</span>' + (normal ? '<del>' + esc(money(normal)) + '</del>' : '') + '<strong>' + esc(money(promo)) + '</strong>';
    return fallback ? '<strong>' + esc(money(fallback)) + '</strong>' : 'Hubungi kami untuk informasi harga';
  }

  function card(c, hl) {
    hl = hl || 3;
    var st = STATUS[c.status];
    var media = c.poster
      ? '<img src="' + esc(c.poster) + '" alt="' + esc(c.posterAlt || ('Poster kelas ' + c.title)) + '" width="800" height="1000" loading="lazy" decoding="async">'
      : '<div class="poster-fallback" role="img" aria-label="Poster belum tersedia"><img src="/assets/img/brand/logo-ssa.png" width="134" height="44" alt="" loading="lazy"></div>';
    var meta = '';
    var dateFallback = c.status === 'ditutup' ? 'Jadwal tidak dicantumkan' : 'Tanggal akan diumumkan';
    meta += '<li>' + icon('calendar') + '<span>' + esc(c.dateText || dateFallback) + (c.timeText ? ', ' + esc(c.timeText) : '') + '</span></li>';
    var loc = c.location + (c.mode ? (c.location ? ' (' : '') + c.mode + (c.location ? ')' : '') : '');
    if (loc) meta += '<li>' + icon('pin') + '<span>' + esc(loc) + '</span></li>';
    meta += '<li class="class-card__price">' + icon('tag') + '<span>' + cardPrice(c) + (c.priceNote ? '<small>' + esc(c.priceNote) + '</small>' : '') + '</span></li>';
    return '<article class="class-card class-card--' + c.status + '">' +
      '<div class="class-card__media">' + media + '</div>' +
      '<div class="class-card__body">' +
        '<span class="badge ' + st.cls + '">' + st.label + '</span>' +
        '<h' + hl + ' class="class-card__title">' + esc(c.title) + '</h' + hl + '>' +
        (c.summary ? '<p class="class-card__summary">' + esc(c.summary) + '</p>' : '') +
        '<ul class="class-card__meta">' + meta + '</ul>' +
        '<div class="class-card__actions">' + actions(c) + '</div>' +
      '</div></article>';
  }

  function renderInto(box, list) {
    if (!list.length) { box.classList.add('is-ready'); return; }   /* biarkan kartu "segera diumumkan" bawaan HTML */
    if (box.getAttribute('data-group') === 'status') {
      /* Dikelompokkan: Pendaftaran Dibuka, Segera Hadir, Pendaftaran Ditutup */
      var html = '';
      ['dibuka', 'segera-hadir', 'ditutup'].forEach(function (key) {
        var part = list.filter(function (c) { return c.status === key; });
        if (!part.length) return;
        html += '<div class="classes__group"><h3 class="classes__group-title">' + STATUS[key].label + '</h3>' +
          '<div class="classes__grid">' + part.map(function (c) { return card(c, 4); }).join('') + '</div></div>';
      });
      box.innerHTML = html;
    } else {
      box.innerHTML = '<div class="classes__grid">' + list.map(function (c) { return card(c); }).join('') + '</div>';
    }
    box.classList.add('is-ready');
    if (SSA.upgradeWaLinks) SSA.upgradeWaLinks(box);
  }

  var all = loadAll();
  function isWebinar(item) {
    var type = text(item && (item.programType || item.program_type)).toLowerCase();
    var slug = text(item && item.slug);
    var title = text(item && item.title);
    return type === 'webinar' || /^webinar(?:-|$)/i.test(slug) || /^webinar(?:\\b|\\s|:|-)/i.test(title);
  }
  var boxes = document.querySelectorAll('[data-classes]');
  var requestedType = (boxes[0] && boxes[0].getAttribute('data-program-type')) || 'Public Class';
  var initial = requestedType === 'Webinar' ? [] : all.filter(function (item) { return !isWebinar(item); });
  SSA.classes = {
    all: initial,
    find: function (slug) { for (var i = 0; i < initial.length; i++) if (initial[i].slug === slug) return initial[i]; return null; },
    card: card, actions: actions, STATUS: STATUS, formatRange: formatRange
  };
  function renderAll(list) {
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var limit = parseInt(box.getAttribute('data-limit'), 10);
      var hideClosed = box.getAttribute('data-hide-closed') === 'true';
      var visible = list.filter(function (c) { return !(hideClosed && c.status === 'ditutup'); });
      if (limit > 0) visible = visible.slice(0, limit);
      renderInto(box, visible);
    }
  }

  renderAll(initial);

  // Ambil program yang sudah dipublikasikan dari Portal SSA.
  // Data lokal Public Class tetap menjadi fallback jika API tidak tersedia.
  Promise.all([
    fetch(API+'/public/programs?program_type=' + encodeURIComponent(requestedType), { method: 'GET' }).then(function (response) { if (!response.ok) throw new Error('Portal API returned ' + response.status); return response.json(); }),
    fetch(API+'/public/programs/catalog-state?slugs=' + encodeURIComponent(all.map(function (item) { return item.slug; }).join(',')), { method: 'GET' }).then(function (response) { if (!response.ok) throw new Error('Portal catalog state unavailable'); return response.json(); }).catch(function () { return []; })
  ])
    .then(function (results) {
      var items = Array.isArray(results[0]) ? results[0] : [];
      var managed = Array.isArray(results[1]) ? results[1] : [];
      var remote = items.map(function (item, index) {
        var poster = item.poster_url
          ? (item.poster_url.charAt(0) === '/' ? API + item.poster_url : item.poster_url)
          : '';
        return normalize({
          slug: item.slug || ('kelas-ssa-' + item.id),
          title: item.title,
          status: item.registration_status || 'segera-hadir',
          summary: (item.landing_page && item.landing_page.summary) || item.description || '',
          description: item.description || '',
          category: item.program_type === 'Webinar' ? 'webinar' : 'kelas-publik',
          poster: poster,
          posterAlt: 'Poster ' + item.title,
          startDate: item.start_date || '',
          endDate: item.end_date || '',
          venue: item.venue || '',
          city: '',
          price: item.price || '',
          registrationUrl: item.registration_url || '',
          visible: true,
          featured: false,
          hasLandingPage: true,
          programType: item.program_type || requestedType,
          landingPage: item.landing_page || {},
          trainerPhoto: item.trainer_photo_url || ''
        }, initial.length + index);
      }).filter(Boolean);
      var slugs = {}, managedSlugs = {};
      remote.forEach(function (item) { slugs[item.slug] = true; });
      managed.forEach(function (item) { if (item && item.slug) managedSlugs[item.slug] = true; });
      var combined = (requestedType === 'Webinar' ? [] : initial.filter(function (item) { return !managedSlugs[item.slug] && !slugs[item.slug]; })).concat(remote);
      SSA.classes.all = combined;
      SSA.classes.find = function (slug) {
        for (var i = 0; i < combined.length; i++) if (combined[i].slug === slug) return combined[i];
        return null;
      };
      renderAll(combined);
    })
    .catch(function (error) {
      if (window.console && console.info) console.info('[SSA kelas] Portal belum mengirim kelas publik; daftar lokal tetap digunakan.', error.message);
    });
})();
