/* Cloud Tracks v2 */
(function () {
  const D = window.DATA;
  const P = {}; D.providers.forEach(p => P[p.id] = p);
  const STAGES = [1, 3, 7, 21, 60];
  const DAY = 86400000;
  const todayISO = () => new Date().toISOString().slice(0, 10);

  /* ---------- storage ---------- */
  const LS = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let prog = LS.get('ct.progress.v1', {});
  let saves = LS.get('ct.saves.v1', {});
  const saveProg = () => LS.set('ct.progress.v1', prog);
  const saveSaves = () => LS.set('ct.saves.v1', saves);

  /* ---------- flatten ---------- */
  const certs = [];
  D.tracks.forEach(t => {
    Object.keys(t.ladder || {}).forEach(pid => {
      (t.ladder[pid] || []).forEach(c => certs.push({
        ...c, track: t.id, trackName: t.name, pid, provider: P[pid] ? P[pid].name : pid,
        key: t.id + '|' + pid + '|' + c.name
      }));
    });
  });
  D.tracks.forEach(t => (t.lanes || []).forEach(l => {
    Object.keys(l.ladder || {}).forEach(pid => {
      (l.ladder[pid] || []).forEach(c => certs.push({
        ...c, track: t.id, trackName: t.name + ' · ' + l.name, pid, provider: P[pid] ? P[pid].name : pid,
        key: t.id + '|' + l.id + '|' + pid + '|' + c.name, lane: l.id
      }));
    });
  }));
  const trainings = [];
  D.tracks.forEach(t => (t.trainings || []).forEach(tr => trainings.push({
    ...tr, track: t.id, trackName: t.name, key: t.id + '|t|' + tr.title
  })));
  D.tracks.forEach(t => (t.lanes || []).forEach(l => (l.trainings || []).forEach(tr => trainings.push({
    ...tr, track: t.id, trackName: t.name + ' · ' + l.name, key: t.id + '|' + l.id + '|t|' + tr.title
  }))));
  const vouchers = D.vouchers.map(v => ({ ...v, providerName: P[v.provider] ? P[v.provider].name : v.provider, key: 'v|' + v.id }));
  const J = window.JOBS || { items: [] };
  const jobs = (J.items || []).map(j => ({ ...j, key: 'j|' + j.id }));

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmtDate = iso => { if (!iso) return ''; const d = new Date(iso); if (isNaN(d)) return ''; return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' }); };
  const monthsAgo = iso => { if (!iso) return 999; const d = new Date(iso + '-01'); return (Date.now() - d.getTime()) / (30 * DAY); };
  const trackById = id => D.tracks.find(t => t.id === id);
  const progressOf = k => prog[k] || null;
  const isDone = k => prog[k] && prog[k].status === 'done';
  const dueList = () => Object.values(prog).filter(r => r.status === 'done' && r.dueAt && r.dueAt <= todayISO());

  function trackProgress(t) {
    const list = certs.filter(c => c.track === t.id);
    const done = list.filter(c => isDone(c.key)).length;
    return { done, total: list.length, pct: list.length ? Math.round(done * 100 / list.length) : 0 };
  }

  function nextStep(t) {
    const list = certs.filter(c => c.track === t.id);
    const n = list.find(c => !isDone(c.key));
    return n ? n.name : '';
  }

  function newItems() {
    const out = [];
    certs.forEach(c => { if (c.released) out.push({ kind: 'شهادة', title: c.name, sub: c.provider + ' · ' + c.trackName, date: c.released, href: '#/track/' + c.track }); });
    trainings.forEach(t => { if (t.released) out.push({ kind: 'تدريب', title: t.title, sub: t.provider + ' · ' + t.trackName, date: t.released, href: '#/track/' + t.track }); });
    return out.filter(x => monthsAgo(x.date) <= 18).sort((a, b) => (a.date < b.date ? 1 : -1));
  }

  /* ---------- routing ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [page, arg] = h.split('/');
    return { page: page || 'home', arg: arg || '' };
  }

  /* ---------- views ---------- */
  function topBar(title) {
    return `<header class="top">
      <div class="brand"><img src="./final.svg" alt=""><div><b>${esc(title || 'CLOUD TRACKS')}</b><span>مسارات الكلاود</span></div></div>
      <button class="iconbtn" data-act="search" aria-label="بحث">⌕</button>
      <button class="iconbtn" data-act="settings" aria-label="إعدادات">⋯</button>
    </header>`;
  }

  function home() {
    const n = newItems().slice(0, 6);
    const totalCerts = certs.length, totalTrain = trainings.length;
    return topBar() + `
    <section class="hero">
      <span class="kicker"><i></i> ${D.tracks.length} مسارات · ${D.providers.length - 1} مزودين</span>
      <h1>كل مسارات <em>الكلاود</em><br>في مكان واحد</h1>
      <p class="lede">شهادات وتدريبات وفاوتشرز لكل مزود: AWS، Azure، Google Cloud، Oracle، IBM وAlibaba. اختار المسار، شوف السلم، وابدأ من الخطوة اللي بعدك.</p>
      <div class="stats">
        <div class="stat"><b>${totalCerts}</b><span>شهادة</span></div>
        <div class="stat"><b>${totalTrain}</b><span>تدريب</span></div>
        <div class="stat"><b>${vouchers.length}</b><span>فاوتشر</span></div>
        <div class="stat"><b>${jobs.length}</b><span>وظيفة</span></div>
        <div class="stat"><b>${Object.values(prog).filter(r => r.status === 'done').length}</b><span>خلصتها</span></div>
      </div>
      <div class="stamp">آخر تحديث للبيانات <b>${esc(D.updatedLabel || D.updated)}</b> · كل سعر متأكد من الصفحة الرسمية</div>
    </section>

    ${n.length ? `<section class="sec"><div class="sechead"><h2>نازل جديد</h2><a href="#/new">الكل</a></div>
      <div class="rail">${n.map(x => `<a class="newcard" href="${x.href}">
        <div class="tag">${esc(x.kind)} · ${esc(x.date)}</div>
        <h3>${esc(x.title)}</h3><p>${esc(x.sub)}</p>
        <div class="meta"><span>${esc(P[x.provider] ? P[x.provider].name : '')}</span></div></a>`).join('')}</div></section>` : ''}

    <section class="sec"><div class="sechead"><h2>المسارات</h2><a href="#/tracks">الكل</a></div>
      <div class="trackrail">${D.tracks.map(t => trackCard(t)).join('')}</div></section>

    <section class="sec"><div class="sechead"><h2>وظائف نزلت حديثًا</h2><a href="#/jobs">الكل</a></div>
      <div class="jlist">${jobs.slice(0, 3).map(j => jobCard(j)).join('') || '<div class="empty">مفيش وظائف متحققة دلوقتي.</div>'}</div>
      <p class="jn">${esc(J.note || '')}</p></section>

    <section class="sec"><div class="sechead"><h2>فاوتشرز مفتوحة</h2><a href="#/vouchers">الكل</a></div>
      ${vouchers.filter(v => v.status !== 'closed').slice(0, 3).map(v => voucherCard(v)).join('')}</section>

    <p class="foot-note">البيانات ثابتة في ملف واحد وبتتحدث يدويًا. التواريخ والأسعار كلها بتاريخ ${esc(D.updated)}، وأي حاجة مش متأكد منها مكتوب جنبها إنها على الصفحة الرسمية.</p>`;
  }

  function trackCard(t) {
    const pr = trackProgress(t);
    const provs = Object.keys(t.ladder || {});
    return `<a class="tcard" href="#/track/${t.id}" style="--hue:${t.hue}">
      <div class="row"><div><h3>${esc(t.name)}</h3><div class="en">${esc(t.en)}</div></div></div>
      <p class="sum">${esc(t.tagline)}</p>
      <div class="bar">${provs.map(p => `<span class="pill">${esc(P[p] ? P[p].short : p)}</span>`).join('')}
        <span class="pill hue">${pr.done}/${pr.total}</span></div>
      ${nextStep(t) ? `<div class="next">الخطوة اللي بعدك: ${esc(nextStep(t))}</div>` : ''}
      <div class="prog"><i style="width:${pr.pct}%"></i></div>
    </a>`;
  }

  function voucherCard(v) {
    const st = v.status === 'open' ? 'مفتوح' : v.status === 'closing' ? 'يقفل قريب' : 'مقفول';
    return `<div class="vcard">
      <div class="vhead"><h3>${esc(v.name)}</h3><span class="state ${v.status}">${st}</span></div>
      <p class="vsave">${esc(v.saves)}</p>
      <p class="velig"><b style="color:var(--ink2)">مين ينفع:</b> ${esc(v.eligible)}</p>
      <div class="vfoot">
        ${v.deadline ? `<span>آخر ميعاد: ${esc(fmtDate(v.deadline))}</span>` : `<span>مفيش ميعاد نهائي معلن</span>`}
        <a class="go" href="${esc(v.link)}" target="_blank" rel="noopener">الصفحة الرسمية ↗</a>
      </div>
      ${v.note ? `<p class="velig" style="margin-top:8px;opacity:.85">${esc(v.note)}</p>` : ''}
    </div>`;
  }

  function trackTabs(activeId) {
    return `<div class="ttabs" role="tablist" aria-label="المسارات">${D.tracks.map(t =>
      `<a role="tab" href="#/track/${t.id}" aria-selected="${t.id === activeId}" style="--hue:${t.hue}">${esc(t.name)}</a>`).join('')}</div>`;
  }

  function trackPage(id, providerSel) {
    const t = trackById(id);
    if (!t) return notFound();
    const provs = Object.keys(t.ladder || {});
    const pid = providerSel && t.ladder[providerSel] ? providerSel : provs[0];
    const list = (t.ladder[pid] || []);
    const pr = trackProgress(t);
    return topBar() + trackTabs(t.id) + `<section class="hero" style="--hue:${t.hue};padding-top:10px">
        <span class="kicker"><i></i> ${esc(t.en)}</span>
        <h1 style="font-size:27px">${esc(t.name)}</h1>
        <p class="lede">${esc(t.tagline)}</p>
        <div class="stats"><div class="stat"><b>${pr.done}/${pr.total}</b><span>شهادات خلصتها</span></div>
          <div class="stat"><b>${provs.length}</b><span>مزودين</span></div></div>
      </section>

      <div class="prov" role="tablist">${provs.map(p => `<button role="tab" aria-selected="${p === pid}" data-act="prov" data-track="${t.id}" data-prov="${p}">${esc(P[p] ? P[p].name : p)}</button>`).join('')}</div>

      <section class="sec" style="--hue:${t.hue};margin-top:6px"><div class="sechead"><h2>سلم ${esc(P[pid] ? P[pid].name : pid)}</h2><span style="font-size:11.5px;color:var(--muted)">${list.length} شهادة</span></div>
        <div class="ladder">${list.map((c, i) => {
          const key = t.id + '|' + pid + '|' + c.name;
          const done = isDone(key);
          return `<div class="step ${done ? 'done' : ''}"><div class="num">${done ? '✓' : i + 1}</div>
            <div class="cert"><h4>${esc(c.name)}</h4>
              ${c.code ? `<div class="code">${esc(c.code)}</div>` : ''}
              <p>${esc(c.note || '')}</p>
              <div class="foot"><span class="cost">${esc(c.cost || '')}</span><span class="lvl">${esc(c.level || '')}</span>
                <a class="go" href="${esc(c.link)}" target="_blank" rel="noopener">الصفحة ↗</a></div>
              <div class="certbtns">
                <button data-act="done" data-key="${esc(key)}" data-on="${done ? 1 : 0}">${done ? 'خلصتها ✓' : 'خلصتها'}</button>
                <button data-act="saved" data-key="${esc(key)}" data-on="${saves[key] ? 1 : 0}">${saves[key] ? 'محفوظة ★' : 'حفظ'}</button>
              </div>
            </div></div>`;
        }).join('') || '<div class="empty">مفيش شهادات لهذا المزود في المسار ده.</div>'}</div></section>

      <section class="sec"><div class="sechead"><h2>تدريبات المسار</h2></div>
        ${(t.trainings || []).map(tr => `<div class="cert" style="margin-bottom:9px">
          <h4>${esc(tr.title)}</h4>
          <div class="code">${esc(tr.provider)}${tr.level ? ' · ' + esc(tr.level) : ''}${tr.length ? ' · ' + esc(tr.length) : ''}${tr.released ? ' · جديد ' + esc(tr.released) : ''}</div>
          <p>${esc(tr.note || '')}</p>
          <div class="foot"><span class="cost">${esc(tr.cost || '')}</span><a class="go" href="${esc(tr.link)}" target="_blank" rel="noopener">الصفحة ↗</a></div>
        </div>`).join('') || '<div class="empty">مفيش تدريبات مسجلة للمسار ده بعد.</div>'}
      </section>

      ${(t.lanes || []).map(l => `<section class="sec" style="--hue:${t.hue}">
        <div class="sechead"><h2>${esc(l.name)}</h2><span style="font-size:11.5px;color:var(--muted)">مسار فرعي</span></div>
        <p style="font-size:13px;color:var(--muted);margin:0 0 12px">${esc(l.tagline || '')}</p>
        ${Object.keys(l.ladder || {}).map(pid => `<div class="code" style="margin:10px 0 6px">سلم ${esc(P[pid] ? P[pid].name : pid)}</div>
          <div class="ladder">${(l.ladder[pid] || []).map((c, i) => {
            const key = t.id + '|' + l.id + '|' + pid + '|' + c.name;
            const done = isDone(key);
            return `<div class="step ${done ? 'done' : ''}"><div class="num">${done ? '✓' : i + 1}</div>
              <div class="cert"><h4>${esc(c.name)}</h4>
                ${c.code ? `<div class="code">${esc(c.code)}</div>` : ''}
                <p>${esc(c.note || '')}</p>
                <div class="foot"><span class="cost">${esc(c.cost || '')}</span><span class="lvl">${esc(c.level || '')}</span>
                  <a class="go" href="${esc(c.link)}" target="_blank" rel="noopener">الصفحة ↗</a></div>
                <div class="certbtns">
                  <button data-act="done" data-key="${esc(key)}" data-on="${done ? 1 : 0}">${done ? 'خلصتها ✓' : 'خلصتها'}</button>
                  <button data-act="saved" data-key="${esc(key)}" data-on="${saves[key] ? 1 : 0}">${saves[key] ? 'محفوظة ★' : 'حفظ'}</button>
                </div>
              </div></div>`;
          }).join('') || '<div class="empty">مفيش شهادات في المسار الفرعي ده.</div>'}</div>`).join('')}
        ${(l.trainings || []).map(tr => `<div class="cert" style="margin-bottom:9px">
          <h4>${esc(tr.title)}</h4>
          <div class="code">${esc(tr.provider)}${tr.level ? ' · ' + esc(tr.level) : ''}${tr.length ? ' · ' + esc(tr.length) : ''}</div>
          <p>${esc(tr.note || '')}</p>
          <div class="foot"><span class="cost">${esc(tr.cost || '')}</span><a class="go" href="${esc(tr.link)}" target="_blank" rel="noopener">الصفحة ↗</a></div>
        </div>`).join('')}
      </section>`).join('')}

      <section class="sec"><div class="sechead"><h2>فاوتشرز تنفعك</h2><a href="#/vouchers">الكل</a></div>
        ${vouchers.filter(v => v.status !== 'closed').slice(0, 2).map(v => voucherCard(v)).join('')}</section>`;
  }

  function vouchersPage(filter, provFilter) {
    let list = vouchers.slice();
    if (filter === 'open') list = list.filter(v => v.status === 'open');
    if (filter === 'closing') list = list.filter(v => v.status === 'closing');
    if (provFilter && provFilter !== 'all') list = list.filter(v => v.provider === provFilter);
    const provsUsed = Array.from(new Set(vouchers.map(v => v.provider)));
    return topBar() + `<section class="hero" style="padding-top:8px"><span class="kicker"><i></i> Vouchers</span>
      <h1 style="font-size:27px">فاوتشرز وخصومات</h1>
      <p class="lede">البرامج اللي بتقلل تكلفة الامتحانات، بشروطها وميعادها، ومتحققة من الصفحة الرسمية.</p></section>
      <div class="prov" role="tablist">
        ${[['all', 'الكل'], ['open', 'مفتوح'], ['closing', 'يقفل قريب']].map(([k, l]) => `<button data-act="vfilter" data-v="${k}" aria-selected="${filter === k}">${l}</button>`).join('')}
      </div>
      <div class="prov" role="tablist">
        <button data-act="vprov" data-p="all" aria-selected="${!provFilter || provFilter === 'all'}">كل المزودين</button>
        ${provsUsed.map(p => `<button data-act="vprov" data-p="${p}" aria-selected="${provFilter === p}">${esc(P[p] ? P[p].short : p)}</button>`).join('')}
      </div>
      ${list.map(v => voucherCard(v)).join('') || '<div class="empty">مفيش فاوتشرز بالفلتر ده.</div>'}`;
  }

  function reviewPage() {
    const due = dueList();
    const done = Object.values(prog).filter(r => r.status === 'done');
    return topBar() + `<section class="hero" style="padding-top:8px"><span class="kicker"><i></i> مراجعة</span>
      <h1 style="font-size:27px">مراجعة النهاردة</h1>
      <p class="lede">نظام مراجعة متباعد: كل شهادة تخلصها بترجعلك بعد يوم، ٣ أيام، أسبوع، ٢١ يوم، وشهرين. المراجعة محفوظة على جهازك.</p></section>
      ${due.length ? due.map(r => {
        const c = certs.find(x => x.key === r.k);
        return `<div class="rev"><div class="dot"></div><div><b>${esc(c ? c.name : r.k)}</b><span>${esc(c ? c.trackName + ' · ' + c.provider : '')}</span></div>
          <button class="go" data-act="reviewed" data-key="${esc(r.k)}">راجعتها ✓</button></div>`;
      }).join('') : '<div class="empty">مفيش مراجعات مستحقة النهاردة.<br>علّم أي شهادة "خلصتها" وهي هتظهر هنا في ميعادها.</div>'}
      <p class="foot-note">${done.length} شهادة متعلمة على الجهاز ده.</p>`;
  }

  function savedPage() {
    const items = Object.keys(saves).filter(k => saves[k]);
    return topBar() + `<section class="hero" style="padding-top:8px"><span class="kicker"><i></i> محفوظات</span>
      <h1 style="font-size:27px">اللي حفظته</h1></section>
      ${items.length ? items.map(k => {
        const c = certs.find(x => x.key === k);
        return `<a class="rev" href="${c ? '#/track/' + c.track : '#/'}"><div class="dot"></div><div><b>${esc(c ? c.name : k)}</b>
          <span>${esc(c ? c.trackName + ' · ' + c.provider : '')}</span></div><span class="go">فتح ←</span></a>`;
      }).join('') : '<div class="empty">لسه مفيش حاجة محفوظة.</div>'}`;
  }

  function newPage() {
    const n = newItems();
    return topBar() + `<section class="hero" style="padding-top:8px"><span class="kicker"><i></i> نازل جديد</span>
      <h1 style="font-size:27px">أحدث اللي نزل</h1>
      <p class="lede">بس اللي ليه تاريخ إصدار متأكد منه من المصدر. مفيش تواريخ تقديرية هنا.</p></section>
      ${n.map(x => `<a class="rev" href="${x.href}"><div class="dot"></div><div><b>${esc(x.title)}</b>
        <span>${esc(x.sub)} · ${esc(x.date)}</span></div><span class="go">${esc(x.kind)}</span></a>`).join('') || '<div class="empty">مفيش عناصر بتاريخ إصدار متأكد منه.</div>'}`;
  }

  function jobCard(j) {
    const mode = j.mode === 'onsite' ? 'من المكتب' : j.mode === 'hybrid' ? 'هجين' : 'ريموت';
    return `<article class="jcard">
      <div class="jhead"><span class="jco">${esc(j.company)}</span><span class="jmode ${esc(j.mode)}">${mode}</span></div>
      <h3>${esc(j.title)}</h3>
      ${j.note ? `<p class="jdesc">${esc(j.note)}</p>` : ''}
      <div class="jmeta"><span>${esc(j.place)}</span><i>·</i><span>اتنشرت ${esc(fmtDate(j.posted))}</span></div>
      <div class="jfoot"><span class="jlv">${esc(j.level)}</span><span class="jsrc">${esc(j.source)}</span>
        <a class="jgo" href="${esc(j.link)}" target="_blank" rel="noopener">الوظيفة ↗</a></div>
    </article>`;
  }

  function jobsPage(filter) {
    const remote = jobs.filter(j => j.group === 'remote');
    const egypt = jobs.filter(j => j.group === 'egypt');
    const counts = { all: jobs.length, remote: remote.length, egypt: egypt.length };
    const group = (title, sub, list, cls) => list.length ? `<div class="jgroup ${cls}"><b>${title}</b><span>${list.length}</span><em>${sub}</em></div>
      <div class="jlist">${list.map(jobCard).join('')}</div>` : '';
    return topBar() + `<section class="hero" style="padding-top:8px"><span class="kicker"><i></i> Jobs</span>
      <h1 style="font-size:27px">وظائف كلاود نزلت حديثًا</h1>
      <p class="lede">كل وظيفة هنا فتحنا صفحتها النهاردة وتأكدنا إنها لسه مفتوحة. نصين: ريموت تقدر تشتغل منها من مصر، ومصر على الأرض.</p>
      <div class="stamp"><span class="vdot"></span> متحققة <b>${esc(J.verifiedLabel || J.verified)}</b> · ${jobs.length} وظيفة</div></section>
      <div class="prov" role="tablist">
        ${[['all', 'الكل'], ['remote', 'ريموت'], ['egypt', 'مصر']].map(([k, l]) =>
          `<button data-act="jfilter" data-j="${k}" aria-selected="${filter === k}">${l} <b>${counts[k]}</b></button>`).join('')}
      </div>
      ${filter !== 'egypt' ? group('ريموت', 'تشتغل منها من مصر', remote, 'remote') : ''}
      ${filter !== 'remote' ? group('مصر', 'القاهرة والجيزة', egypt, 'egypt') : ''}
      <p class="foot-note">${esc(J.note || '')} المصادر: صفحات الشركات نفسها وWorkable وGreenhouse وWorkday. LinkedIn وIndeed وWuzzuf بيمنعوا القراءة الآلية فمتستعملوش.</p>`;
  }

  function notFound() { return topBar() + '<div class="empty">الصفحة مش موجودة.</div>'; }

  /* ---------- render ---------- */
  let vfilter = 'all', vprov = 'all', curTrack = '', curProv = '', jfilter = 'all';
  function render() {
    const r = route();
    let html = '';
    if (r.page === 'home') html = home();
    else if (r.page === 'tracks') html = trackPage(D.tracks[0].id, '');
    else if (r.page === 'jobs') html = jobsPage(jfilter);
    else if (r.page === 'track') html = trackPage(r.arg, curTrack === r.arg ? curProv : '');
    else if (r.page === 'vouchers') html = vouchersPage(vfilter, vprov);
    else if (r.page === 'review') html = reviewPage();
    else if (r.page === 'saved') html = savedPage();
    else if (r.page === 'new') html = newPage();
    else html = notFound();
    document.getElementById('app').innerHTML = html;
    document.getElementById('tabbar').innerHTML = tabs(r);
    window.scrollTo(0, 0);
  }

  function tabs(r) {
    const on = p => (r.page === p || (p === 'tracks' && r.page === 'track')) ? 'aria-current="page"' : '';
    const ico = {
      home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',
      tracks: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
      vouchers: '<svg viewBox="0 0 24 24"><path d="M3 9V6h18v3a2 2 0 0 0 0 6v3H3v-3a2 2 0 0 0 0-6z"/></svg>',
      review: '<svg viewBox="0 0 24 24"><path d="M12 7v5l3 2M20 12a8 8 0 1 1-3-6.2"/></svg>',
      jobs: '<svg viewBox="0 0 24 24"><path d="M4 8h16v11H4zM9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 13h16"/></svg>'
    };
    return `<a href="#/" ${on('home')}>${ico.home}<span>الرئيسية</span></a>
      <a href="#/tracks" ${on('tracks')}>${ico.tracks}<span>المسارات</span></a>
      <a href="#/jobs" ${on('jobs')}>${ico.jobs}<span>وظائف</span></a>
      <a href="#/vouchers" ${on('vouchers')}>${ico.vouchers}<span>فاوتشرز</span></a>
      <a href="#/review" ${on('review')}>${ico.review}<span>مراجعة</span></a>`;
  }

  /* ---------- interactions ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    if (act === 'prov') {
      curTrack = el.dataset.track; curProv = el.dataset.prov;
      render(); return;
    }
    if (act === 'jfilter') { jfilter = el.dataset.j; render(); return; }
    if (act === 'vfilter') { vfilter = el.dataset.v; render(); return; }
    if (act === 'vprov') { vprov = el.dataset.p; render(); return; }
    if (act === 'done') {
      const k = el.dataset.key;
      if (isDone(k)) { delete prog[k]; } else {
        prog[k] = { k, status: 'done', doneAt: todayISO(), stage: 0, dueAt: addDays(1) };
      }
      saveProg(); render(); return;
    }
    if (act === 'saved') {
      const k = el.dataset.key;
      if (saves[k]) delete saves[k]; else saves[k] = todayISO();
      saveSaves(); render(); return;
    }
    if (act === 'reviewed') {
      const k = el.dataset.key; const r = prog[k];
      if (r) {
        const next = (r.stage || 0) + 1;
        if (next >= STAGES.length) { delete prog[k]; }
        else { r.stage = next; r.dueAt = addDays(STAGES[next]); }
        saveProg();
      }
      render(); return;
    }
    if (act === 'search') { openSearch(); return; }
    if (act === 'settings') { openSettings(); return; }
  });

  function addDays(n) { return new Date(Date.now() + n * DAY).toISOString().slice(0, 10); }

  /* ---------- search ---------- */
  function openSearch() {
    const el = document.getElementById('search');
    el.hidden = false;
    el.innerHTML = `<div class="box"><input id="q" placeholder="دوّر على شهادة، تدريب، مسار أو فاوتشر" autofocus><button class="iconbtn" data-close="1">✕</button></div><div id="hits"></div>`;
    const input = el.querySelector('#q');
    const hits = el.querySelector('#hits');
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { hits.innerHTML = '<p class="foot-note">اكتب حرفين على الأقل.</p>'; return; }
      const out = [];
      D.tracks.forEach(t => { if ((t.name + ' ' + t.en).toLowerCase().includes(q)) out.push({ t: 'مسار', n: t.name, s: t.en, h: '#/track/' + t.id }); });
      certs.forEach(c => { if ((c.name + ' ' + (c.code || '') + ' ' + c.provider).toLowerCase().includes(q)) out.push({ t: c.provider, n: c.name, s: c.trackName, h: '#/track/' + c.track }); });
      trainings.forEach(x => { if ((x.title + ' ' + x.provider).toLowerCase().includes(q)) out.push({ t: x.provider, n: x.title, s: x.trackName, h: '#/track/' + x.track }); });
      vouchers.forEach(v => { if ((v.name + ' ' + v.saves).toLowerCase().includes(q)) out.push({ t: 'فاوتشر', n: v.name, s: v.saves, h: '#/vouchers' }); });
      jobs.forEach(j => { if ((j.title + ' ' + j.company + ' ' + j.place + ' ' + j.level).toLowerCase().includes(q)) out.push({ t: 'وظيفة', n: j.title, s: j.company + ' · ' + j.place, h: '#/jobs' }); });
      hits.innerHTML = out.slice(0, 40).map(x => `<a class="hit" href="${x.h}"><div><b>${esc(x.n)}</b><span>${esc(x.s)}</span></div><span class="k">${esc(x.t)}</span></a>`).join('') || '<p class="foot-note">مفيش نتائج.</p>';
    };
    input.addEventListener('input', draw);
    el.addEventListener('click', e => {
      if (e.target.dataset.close) { el.hidden = true; }
      if (e.target.closest('.hit')) { el.hidden = true; }
    });
    draw();
    setTimeout(() => input.focus(), 60);
  }

  /* ---------- settings / export / import ---------- */
  function openSettings() {
    const el = document.getElementById('sheet');
    el.hidden = false;
    el.innerHTML = `<div class="inner">
      <h3>إعدادات ونسخة احتياطية</h3>
      <p>تقدمك محفوظ على الجهاز ده لوحده. صدّر نسخة لو عايز تنقله لجهاز تاني.</p>
      <div class="row"><button class="btn" id="exp">تنزيل نسخة JSON</button>
        <button class="btn ghost" id="cp">نسخ للحافظة</button></div>
      <div class="row"><label class="btn ghost" style="flex:1;justify-content:center">استيراد ملف<input id="imp" type="file" accept="application/json" hidden></label></div>
      <p id="msg" style="min-height:16px"></p>
      <button class="btn ghost" id="close" style="width:100%;justify-content:center">إغلاق</button>
    </div>`;
    const data = () => JSON.stringify({ v: 1, exported: new Date().toISOString(), progress: prog, saves }, null, 2);
    el.querySelector('#close').onclick = () => el.hidden = true;
    el.querySelector('#exp').onclick = () => {
      const blob = new Blob([data()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'cloudtracks-backup.json'; a.click();
      URL.revokeObjectURL(a.href);
    };
    el.querySelector('#cp').onclick = async () => {
      try { await navigator.clipboard.writeText(data()); el.querySelector('#msg').textContent = 'اتنسخ.'; }
      catch (e) { el.querySelector('#msg').textContent = 'المتصفح رفض النسخ، استخدم التنزيل.'; }
    };
    el.querySelector('#imp').onchange = ev => {
      const f = ev.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const j = JSON.parse(rd.result);
          if (j.progress) { prog = j.progress; saveProg(); }
          if (j.saves) { saves = j.saves; saveSaves(); }
          el.querySelector('#msg').textContent = 'تم الاستيراد.';
          setTimeout(() => { el.hidden = true; render(); }, 700);
        } catch (err) { el.querySelector('#msg').textContent = 'الملف مش صالح.'; }
      };
      rd.readAsText(f);
    };
    el.onclick = e => { if (e.target === el) el.hidden = true; };
  }

  /* ---------- boot ---------- */
  window.addEventListener('hashchange', render);
  render();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
