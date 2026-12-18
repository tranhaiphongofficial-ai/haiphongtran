/* Trang cá nhân — đọc nội dung từ data.json (sửa bằng admin.html) */
{
const R = document.documentElement, $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// t = {vi, en} hoặc chuỗi → hai span, EN trống thì dùng VI
const L = t => { if (t == null) return ''; if (typeof t !== 'object') return esc(t); const vi = t.vi ?? '', en = t.en || vi; return vi === en ? esc(vi) : `<span lang="vi">${esc(vi)}</span><span lang="en">${esc(en)}</span>`; };
const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';
const get = k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };
const ext = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ico = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.3 1.4-1.3H17V2.1c-.3 0-1.3-.1-2.5-.1C12 2 10.5 3.5 10.5 6.2V8H8v3.2h2.5V22H14V11.2h2.6L17 8z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/></svg>',
  scholarship: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/></svg>',
  title: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'
};
let D = null;

/* ---------- render ---------- */
function render(d) {
  D = d; const p = d.profile || {}, c = d.contact || {};
  document.title = p.name || document.title;
  $('logoName').textContent = p.short || p.name || ''; $('fName').textContent = p.name || '';
  $('hKick').innerHTML = L(p.kicker); $('hName').textContent = p.name || '';
  $('hTag').innerHTML = `${L(p.tagline)} <span class="grad">${L(p.taglineAccent)}</span>`;
  $('hRoles').innerHTML = (p.roles || []).map(r => `<span>${L(r)}</span>`).join('');
  $('hIntro').innerHTML = L(p.intro); wordReveal($('hIntro'));
  if (p.photo) $('hPhoto').src = p.photo; $('hPhoto').alt = 'Ảnh chân dung ' + (p.name || '');
  $('badge').innerHTML = p.badge ? `<b>${L(p.badge.value)}</b><small>${L(p.badge.label)}</small>` : ''; $('badge').hidden = !p.badge;

  $('aText').innerHTML = L(p.about);
  $('aMeta').innerHTML = (p.aboutMeta || []).map(m => `<span>${L(m)}</span>`).join('');
  $('soc').innerHTML = (safeUrl(c.linkedin) ? `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ico.in}</a>` : '') +
    (safeUrl(c.facebook) ? `<a href="${esc(c.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${ico.fb}</a>` : '') +
    (c.email ? `<button type="button" data-copy="${esc(c.email)}" aria-label="Email">${ico.mail}</button>` : '');
  ['hl0', 'hl1', 'hl2'].forEach((id, i) => { const h = (d.highlights || [])[i]; $(id).hidden = !h; $(id).innerHTML = h ? `<b>${esc(h.value)}</b><span>${L(h.label)}</span>` : ''; });
  $('skills').innerHTML = (d.skills || []).map(s => `<span>${L(s)}</span>`).join('');
  $('tools').innerHTML = (d.tools || []).map(t => `<li>${esc(t.name)}<span>${L(t.note)}</span></li>`).join('');
  $('now').innerHTML = (d.now || []).map(n => `<li>${esc(n.title)}<small>${L(n.sub)}</small></li>`).join('');
  const AW = d.awards || [], kindIco = k => ico[k] || ico.trophy;
  const KIND = { award: {vi:'Giải thưởng',en:'Award'}, scholarship: {vi:'Học bổng',en:'Scholarship'}, title: {vi:'Danh hiệu',en:'Title'} };
  const feat = AW.filter(a => a.featured), ex = feat.length - 5, SP = { 1: [4], 2: [2, 2], 3: [2, 1, 1] }[ex] || [];
  $('honors').hidden = !feat.length;
  $('hof').innerHTML = feat.map((a, i) => { const u = safeUrl(a.url), gold = a.kind === 'scholarship' || i === 0; const sp = i >= 5 ? SP[i - 5] : 0; return `<article class="hc rv ${sp === 4 ? 'wide4 ' : sp === 2 ? 'wide2 ' : ''}${i === 0 ? 'hero2 ' : ''}${gold ? 'gold ' : ''}${i < 3 ? 'beam' : ''}"><div class="in spot"><span class="shine"></span>${i === 0 ? `<svg class="deco" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/></svg>` : ''}<div class="kd"><span class="ic">${kindIco(a.kind)}</span><span>${L(KIND[a.kind] || KIND.award)}</span></div><div class="big" data-count>${L(a.big)}</div><h3>${L(a.title)}</h3>${a.desc?.vi ? `<p>${L(a.desc)}</p>` : ''}<span class="meta">${esc(a.meta)}${u ? ` · <a class="src" href="${esc(u)}" target="_blank" rel="noopener">${L({vi:'Xem minh chứng',en:'Proof'})} ↗</a>` : ''}</span></div></article>`; }).join('');
  const MQI = {
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="currentColor" fill-opacity=".22"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4M12 14v4M8 21h8l-1-3H9z"/><path d="m12 5.6.95 1.9 2.1.3-1.5 1.5.35 2.1-1.9-1-1.9 1 .35-2.1-1.5-1.5 2.1-.3z" fill="currentColor" stroke="none"/></svg>',
    scholarship: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z" fill="currentColor" fill-opacity=".22"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v5"/><circle cx="22" cy="15.6" r="1.4" fill="currentColor" stroke="none"/></svg>',
    title: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8l-2.6 6.4h-2.8z" fill="currentColor" fill-opacity=".22"/><circle cx="12" cy="14.5" r="6" fill="currentColor" fill-opacity=".16"/><path d="m12 11.2 1 2 2.2.3-1.6 1.55.4 2.2-2-1.05-2 1.05.4-2.2-1.6-1.55 2.2-.3z" fill="currentColor" stroke="none"/></svg>'
  };
  const spark = '<li class="sp" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" fill="currentColor"/></svg></li>';
  const mqItems = AW.map((a, i) => `<li class="it${i % 2 ? ' ol' : ''}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="mt">${L(a.title)}</span><small>${esc(a.meta)}</small></li>${spark}`).join('');
  $('mq').innerHTML = mqItems ? `<ul>${mqItems}</ul><ul aria-hidden="true">${mqItems}</ul>` : '';
  $('aw').innerHTML = AW.filter(a => !a.featured).map(a => { const u = safeUrl(a.url), t = L(a.title); return `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t} ↗</a>` : t}<small>${esc(a.meta)}</small></li>`; }).join('');
  $('learnT').innerHTML = L(d.learning?.title); $('learnN').innerHTML = L(d.learning?.note);

  // projects
  const cats = d.projectCategories || [];
  $('pfil').innerHTML = `<button data-p="all" aria-pressed="true">${L({vi:'Tất cả',en:'All'})}</button>` + cats.map(k => `<button data-p="${esc(k.id)}" aria-pressed="false">${L(k.label)}</button>`).join('');
  $('pg').innerHTML = (d.projects || []).map((p, i) => {
    const n = (p.links || []).filter(l => safeUrl(l.url)).length;
    return `<button class="pj rv" type="button" data-i="${i}" data-c="${esc(p.cat)}">${pimg(p)}<span class="top"><span class="k">${L(p.kind)}</span><span>${L(p.year)}</span></span><h3>${L(p.title)}</h3>${p.stats?.[0] ? `<div class="st1">${esc(p.stats[0].value)}<small>${L(p.stats[0].label)}</small></div>` : ''}<p>${L(p.summary)}</p><span class="tags">${(p.tags || []).map(t => `<span>${L(t)}</span>`).join('')}</span><span class="top"><span class="more">${L({vi:'Xem chi tiết',en:'View details'})}${arrow}</span>${n ? `<span class="lk">${ext}${n} ${L({vi:'link',en:n > 1 ? 'links' : 'link'})}${hashCount(p) ? ' · #' + hashCount(p) : ''}</span>` : ''}</span></button>`;
  }).join('') || `<p class="loadmsg">${L({vi:'Chưa có dự án.',en:'No projects yet.'})}</p>`;

  const PT = d.partners || [], tot = d.partnersTotal;
  const seasons = [...new Set(PT.flatMap(x => x.seasons || []))].sort();
  const ini = n => n.replace(/\(.*?\)/g, '').split(/[\s×·\-\/]+/).filter(w => /[\p{L}\d]/u.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const hue = n => [...n].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  $('partners').hidden = !PT.length;
  $('partners').innerHTML = PT.length ? `<div class="ph"><b data-count>${esc(tot?.value || PT.length)}</b><span>${L(tot?.label || {vi:'thương hiệu đồng hành',en:'partner brands'})}<small>${L(tot?.note)}</small></span></div>
    <div class="pfil2" role="group" aria-label="Lọc theo mùa"><button data-s="all" aria-pressed="true">${L({vi:'Tất cả',en:'All'})} · ${PT.length}</button>${seasons.map(s => `<button data-s="${esc(s)}" aria-pressed="false">${esc(s)} · ${PT.filter(x => (x.seasons || []).includes(s)).length}</button>`).join('')}</div>
    <div class="pwall">${PT.map(x => { const u = safeUrl(x.url), lg = x.logo && !/^javascript:/i.test(x.logo) ? `<img src="${esc(x.logo)}" alt="" loading="lazy">` : `<span class="mono" style="--h:${hue(x.name)}">${esc(ini(x.name))}</span>`;
      const inner = `<span class="lg">${lg}</span><span class="tx"><b>${esc(x.name)}</b>${x.note?.vi ? `<small>${L(x.note)}</small>` : ''}<span class="ss">${(x.seasons || []).map(s => `<i>${esc(s)}</i>`).join('')}${u ? '<em>↗</em>' : ''}</span></span>`;
      return u ? `<a href="${esc(u)}" target="_blank" rel="noopener" data-ss="${esc((x.seasons || []).join(' '))}">${inner}</a>` : `<div data-ss="${esc((x.seasons || []).join(' '))}">${inner}</div>`; }).join('')}</div>` : '';
  // education + experience
  $('edu').innerHTML = (d.education || []).map(e => `<div class="edu rv"><div><span class="y">${L(e.years)}</span><h3>${L(e.school)}</h3><span class="w">${L(e.place)}</span></div><div><span class="lab">${L(e.degree)}</span><p class="deg" style="margin:0">${L(e.major)}<small>${L(e.note)}</small></p></div></div>`).join('');
  $('efil').innerHTML = `<button data-f="all" aria-pressed="true">${L({vi:'Tất cả',en:'All'})}</button>` + (d.experienceFilters || []).map(f => `<button data-f="${esc(f.id)}" aria-pressed="false">${L(f.label)}</button>`).join('');
  $('tl').innerHTML = (d.experience || []).map(x => { const u = safeUrl(x.url); return `<li class="rv" data-f="${esc(x.f)}"><span class="when">${L(x.when)}</span><h3>${L(x.title)}</h3><span class="org">${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(x.org)} ↗</a>` : esc(x.org)}</span><p>${L(x.desc)}</p></li>`; }).join('');

  // contact
  const card = (tag, attrs, act, ic, label, val) => `<${tag} class="ci rv" ${attrs}><span class="act">${act}</span><span class="ic">${ic}</span><span><small>${label}</small><b>${esc(val)}</b></span></${tag}>`;
  const cp = L({vi:'Sao chép',en:'Copy'});
  $('cgrid').innerHTML = [
    c.email && card('button', `type="button" data-copy="${esc(c.email)}"`, cp, ico.mail, 'Email', c.email),
    c.phone && card('button', `type="button" data-copy="${esc(c.phone.replace(/\s/g, ''))}"`, cp, ico.phone, L({vi:'Điện thoại',en:'Phone'}), c.phone),
    safeUrl(c.linkedin) && card('a', `href="${esc(c.linkedin)}" target="_blank" rel="noopener"`, '↗', ico.in, 'LinkedIn', c.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, '')),
    safeUrl(c.facebook) && card('a', `href="${esc(c.facebook)}" target="_blank" rel="noopener"`, '↗', ico.fb, 'Facebook', c.facebook.replace(/^https?:\/\/(www\.)?facebook\.com\//, '').replace(/\/$/, ''))
  ].filter(Boolean).join('');

  bindDynamic(); observeReveal(); setupCounters(); setupSpot();
}

/* ---------- interactions ---------- */
let tt; const toast = m => { $('toastT').textContent = m; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 2400); };
const en = () => R.dataset.lang === 'en';
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const v = b.dataset.copy;
  try { await navigator.clipboard.writeText(v); toast((en() ? 'Copied: ' : 'Đã sao chép: ') + v); } catch (err) { toast(v); }
});
function bindDynamic() {
  document.querySelectorAll('.pfil2 button').forEach(b => b.onclick = () => { document.querySelectorAll('.pfil2 button').forEach(o => o.setAttribute('aria-pressed', o === b)); document.querySelectorAll('.pwall>*').forEach(c => c.hidden = !(b.dataset.s === 'all' || c.dataset.ss.split(' ').includes(b.dataset.s))); });
  document.querySelectorAll('#pfil button').forEach(b => b.onclick = () => { document.querySelectorAll('#pfil button').forEach(o => o.setAttribute('aria-pressed', o === b)); document.querySelectorAll('.pj').forEach(c => c.hidden = !(b.dataset.p === 'all' || c.dataset.c === b.dataset.p)); });
  document.querySelectorAll('#efil button').forEach(b => b.onclick = () => { document.querySelectorAll('#efil button').forEach(o => o.setAttribute('aria-pressed', o === b)); document.querySelectorAll('#tl li').forEach(li => li.hidden = !(b.dataset.f === 'all' || li.dataset.f === b.dataset.f)); });
}
const dlg = $('dlg');
$('pg').addEventListener('click', e => {
  const b = e.target.closest('.pj'); if (!b) return; const p = D.projects[b.dataset.i];
  const links = (p.links || []).filter(l => safeUrl(l.url));
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, '') } catch (e) { return '' } };
  $('md').innerHTML = `<span style="color:var(--acc);font-size:13px;font-weight:600">${L(p.kind)} · ${L(p.year)}</span><h3 id="mdT">${L(p.title)}</h3><p class="r">${L(p.role)}</p>${gallery(p)}<p style="margin:0">${L(p.summary)}</p>${(p.stats || []).length ? `<div class="mstats">${p.stats.map(s => `<div><b>${esc(s.value)}</b><span>${L(s.label)}</span></div>`).join('')}</div>` : ''}${(p.details || []).length ? `<ul>${p.details.map(x => `<li>${L(x)}</li>`).join('')}</ul>` : ''}${links.length ? `<p class="subh" style="margin:6px 0 0;font-size:16px">${L({vi:'Bài viết & link liên quan',en:'Related posts & links'})}</p><div class="plinks">${links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${ext}<span>${L(l.label) || esc(host(l.url))}</span><small>${esc(host(l.url))}</small></a>`).join('')}</div>` : ''}<span class="tags">${(p.tags || []).map(t => `<span>${L(t)}</span>`).join('')}</span>${hashBlock(p)}`;
  dlg.showModal();
});
$('dlgX').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

// theme & language
const mq = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => R.dataset.theme ? R.dataset.theme === 'dark' : mq.matches;
const paint = () => { $('themeIco').innerHTML = isDark() ? ico.sun : ico.moon; }; paint(); mq.addEventListener('change', paint);
$('themeBtn').addEventListener('click', () => { const n = isDark() ? 'light' : 'dark'; R.dataset.theme = n; set('hp-theme', n); paint(); });
const lb = $('langBtn'); const setLang = l => { R.dataset.lang = l; R.lang = l; lb.textContent = l === 'vi' ? 'EN' : 'VI'; set('hp-lang', l); };
setLang(R.dataset.lang || 'vi'); lb.addEventListener('click', () => setLang(R.dataset.lang === 'vi' ? 'en' : 'vi'));

// contact form → email draft
$('cf').addEventListener('submit', e => {
  e.preventDefault(); const n = $('cfName').value.trim(), m = $('cfMail').value.trim(), t = $('cfMsg').value.trim();
  const ok = n && t && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m); $('cfErr').hidden = ok; if (!ok || !D?.contact?.email) return;
  const sub = (en() ? 'Message from ' : 'Lời nhắn từ ') + n, body = t + '\n\n— ' + n + ' (' + m + ')';
  const a = $('cfLink'); a.href = 'mailto:' + D.contact.email + '?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body); a.target = '_blank'; a.click();
  navigator.clipboard?.writeText(body).catch(() => {});
  toast(en() ? 'Opening your email app — message also copied' : 'Đang mở ứng dụng email — lời nhắn cũng đã được sao chép'); $('cf').reset();
});

// header + active link
const hdr = $('hdr'); addEventListener('scroll', () => hdr.classList.toggle('sc', scrollY > 8), { passive: true });
const navA = [...document.querySelectorAll('nav.links a')];
const secIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navA.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['honors', 'about', 'projects', 'exp', 'contact'].forEach(id => secIO.observe($(id)));

// scroll reveal
const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target, sib = [...el.parentElement.children].filter(c => c.classList.contains('rv')); el.style.transitionDelay = Math.min(sib.indexOf(el), 6) * 60 + 'ms'; el.classList.add('in'); rvIO.unobserve(el); } }), { threshold: .08, rootMargin: '0px 0px -6% 0px' });
function observeReveal() { document.querySelectorAll('.rv:not(.in)').forEach(el => rvIO.observe(el)); setTimeout(() => document.querySelectorAll('.rv:not(.in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }), 1200); }
observeReveal();

// ambient glow + tilt
if (!calm) { let gr = 0, gx = 0, gy = 0; addEventListener('pointermove', e => { gx = e.clientX; gy = e.clientY; if (!gr) gr = requestAnimationFrame(() => { gr = 0; R.style.setProperty('--mx', gx + 'px'); R.style.setProperty('--my', gy + 'px'); }); }, { passive: true }); }
const st = $('stage'), pc = $('pc'), slab = $('slab'), bd = $('badge');
if (matchMedia('(pointer:fine)').matches && !calm) {
  let raf = 0, tx = 0, ty = 0;
  const apply = () => { raf = 0; pc.style.transform = `rotateY(${tx * 7}deg) rotateX(${-ty * 7}deg)`; slab.style.transform = `translate(${-tx * 14}px,${-ty * 14}px)`; bd.style.transform = `translate(${tx * 18}px,${ty * 18}px)`; };
  st.addEventListener('pointermove', e => { const r = st.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; if (!raf) raf = requestAnimationFrame(apply); });
  st.addEventListener('pointerleave', () => { tx = ty = 0; if (!raf) raf = requestAnimationFrame(apply); });
}

/* ---------- project photos ---------- */
const imgOk = s => s && !/^\s*javascript:/i.test(s);
function pimg(p) { const im = (p.images || []).find(x => imgOk(x.src)); return im ? `<span class="pimg"><img src="${esc(im.src)}" alt="" loading="lazy"></span>` : ''; }
function gallery(p) { const ims = (p.images || []).filter(x => imgOk(x.src)); if (!ims.length) return ''; return `<div class="gal">${ims.map(x => `<figure><img src="${esc(x.src)}" alt="${esc(x.caption?.vi || '')}" loading="lazy">${x.caption?.vi ? `<figcaption>${L(x.caption)}</figcaption>` : ''}</figure>`).join('')}</div>`; }
/* ---------- hashtags (flat or grouped by season) ---------- */
function hashBlock(p) {
  const groups = (p.hashtagGroups || []).filter(g => (g.tags || []).length);
  const list = groups.length ? groups : (p.hashtags || []).length ? [{ label: '', tags: p.hashtags }] : [];
  if (!list.length) return '';
  const total = new Set(list.flatMap(g => g.tags)).size;
  const tag = h => `<a href="https://www.facebook.com/hashtag/${encodeURIComponent(h.replace(/^#/, '').toLowerCase())}" target="_blank" rel="noopener">${esc(h)}</a>`;
  return `<p class="subh" style="margin:6px 0 0;font-size:16px">Hashtag <span class="hcount">· ${total}</span></p>` + list.map(g => `<div class="hgrp">${g.label ? `<span class="hl">${esc(g.label)} <small>${g.tags.length}</small></span>` : ''}<div class="htags">${g.tags.map(tag).join('')}<button type="button" class="cp" data-copy="${esc(g.tags.join(' '))}">${L({vi:'Sao chép',en:'Copy'})}</button></div></div>`).join('');
}
const hashCount = p => new Set([...(p.hashtags || []), ...(p.hashtagGroups || []).flatMap(g => g.tags || [])]).size;
/* ---------- number ticker (count-up when visible) ---------- */
function setupCounters() {
  const leaves = el => el.children.length ? [...el.querySelectorAll('span[lang]')] : [el];
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); leaves(e.target).forEach(tick); }), { threshold: .4 });
  document.querySelectorAll('[data-count], .b-stat b, .badge b').forEach(el => io.observe(el));
}
function tick(n) {
  if (calm || n.dataset.done) return; const m = n.textContent.trim().match(/^()(\d+)(\D{0,2})$/); if (!m) return; // chỉ đếm số thuần như 70%, 30+, 160+ (không đếm “Top 5”) n.dataset.done = 1;
  const [, a, num, b] = m, to = +num, t0 = performance.now(), dur = 1400 + Math.min(to, 100) * 6;
  const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - (1 - k) ** 3)); n.textContent = a + v + b; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
/* ---------- spotlight follows the pointer inside cards ---------- */
function setupSpot() {
  document.querySelectorAll('.bx,.pj,.ci,.hc>.in').forEach(el => el.classList.add('spot'));
}
document.addEventListener('pointermove', e => { const el = e.target.closest?.('.spot'); if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty('--x', (e.clientX - r.left) + 'px'); el.style.setProperty('--y', (e.clientY - r.top) + 'px'); }, { passive: true });
/* ---------- scroll progress + hero word reveal ---------- */
addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; R.style.setProperty('--p', h > 0 ? (scrollY / h).toFixed(4) : 0); }, { passive: true });
function wordReveal(el) { if (calm) return; el.querySelectorAll('span[lang]').forEach(sp => { let i = 0; sp.innerHTML = sp.textContent.split(' ').map(w => `<span class="wd" style="animation-delay:${(i++) * 45 + 200}ms">${esc(w)}</span>`).join(' '); }); if (!el.querySelector('span[lang]')) { let i = 0; el.innerHTML = el.textContent.split(' ').map(w => `<span class="wd" style="animation-delay:${(i++) * 45 + 200}ms">${esc(w)}</span>`).join(' '); } }

/* ---------- load data ---------- */
// #preview: xem bản nháp chưa lưu từ admin.html (cùng trình duyệt)
const draft = location.hash === '#preview' ? get('hp-admin-draft') : null;
(draft ? Promise.resolve(JSON.parse(draft)) : fetch('data.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }))
  .then(render)
  .catch(() => { $('pg').innerHTML = '<p class="loadmsg">Không đọc được data.json. Hãy mở trang qua GitHub Pages (hoặc một máy chủ tĩnh), không mở trực tiếp file trên máy.</p>'; });
}
