/* Dynamic SSA program landing page. Content is read from the published Portal API. */
(function () {
  'use strict';
  var host = window.location.hostname || '';
  var API = window.SSA_API_BASE || ((host.indexOf('feature-webinar-landing-page') >= 0 || host.indexOf('staging') >= 0) ? 'https://ssa-backend-staging-staging.up.railway.app' : 'https://ssa-backend-production-acabdd0d.up.railway.app');
  var SSA = window.SSA || {};
  var root = document.querySelector('[data-program-root]');
  if (!root) return;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function text(value) { return String(value == null ? '' : value).trim(); }
  function list(value) {
    if (Array.isArray(value)) return value.map(text).filter(Boolean);
    return text(value).split(/\r?\n/).map(function (x) { return x.replace(/^[-•*]\s*/, '').trim(); }).filter(Boolean);
  }
  function dateLabel(value) {
    if (!value) return '';
    var d = new Date(String(value).slice(0, 10) + 'T12:00:00');
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('id-ID', {day:'numeric', month:'long', year:'numeric'});
  }
  function rangeLabel(a, b) {
    var start = dateLabel(a), end = dateLabel(b);
    return !start ? '' : (!end || a === b ? start : start + ' – ' + end);
  }
  function publicAsset(path) {
    if (!path) return '';
    return /^https?:\/\//i.test(path) ? path : API + path;
  }
  function formEmbed(url) {
    if (!url) return '';
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'embedded=true';
  }
  function accordion(title, body) {
    if (!body) return '';
    return '<details class="landing-accordion"><summary>' + esc(title) + '</summary><div class="landing-accordion__body">' + body + '</div></details>';
  }
  function paragraphs(value) {
    return list(value).map(function (line) { return '<p>' + esc(line) + '</p>'; }).join('');
  }
  function bullets(value) {
    var items = list(value);
    return items.length ? '<ul>' + items.map(function (line) { return '<li>' + esc(line) + '</li>'; }).join('') + '</ul>' : '';
  }
  function statusLabel(status) {
    if (status === 'dibuka') return 'Pendaftaran Dibuka';
    if (status === 'ditutup') return 'Pendaftaran Ditutup';
    return 'Segera Hadir';
  }
  function numericPrice(value) {
    var digits = String(value == null ? '' : value).replace(/[^0-9]/g, '');
    return digits ? Number(digits) : 0;
  }
  function priceText(value) {
    var raw = text(value);
    if (!raw) return '';
    return /^rp\s*/i.test(raw) ? raw : 'Rp ' + raw;
  }
  function jakartaToday() {
    var parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    return map.year + '-' + map.month + '-' + map.day;
  }
  function validIsoDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return false;
    var d = new Date(value + 'T00:00:00');
    return !Number.isNaN(d.getTime()) && d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0') === value;
  }
  function promoIsActive(normal, promo, name, start, end, forever) {
    var promoAmount = numericPrice(promo), normalAmount = numericPrice(normal);
    if (!name || !promoAmount || (normalAmount && promoAmount >= normalAmount)) return false;
    if (forever === true || String(forever).toLowerCase() === 'true') return true;
    if ((start && !validIsoDate(start)) || (end && !validIsoDate(end))) return false;
    if (start && end && start > end) return false;
    var today = jakartaToday();
    return (!start || today >= start) && (!end || today <= end);
  }
  function priceBlock(data, lp) {
    var html = '', normal = lp.normal_price || '', promo = lp.promo_price || '';
    var mainActive = promoIsActive(normal, promo, lp.promo_name, lp.promo_start_date, lp.promo_end_date, lp.promo_forever);
    if (normal || promo) {
      html += '<div class="landing-price-main">';
      if (mainActive) {
        html += '<span class="landing-price-promo-name">' + esc(lp.promo_name) + '</span>' + (normal ? '<del>' + esc(priceText(normal)) + '</del>' : '') + '<strong>' + esc(priceText(promo)) + '</strong>';
        if (lp.promo_quota) html += '<small>Kuota promo: ' + esc(lp.promo_quota) + '</small>';
      } else if (normal) {
        html += '<strong>' + esc(priceText(normal)) + '</strong>';
      }
      html += '</div>';
    }
    var packages = Array.isArray(lp.price_packages_v2) ? lp.price_packages_v2 : [];
    if (!packages.length && lp.price_packages) {
      packages = list(lp.price_packages).map(function (line) {
        var p = String(line).split('|').map(function (v) { return v.trim(); });
        return {name:p[0] || '',normal_price:p[1] || '',promo_name:p[2] || '',promo_price:p[3] || '',promo_start_date:p[4] || '',promo_end_date:p[5] || '',promo_quota:p[6] || ''};
      });
    }
    packages.forEach(function (p) {
      p = p || {};
      var name = text(p.name), base = p.normal_price || '', promoName = text(p.promo_name), promoValue = p.promo_price || '';
      if (!name && !base && !p.description) return;
      var promoActive = promoIsActive(base, promoValue, promoName, p.promo_start_date, p.promo_end_date, p.promo_forever);
      html += '<div class="landing-price-package">' + (name ? '<b>' + esc(name) + '</b>' : '');
      if (promoActive) html += '<span class="landing-price-promo-name">' + esc(promoName) + '</span>' + (base ? '<del>' + esc(priceText(base)) + '</del>' : '') + '<strong>' + esc(priceText(promoValue)) + '</strong>' + (p.promo_quota ? '<small>Kuota: ' + esc(p.promo_quota) + '</small>' : '');
      else if (base) html += '<strong>' + esc(priceText(base)) + '</strong>';
      if (p.description) html += '<small class="landing-price-description">' + esc(p.description) + '</small>';
      html += '</div>';
    });
    return html;
  }
  function render(data) {
    var lp = data.landing_page || {};
    var title = text(data.title) || 'Program SSA';
    var type = text(data.program_type) || 'Public Class';
    var isWebinar = type === 'Webinar';
    var listUrl = isWebinar ? '/webinars/' : '/public-classes/';
    var summary = text(lp.summary || data.description || data.objectives);
    var date = rangeLabel(data.start_date, data.end_date || data.start_date);
    var venue = text(data.venue);
    var poster = publicAsset(data.poster_url);
    var status = text(data.registration_status) || 'segera-hadir';
    var registrationUrl = text(data.registration_url || lp.google_form_url);
    var titleNode = document.querySelector('[data-program-title]');
    var summaryNode = document.querySelector('[data-program-summary]');
    var typeNode = document.querySelector('[data-program-type]');
    var crumb = document.querySelector('[data-program-crumb]');
    var meta = document.querySelector('[data-program-meta]');
    var listLink = document.querySelector('[data-program-list-link]');
    if (titleNode) titleNode.textContent = title;
    if (summaryNode) { summaryNode.textContent = summary; summaryNode.hidden = !summary; }
    if (typeNode) typeNode.textContent = type === 'Webinar' ? 'WEBINAR SSA' : 'PUBLIC CLASS SSA';
    if (crumb) crumb.textContent = title;
    if (listLink) { listLink.href = listUrl; listLink.textContent = isWebinar ? 'Webinar' : 'Kelas Publik'; }
    document.title = title + ' | Sinergi Selaras Academy';
    if (meta) {
      var items = [];
      if (date) items.push('<span class="landing-meta-item">◷ ' + esc(date) + '</span>');
      if (venue) items.push('<span class="landing-meta-item">⌖ ' + esc(venue) + '</span>');
      if (data.price) items.push('<span class="landing-meta-item">Rp ' + esc(data.price).replace(/^Rp\s*/i, '') + '</span>');
      meta.innerHTML = items.join('');
      meta.hidden = !items.length;
    }

    var html = '';
    if (poster) html += '<figure class="landing-poster-wrap"><img class="landing-poster" src="' + esc(poster) + '" alt="Poster ' + esc(title) + '" loading="eager" decoding="async"></figure>';
    if (data.description && text(data.description) && text(data.description) !== summary) {
      html += '<section class="landing-overview"><h2>Tentang Program</h2>' + paragraphs(data.description) + '</section>';
    } else if (summary) {
      html += '<section class="landing-overview"><h2>Tentang Program</h2><p>' + esc(summary) + '</p></section>';
    }

    var sections = '';
    if (lp.show_details !== false) {
      if (lp.show_highlights) sections += accordion('Program Highlights', bullets(lp.highlights));
      if (lp.show_learning_outcomes) sections += accordion('Learning Outcomes', bullets(lp.learning_outcomes || data.objectives));
      if (lp.show_syllabus) sections += accordion('Silabus & Materi', paragraphs(lp.syllabus));
      if (lp.show_requirements) sections += accordion('Persyaratan Peserta', bullets(lp.requirements));
      if (lp.show_methods) sections += accordion('Metode Pelatihan', bullets(list(lp.methods).concat(list(lp.methods_other))));
      if (lp.show_faq) sections += accordion('Frequently Asked Questions', paragraphs(lp.faq));
      list(lp.custom_sections).forEach(function (line) {
        var parts = String(line).split('|');
        var heading = text(parts.shift()), body = text(parts.join('|'));
        if (heading && body) sections += accordion(heading, paragraphs(body));
      });
    }
    if (sections) html += '<section class="landing-accordion-list" aria-label="Detail program">' + sections + '</section>';

    if (lp.show_trainer && (text(lp.trainer_name) || text(lp.trainer_bio))) {
      var trainerPhoto = publicAsset(data.trainer_photo_url);
      html += '<section class="landing-trainer" aria-label="Trainer">' +
        (trainerPhoto ? '<img class="landing-trainer__photo" src="' + esc(trainerPhoto) + '" alt="Foto ' + esc(lp.trainer_name || 'trainer') + '" loading="lazy">' : '') +
        '<div><h2 class="landing-trainer__name">' + esc(lp.trainer_name || 'Trainer') + '</h2><p class="landing-trainer__bio">' + esc(lp.trainer_bio || '') + '</p></div></section>';
    }

    var isOpen = status === 'dibuka';
    var priceHtml = priceBlock(data, lp);
    var statusHtml = '<span class="landing-registration__status' + (status === 'ditutup' ? ' is-closed' : '') + '">' + esc(statusLabel(status)) + '</span>';
    var registerHtml = '';
    if (isOpen && registrationUrl) {
      registerHtml = '<iframe class="landing-form-frame" src="' + esc(formEmbed(registrationUrl)) + '" title="Formulir pendaftaran ' + esc(title) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen"></iframe>';
    } else if (status === 'ditutup') {
      registerHtml = '<div class="landing-registration__closed"><strong>Pendaftaran Ditutup.</strong><br>Halaman informasi program tetap tersedia. Hubungi tim SSA jika ingin menanyakan jadwal berikutnya.</div>';
    } else if (isOpen && !registrationUrl) {
      registerHtml = '<p class="landing-registration__empty">Formulir pendaftaran belum diatur. Silakan hubungi tim SSA untuk informasi pendaftaran.</p>';
    } else {
      registerHtml = '<p class="landing-registration__empty">Informasi pembukaan pendaftaran akan diperbarui melalui halaman ini.</p>';
    }
    html += '<section class="landing-registration" id="pendaftaran" aria-labelledby="landing-registration-title">' +
      '<div class="landing-registration__top"><div><h2 id="landing-registration-title">Informasi Pendaftaran</h2>' + priceHtml +
      '<p class="landing-registration__note">' + (date ? esc(date) + (venue ? ' · ' + esc(venue) : '') : 'Informasi jadwal dapat berubah.') + '</p></div>' + statusHtml + '</div>' +
      registerHtml +
      '<div class="landing-registration__actions"><a class="btn btn--primary" href="https://wa.me/628976770480?text=' + encodeURIComponent('Halo SSA, saya ingin bertanya tentang ' + title) + '" target="_blank" rel="noopener noreferrer">Tanya via WhatsApp</a></div>' +
      '</section><a class="landing-backlink" href="' + listUrl + '">← Kembali ke ' + (isWebinar ? 'Webinar' : 'Kelas Publik') + '</a>';
    root.innerHTML = html;
    if (SSA.upgradeWaLinks) SSA.upgradeWaLinks(root);
  }

  function renderLocalFallback(slug) {
    var c = SSA.classes && SSA.classes.find ? SSA.classes.find(slug) : null;
    if (!c) {
      root.innerHTML = '<div class="callout"><p><strong>Informasi program ini belum tersedia atau belum dipublikasikan.</strong></p><p>Silakan kembali ke katalog program atau hubungi SSA.</p><p><a class="btn btn--primary" href="/public-classes/">Lihat Kelas Publik</a></p></div>';
      return;
    }
    render({title:c.title,program_type:'Public Class',start_date:c.start && c.start.key ? String(c.start.y)+'-'+String(c.start.m).padStart(2,'0')+'-'+String(c.start.d).padStart(2,'0') : '',end_date:c.end && c.end.key ? String(c.end.y)+'-'+String(c.end.m).padStart(2,'0')+'-'+String(c.end.d).padStart(2,'0') : '',venue:c.location,price:c.price,description:c.description.join('\n'),registration_status:c.status,registration_url:c.registrationUrl,landing_page:{summary:c.summary,show_highlights:false}});
  }

  var params = new URLSearchParams(window.location.search);
  var slug = params.get('slug') || document.body.getAttribute('data-program') || '';
  if (!slug || slug === 'dynamic') {
    var parts = window.location.pathname.split('/').filter(Boolean);
    slug = parts.length > 1 ? parts[parts.length - 1] : '';
  }
  if (!slug || slug === 'dynamic') {
    root.innerHTML = '<div class="callout"><p><strong>Program tidak ditemukan.</strong></p><p>Silakan pilih program dari katalog.</p><p><a class="btn btn--primary" href="/public-classes/">Lihat Kelas Publik</a></p></div>';
    return;
  }
  fetch(API + '/public/programs/' + encodeURIComponent(slug), {method:'GET'})
    .then(function (response) { if (!response.ok) throw new Error('Program belum tersedia.'); return response.json(); })
    .then(render)
    .catch(function () {
      if (params.has('slug') || document.body.getAttribute('data-program') === 'dynamic') {
        root.innerHTML = '<div class="callout"><p><strong>Halaman program tidak tersedia.</strong></p><p>Program ini mungkin belum dipublikasikan atau sudah ditarik dari website.</p><p><a class="btn btn--primary" href="/public-classes/">Kembali ke Kelas Publik</a> <a class="btn btn--outline" href="/webinars/">Lihat Webinar</a></p></div>';
      } else {
        renderLocalFallback(slug);
      }
    });
})();
