/* Cloud Tracks v2 */
(function () {
  const D = window.DATA;
  const P = {}; D.providers.forEach(p => P[p.id] = p);
  const asArr = v => (Array.isArray(v) ? v : []);
  const firstOf = (o, keys) => { for (const k of keys) if (o && o[k] != null) return o[k]; return null; };

  /* ---------- taxonomy: data may arrive flat, grouped by a field, or split in two lists ---------- */
  (function normalizeTaxonomy() {
    if (!asArr(D.tracks).length) {
      const prep = asArr(firstOf(D, ['prerequisites', 'foundations', 'basics', 'prepTracks', 'prep']));
      const career = asArr(firstOf(D, ['careerTracks', 'jobTracks', 'careers', 'specializations', 'career']));
      D.tracks = prep.map(t => Object.assign({}, t, { __group: 'prep' }))
        .concat(career.map(t => Object.assign({}, t, { __group: 'career' })));
    }
    const groups = asArr(firstOf(D, ['groups', 'trackGroups', 'taxonomy', 'sections', 'trackSections']));
    const byId = {};
    groups.forEach(g => asArr(firstOf(g, ['tracks', 'trackIds', 'items', 'ids'])).forEach(x => {
      const id = typeof x === 'string' ? x : (x && (x.id || x.track));
      if (id) byId[id] = g;
    }));
    D.tracks.forEach(t => {
      const g = byId[t.id];
      if (!g) return;
      t.__group = firstOf(g, ['id', 'key', 'kind', 'type', 'slug']) || t.__group;
      t.__groupLabel = firstOf(g, ['name', 'title', 'label']);
      t.__groupSub = firstOf(g, ['desc', 'description', 'sub', 'tagline', 'note']);
    });
  })();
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

  /* ---------- private profile + explainable matching ---------- */
  const PROFILE_KEY = 'ct.profile.v1';
  const PROFILE_MAX_AGE = 120;
  const LEVEL = { graduate: 'خريج جديد', junior: 'Junior', mid: 'Mid', senior: 'Senior', lead: 'Lead' };
  const MODE = { remote: 'ريموت', hybrid: 'هجين', onsite: 'من المكتب' };
  const ROLE = {
    security: ['أمن الكلاود', /\b(security|cybersecurity|cyber|devsecops)\b|أمن|تأمين/i],
    devops: ['DevOps', /\b(devops|devsecops|platform)\b|CI\/CD/i],
    sre: ['SRE', /\b(sre|site reliability)\b/i],
    cloud: ['هندسة الكلاود', /\b(cloud (engineer|engineering)|hosting engineer|infrastructure engineer)\b|هندسة الكلاود/i],
    network: ['شبكات الكلاود', /\b(network|networking)\b|شبكات/i],
    software: ['هندسة البرمجيات', /\b(software|developer)\b|برمجيات/i],
    support: ['دعم الكلاود', /\b(support)\b|دعم/i],
    architecture: ['معمارية الكلاود', /\b(architect|architecture)\b|معمارية/i],
    data: ['هندسة البيانات', /\b(data (engineer|engineering)|analytics)\b|هندسة البيانات/i]
  };
  const TECH = {
    AWS: /\b(AWS|Amazon Web Services)\b/i, Azure: /\bAzure\b/i, GCP: /\b(GCP|Google Cloud)\b/i,
    OCI: /\b(OCI|Oracle Cloud)\b/i, Kubernetes: /\b(Kubernetes|K8s)\b/i, Terraform: /\bTerraform\b/i,
    Linux: /\b(Linux|Ubuntu)\b/i, Python: /\bPython\b/i, PowerShell: /\bPowerShell\b/i,
    VMware: /\bVMware\b/i, Docker: /\bDocker\b/i, 'CI/CD': /\bCI\s*\/\s*CD\b/i,
    IAM: /\b(IAM|identity and access management)\b/i, SIEM: /\bSIEM\b/i
  };
  const clean = value => typeof value === 'string' ? value.trim().slice(0, 100) : '';
  const uniq = values => [...new Set(values.filter(Boolean))];
  const split = text => clean(text).split(/[,،;\n]/).map(clean).filter(Boolean);
  const asList = value => uniq(Array.isArray(value) ? value.slice(0, 32).map(clean) : split(value));
  const norm = text => clean(text).normalize('NFKC').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');
  const techNames = text => Object.keys(TECH).filter(k => TECH[k].test(text));
  const profileSkills = value => uniq(asList(value).flatMap(text => techNames(text).length ? techNames(text) : [text]));
  const cities = text => {
    const val = norm(text);
    if (/cairo|القاهر/.test(val)) return 'cairo';
    if (/giza|الجيز/.test(val)) return 'giza';
    if (/alexandria|اسكندري/.test(val)) return 'alexandria';
    if (/kafr.{0,5}(el.?|ash.?)?shei?kh|كفر الشيخ/.test(val)) return 'kafr';
    return '';
  };
  const egypt = text => /\begypt\b|مصر/.test(norm(text));
  function isoDate(text) {
    if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return '';
    const d = new Date(text + 'T00:00:00Z');
    return Number.isFinite(+d) && d.toISOString().slice(0, 10) === text ? text : '';
  }
  function sanitizeProfile(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const years = typeof raw.years === 'number' && Number.isFinite(raw.years) && raw.years >= 0 && raw.years <= 60 ? raw.years : null;
    const p = {
      level: Object.hasOwn(LEVEL, raw.level) ? raw.level : '',
      roles: asList(raw.roles).filter(r => Object.hasOwn(ROLE, r)),
      skills: profileSkills(raw.skills), years,
      location: clean(raw.location),
      modes: asList(raw.modes).filter(m => Object.hasOwn(MODE, m)),
      updated: isoDate(raw.updated)
    };
    return p.level && p.roles.length && p.skills.length && p.location && p.modes.length && p.years !== null ? p : null;
  }
  let profile = sanitizeProfile(LS.get(PROFILE_KEY, null));
  function activeProfile() {
    if (!profile || !profile.updated) return null;
    const age = Math.round((Date.parse(todayISO()) - Date.parse(profile.updated)) / DAY);
    return age >= 0 && age <= PROFILE_MAX_AGE ? profile : null;
  }
  function matchJob(j, p) {
    if (!p) return null;
    const levels = Object.keys(LEVEL);
    const jobLevels = asList(j.levels).filter(l => levels.includes(l));
    if (!jobLevels.length) {
      const text = String(j.level || j.title || '');
      // An organisational grade such as "Senior Associate" does not give a reliable seniority floor.
      if (!/senior associate/i.test(text)) {
        for (const [key, hint] of [['graduate', /\bgraduate\b/i], ['junior', /\bjunior\b|entry.level/i], ['mid', /\bmid\b|\bmiddle\b/i], ['senior', /\bsenior\b/i], ['lead', /\b(lead|principal|staff)\b/i]])
          if (hint.test(text)) jobLevels.push(key);
      }
    }
    const yrTag = String(j.level || '').match(/(\d{1,2})\s*\+?\s*(?:سنوات|سنة|years?)/i);
    const minYears = Number.isFinite(j.minYears) && j.minYears >= 0 ? j.minYears : yrTag ? Number(yrTag[1]) : null;
    const rawJobMode = clean(j.mode).toLowerCase();
    const mode = Object.hasOwn(MODE, rawJobMode) ? rawJobMode : '';
    // Only clear experience and work-mode conflicts are hard stops. Missing data is not a rejection.
    if (mode && !p.modes.includes(mode)) return {fit: 'low', reason: `الوظيفة ${MODE[mode]}، وإنت مختار ${p.modes.map(k => MODE[k]).join(' أو ')}.`};
    if (minYears !== null && p.years < minYears) return {fit: 'low', reason: `الإعلان طالب ${minYears} سنة على الأقل، وخبرتك ${p.years} سنة.`};
    if (jobLevels.length && levels.indexOf(p.level) < Math.min(...jobLevels.map(l => levels.indexOf(l))))
      return {fit: 'low', reason: `مستوى الإعلان ${jobLevels.map(l => LEVEL[l]).join(' / ')}، ومستواك ${LEVEL[p.level]}.`};
    const roleTags = asList(j.roleFamilies).filter(r => Object.hasOwn(ROLE, r));
    const jobRoles = roleTags.length ? roleTags : Object.keys(ROLE).filter(r => ROLE[r][1].test(j.title || ''));
    const jobTech = asList(j.tech).length ? profileSkills(j.tech) : techNames(`${j.title || ''} ${j.note || ''}`);
    const overlap = jobTech.filter(t => p.skills.some(s => norm(s) === norm(t)));
    const sameRole = jobRoles.find(r => p.roles.includes(r));
    if (!mode) return {fit: 'maybe', reason: 'الإعلان ما وضّحش نظام الشغل.'};
    if (mode !== 'remote') {
      const where = cities(j.city || j.place);
      const base = cities(p.location);
      if (where && base && where !== base) return {fit: 'maybe', reason: `المكتب في ${clean(j.city || j.place)}، وإنت كاتب ${p.location}. راجع المشوار.`};
      if (!where || !base) return {fit: 'maybe', reason: `راجع مكان المكتب مقارنة بموقعك: ${p.location}.`};
    } else if (!(cities(j.city || j.place) && cities(j.city || j.place) === cities(p.location)) && !(egypt(j.country || j.place) && (egypt(p.location) || cities(p.location))) && !/worldwide|global|أي مكان/i.test(j.place || '') && !(j.group === 'remote' && (egypt(p.location) || cities(p.location)))) {
      return {fit: 'maybe', reason: 'اتأكد إن الإعلان بيقبل ريموت من مكانك.'};
    }
    if (!jobLevels.length && minYears === null) return {fit: 'maybe', reason: 'الإعلان ما وضّحش مستوى الخبرة بشكل كفاية.'};
    if (jobLevels.includes('graduate')) return {fit: 'maybe', reason: 'إعلان للخريجين. راجع سنة التخرّج والشروط في الإعلان.'};
    if (!sameRole) return {fit: 'maybe', reason: jobRoles.length ? `مجال الإعلان ${jobRoles.map(r => ROLE[r][0]).join(' / ')}، مش ضمن الأدوار اللي اخترتها.` : 'مجال الوظيفة مش واضح من عنوان الإعلان.'};
    if (!jobTech.length) return {fit: 'maybe', reason: `مجال ${ROLE[sameRole][0]} مناسب، والتقنيات مش واضحة في الملخّص.`};
    if (!overlap.length) return {fit: 'maybe', reason: `الإعلان بيذكر ${jobTech.slice(0, 3).join(' / ')}، ومش موجودة ضمن مهاراتك المسجّلة.`};
    return {fit: 'yes', reason: `${ROLE[sameRole][0]} ضمن أدوارك، والإعلان بيذكر ${overlap.slice(0, 2).join(' و')} اللي عندك.`};
  }
  function jobFit(j) {
    const fit = matchJob(j, activeProfile());
    const label = {yes: 'مناسب', maybe: 'ممكن', low: 'بعيد عن بروفايلك'};
    return fit ? `<div class="job-fit ${fit.fit}"><b>${label[fit.fit]}</b><span>${esc(fit.reason)}</span></div>` : '';
  }
  function profileStatus() {
    const p = activeProfile();
    return `<aside class="profile-strip"><div><b>${p ? 'ترشيحات على بروفايلك' : 'تحب تعرف أنهي وظيفة تناسبك؟'}</b><span>${p ? `آخر تحديث للبروفايل: ${esc(fmtDate(p.updated))}` : profile ? 'البروفايل قديم أو تاريخه ناقص. حدّثه عشان الترشيحات تظهر.' : 'ضيف بيانات مختصرة من الـCV عشان تشوف مدى مناسبة الوظائف.'}</span></div><a href="#/profile">${profile ? 'البروفايل' : 'ضيف بروفايلك'} <span aria-hidden="true">←</span></a></aside>`;
  }
  function profilePage() {
    const p = profile || {roles: [], skills: [], modes: []};
    const selectOptions = (dict, current) => Object.entries(dict).map(([k, name]) => `<option value="${k}" ${current === k ? 'selected' : ''}>${name}</option>`).join('');
    const choices = (dict, current, key) => Object.entries(dict).map(([k, v]) => `<label class="profile-choice"><input type="checkbox" data-${key} value="${k}" ${current.includes(k) ? 'checked' : ''}> ${Array.isArray(v) ? v[0] : v}</label>`).join('');
    return topBar() + `<section class="hero signal-hero section-hero jobs-hero">${SIGNAL}<span class="kicker" dir="ltr"><i></i> PRIVATE PROFILE</span><h1>بروفايل الوظائف</h1><p class="lede">بياناتك بتفضل في المتصفح ده. مش بنرفع الـCV أو البروفايل على الموقع.</p>
      <div class="stamp">آخر تحديث للبروفايل: <b>${p.updated ? esc(fmtDate(p.updated)) : 'لسه مفيش'}</b></div></section>
      <section class="profile-editor" aria-label="بيانات البروفايل">
        <h2>البيانات اللي بنستخدمها</h2>
        <div class="profile-grid"><label>مستواك<select id="p-level"><option value="">اختار المستوى</option>${selectOptions(LEVEL, p.level)}</select></label><label>سنين الخبرة<input id="p-years" type="number" inputmode="decimal" min="0" max="60" step="0.5" value="${p.years ?? ''}"></label></div>
        <label>موقعك<input id="p-location" maxlength="100" value="${esc(p.location)}" placeholder="المدينة والدولة"></label>
        <label>المهارات<input id="p-skills" maxlength="500" value="${esc(p.skills.join('، '))}" placeholder="مثال: AWS، Terraform، Linux"></label>
        <fieldset><legend>الأدوار اللي بتدور عليها</legend><div class="profile-choices">${choices(ROLE, p.roles, 'role')}</div></fieldset>
        <fieldset><legend>نظام الشغل اللي يناسبك</legend><div class="profile-choices">${choices(MODE, p.modes, 'mode')}</div></fieldset>
        <div class="profile-actions"><button class="btn" type="button" data-act="profile-save">احفظ على الجهاز</button><a class="btn ghost" href="#/jobs">شوف الوظائف</a></div>
        <p id="profile-msg" role="status" aria-live="polite"></p>
        <div class="profile-transfer"><label>أو استورد ملف بروفايل JSON<input id="p-import" type="file" accept=".json,application/json"></label>
        ${profile ? '<button class="btn ghost" type="button" data-act="profile-delete">امسح البروفايل من الجهاز</button>' : ''}</div>
      </section>
      <details class="profile-rules"><summary>إزاي بنقول الوظيفة مناسبة؟</summary><p>ده فلتر بقواعد ثابتة. بنقارن مستوى وخبرة الإعلان بتاعتك، ونشوف إذا كان نظام ومكان الشغل يناسباك. بعدها بنقارن الدور اللي ظاهر من عنوان الإعلان والتقنيات اللي بيذكرها الملخّص باللي سجلته. ذكر تقنية في الملخّص مش معناه إنها شرط للتقديم. لو حاجة مهمة مش واضحة، النتيجة «ممكن». لو مستوى أو خبرة أو نظام الشغل خارج اختياراتك، النتيجة «بعيد عن بروفايلك». لو البيانات متوافقة، بنقول «مناسب» مبدئيًا. القرار النهائي من شروط الإعلان، مش من الفلتر.</p><p>بنوقف الترشيحات لو البروفايل ما اتحدّثش لمدة ${PROFILE_MAX_AGE} يوم. البروفايل محفوظ على المتصفح ده بس. لو مسحت بيانات الموقع هتحتاج تضيفه من جديد.</p></details>`;
  }
  function profileMessage(text) {
    const msg = document.getElementById('profile-msg');
    if (msg) msg.textContent = text;
  }
  function persistProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); }
    catch { profileMessage('الحفظ مش متاح في المتصفح ده. البروفايل ما اتغيّرش.'); return; }
    profile = p;
    render();
    profileMessage(activeProfile() ? 'اتحفظ هنا على الجهاز.' : 'اتحفظ هنا، بس حدّث التاريخ والبيانات عشان الترشيحات تظهر.');
  }

  /* ---------- routing ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [page, arg, sub] = h.split('/');
    return { page: page || 'home', arg: arg || '', sub: sub || '' };
  }

  const BRIEFCASE = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M3 12a19 19 0 0 0 18 0m-9 1v3"/></svg>';
  const SEARCH = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg>';
  const DOTS = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>';
  const SIGNAL = `<svg class="signal" viewBox="0 0 180 180" aria-hidden="true">
    <circle cx="90" cy="90" r="75"/><circle cx="90" cy="90" r="55"/><circle cx="90" cy="90" r="31"/>
    <path d="M15 90h150M90 15v150M37 37l106 106m0-106L37 143" class="signal-grid"/>
    <path class="signal-orbit" d="M30 110 57 109 74 71 91 82 111 47 146 48"/>
    <path class="signal-sweep" d="M90 90 26 50A76 76 0 0 1 90 14Z"/>
    <circle class="signal-node" cx="57" cy="109" r="3"/><circle class="signal-node" cx="74" cy="71" r="3"/>
    <circle class="signal-node" cx="111" cy="47" r="5"/><circle class="signal-node" cx="146" cy="48" r="2.5"/>
    </svg>`;


  /* ---------- per-track identity ---------- */
  const MOTIF_RULES = [
    ['blueprint', /إصدار|version control|\bgit\b/i],
    ['shield', /secur|أمن|تأمين|cyber|pentest|devsecops/i],
    ['neural', /(^|[^a-z])(ai|ml)([^a-z]|$)|machine learning|ذكاء|genai|aiml/i],
    ['lattice', /data|بيانات|analytic|warehouse/i],
    ['cubes', /container|kubernet|k8s|docker|حاوي/i],
    ['pipeline', /devops|platform|\bsre\b|ci.?cd|أتمتة|serverless|تطوير|develop|function/i],
    ['terminal', /linux|network|شبك|لينكس|sysadmin|operations|support|دعم|infra|script|برمج|سكربت|python|bash/i],
    ['blueprint', /architect|معمار|solution design|migrat|ترحيل|\bgit\b|إصدار|version/i],
    ['compass', /found|أساس|intro|start|بداية|core|fundamental/i]
  ];
  const MOTIF_ORDER = ['compass', 'terminal', 'cubes', 'pipeline', 'shield', 'lattice', 'neural', 'blueprint'];
  const MOTIF_META = {
    compass: { label: 'COMPASS', variant: 'orbit' },
    terminal: { label: 'TERMINAL', variant: 'band' },
    cubes: { label: 'STACK', variant: 'grid' },
    pipeline: { label: 'PIPELINE', variant: 'band', mod: 'foot' },
    shield: { label: 'SHIELD', variant: 'side' },
    lattice: { label: 'LATTICE', variant: 'grid', mod: 'flip' },
    neural: { label: 'NEURAL', variant: 'side', mod: 'flip' },
    blueprint: { label: 'BLUEPRINT', variant: 'orbit', mod: 'flip' }
  };
  const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 1.6}" class="node"/>`;
  const MOTIF_SVG = {
    compass: `<svg viewBox="0 0 120 120" class="motif motif--compass" aria-hidden="true">
      <circle cx="60" cy="60" r="46" class="ring"/><circle cx="60" cy="60" r="29" class="ring ring--2"/>
      <path class="tick" d="M60 6v9M60 105v9M6 60h9M105 60h9M22 22l6 6M92 92l6 6M98 22l-6 6M28 92l-6 6"/>
      <path class="needle" d="M60 26 70 60 60 94 50 60Z"/>${dot(60, 60, 2.6)}</svg>`,
    terminal: `<svg viewBox="0 0 120 120" class="motif motif--terminal" aria-hidden="true">
      <rect x="12" y="24" width="96" height="72" rx="9" class="frame"/>
      <path class="line" d="M12 39h96"/>${dot(22, 32, 2.2)}${dot(31, 32, 2.2)}${dot(40, 32, 2.2)}
      <path class="prompt" d="M28 55l11 9-11 9"/><path class="line" d="M48 73h26"/>
      <rect x="81" y="67" width="11" height="11" rx="1.5" class="cursor"/></svg>`,
    cubes: `<svg viewBox="0 0 120 120" class="motif motif--cubes" aria-hidden="true">
      <path class="frame" d="M60 50l27 15v27L60 107 33 92V65Z"/>
      <path class="line" d="M33 65l27 15 27-15M60 80v27"/>
      <path class="frame ghost" d="M60 28l27 15v19L60 77 33 62V43Z"/>
      <path class="line ghost" d="M33 43l27 15 27-15"/>
      <path class="frame ghost2" d="M60 8l20 11v13L60 43 40 32V19Z"/></svg>`,
    pipeline: `<svg viewBox="0 0 120 120" class="motif motif--pipeline" aria-hidden="true">
      <path class="flow" d="M10 60h20l10-18 12 36 10-18h18"/>
      <path class="arrow" d="M86 40l14 20-14 20"/>
      ${dot(10, 60, 3.4)}${dot(60, 60, 3.4)}${dot(86, 60, 2.6)}
      <path class="line ghost" d="M12 92h96"/></svg>`,
    shield: `<svg viewBox="0 0 120 120" class="motif motif--shield" aria-hidden="true">
      <path class="frame" d="M60 8l36 13v31c0 23-15 38-36 48C39 90 24 75 24 52V21Z"/>
      <path class="line" d="M60 30l22 8v17c0 14-9 24-22 31-13-7-22-17-22-31V38Z"/>
      <circle cx="60" cy="57" r="15" class="ring"/><path class="sweep" d="M60 57V42a15 15 0 0 1 13 7.5Z"/>${dot(60, 57, 2.4)}</svg>`,
    lattice: `<svg viewBox="0 0 120 120" class="motif motif--lattice" aria-hidden="true">
      <g class="dots">${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5].map(c => dot(18 + c * 17, 20 + r * 12, 1.2)).join('')).join('')}</g>
      <path class="line" d="M14 96h92"/>
      <rect class="bar" x="24" y="70" width="13" height="26" rx="2"/><rect class="bar" x="45" y="56" width="13" height="40" rx="2"/>
      <rect class="bar" x="66" y="40" width="13" height="56" rx="2"/><rect class="bar" x="87" y="62" width="13" height="34" rx="2"/>
      <path class="trend" d="M30 70 51 56 72 40 93 62"/></svg>`,
    neural: `<svg viewBox="0 0 120 120" class="motif motif--neural" aria-hidden="true">
      <path class="edge" d="M28 32 60 60 92 30M28 88 60 60 92 90M60 60V20M60 60v40M28 32v56M92 30v60"/>
      ${dot(28, 32, 4.4)}${dot(28, 88, 4.4)}${dot(60, 20, 4.4)}${dot(60, 60, 6)}${dot(92, 30, 4.4)}${dot(92, 90, 4.4)}${dot(60, 100, 4.4)}</svg>`,
    blueprint: `<svg viewBox="0 0 120 120" class="motif motif--blueprint" aria-hidden="true">
      <path class="frame" d="M16 98V32h42v66M58 58h46v40H58"/>
      <path class="line" d="M16 32l14-12h42v12M58 58l10-8h36v8"/>
      <path class="line dash" d="M16 46h42M58 72h46M16 74h42"/>
      <path class="dim" d="M20 106h34M62 106h38"/></svg>`
  };
  const IDENT = new Map();
  function baseMotif(t) {
    const text = [t.id, t.en, t.name].filter(Boolean).join(' ');
    for (const [key, re] of MOTIF_RULES) if (re.test(text)) return key;
    let h = 0; const seed = String(t.id || t.name || '');
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    return MOTIF_ORDER[h % MOTIF_ORDER.length];
  }
  function trackIdentity(t) {
    if (IDENT.has(t.id)) return IDENT.get(t.id);
    const motif = baseMotif(t), meta = MOTIF_META[motif];
    return { motif, variant: meta.variant, mod: meta.mod || '', label: meta.label };
  }
  const modClass = mod => (mod ? mod.split(' ').map(x => ' th--' + x).join('') : '');
  /* 16 tracks share 8 motifs: give each track its own composition so no two heroes match */
  (function assignIdentities() {
    const used = new Set();
    const VARIANTS = ['orbit', 'band', 'side', 'grid'];
    const MODS = ['', 'flip', 'foot', 'flip foot'];
    D.tracks.forEach(t => {
      const motif = baseMotif(t), meta = MOTIF_META[motif];
      let v = meta.variant, m = meta.mod || '', step = 0;
      const key = (vv, mm) => vv + '|' + mm;
      while (used.has(key(v, m)) && step < 24) {
        m = MODS[step % MODS.length];
        if (step % MODS.length === MODS.length - 1) v = VARIANTS[(VARIANTS.indexOf(v) + 1) % VARIANTS.length];
        step++;
      }
      used.add(key(v, m));
      IDENT.set(t.id, { motif, variant: v, mod: m, label: meta.label });
    });
  })();

  /* ---------- provider scoping: a track shows one provider at a time ---------- */
  const providerNameOf = pid => (P[pid] ? P[pid].name : pid);
  const providerShort = pid => (P[pid] ? P[pid].short : pid);
  function trackProviders(t) {
    const seen = new Set();
    Object.keys(t.ladder || {}).forEach(p => { if ((t.ladder[p] || []).length) seen.add(p); });
    (t.lanes || []).forEach(l => Object.keys(l.ladder || {}).forEach(p => { if ((l.ladder[p] || []).length) seen.add(p); }));
    return D.providers.map(p => p.id).filter(id => seen.has(id)).concat([...seen].filter(id => !P[id]));
  }
  function certCard(c, key, t) {
    const done = isDone(key);
    const costLine = String(c.costToYou || '').trim();
    const freeish = /مجان|مشمول|فاوتشر/.test(costLine) && !/^مفيش فاوتشر/.test(costLine);
    const fr = c.freeRoute && t ? findStep(t, c.freeRoute) : null;
    return `<article class="cert certcard ${done ? 'done' : ''}" id="cert-${esc(key).replace(/[^a-z0-9]/gi, '-')}">
      <div class="chead"><h4>${esc(c.name)}</h4>${c.code ? `<span class="code">${esc(c.code)}</span>` : ''}</div>
      ${c.note ? `<p>${esc(c.note)}</p>` : ''}
      ${costLine ? `<div class="costline ${freeish ? 'free' : ''}">${esc(costLine)}</div>` : ''}
      ${fr ? `<button type="button" class="freelink" data-act="goto" data-target="${fr.id}">المهارة نفسها موجودة في الطريق المجاني: <b>${esc(c.freeRoute)}</b></button>` : ''}
      ${vouchersBlock(c)}
      ${routesBlock(c)}
      <div class="cfoot">
        <span class="lvl">${esc(c.level || '')}</span>
        <a class="go" href="${esc(c.link)}" target="_blank" rel="noopener">الصفحة ↗</a>
        <button data-act="saved" data-key="${esc(key)}" data-on="${saves[key] ? 1 : 0}">${saves[key] ? 'محفوظة ★' : 'حفظ'}</button>
        <button class="${done ? 'on' : ''}" data-act="done" data-key="${esc(key)}" data-on="${done ? 1 : 0}">${done ? 'خلصتها ✓' : 'خلصتها'}</button>
      </div>
    </article>`;
  }
  const providerAllows = (item, pid) => !Array.isArray(item.providers) || !item.providers.length || item.providers.includes(pid);
  function trainingCard(tr) {
    return `<div class="cert traincard">
      <div class="chead"><h4>${esc(tr.title)}</h4></div>
      <div class="code">${esc(tr.provider)}${tr.level ? ' · ' + esc(tr.level) : ''}${tr.length ? ' · ' + esc(tr.length) : ''}${tr.released ? ' · جديد ' + esc(tr.released) : ''}</div>
      ${tr.note ? `<p>${esc(tr.note)}</p>` : ''}
      <div class="cfoot"><span class="lvl">${esc(tr.cost || '')}</span>
        <a class="go" href="${esc(tr.link)}" target="_blank" rel="noopener">الصفحة ↗</a></div>
      ${routesBlock(tr)}
    </div>`;
  }
  function certsFor(t, pid) {
    const list = (t.ladder && t.ladder[pid]) || [];
    const lanes = (t.lanes || []).map(l => ({ lane: l, list: (l.ladder && l.ladder[pid]) || [] })).filter(x => x.list.length);
    const count = list.length + lanes.reduce((n, x) => n + x.list.length, 0);
    return { list, lanes, count };
  }
  const certCount = (t, pid) => certsFor(t, pid).count;
  function certsSection(t, pid) {
    const { list, lanes, count } = certsFor(t, pid);
    const name = providerNameOf(pid);
    const vouchersFor = vouchers.filter(v => v.provider === pid && v.status !== 'closed');
    if (!count) return `<div class="empty">مفيش شهادات ${esc(name)} في المسار ده لسه.</div>`;
    return `<div class="certgrid">
      ${list.map(c => certCard(c, t.id + '|' + pid + '|' + c.name, t)).join('')}
      ${lanes.map(({ lane, list: items }) => `<div class="lanegroup"><h3 class="lanehead">${esc(lane.name)}</h3>
        ${lane.tagline ? `<p class="laneled">${esc(lane.tagline)}</p>` : ''}
        ${items.map(c => certCard(c, t.id + '|' + lane.id + '|' + pid + '|' + c.name, t)).join('')}</div>`).join('')}
    </div>
    ${vouchersFor.length ? `<section class="sec"><div class="sechead"><h2>فاوتشرز ${esc(providerShort(pid))}</h2><a href="#/vouchers">الكل</a></div>
      ${vouchersFor.slice(0, 2).map(voucherCard).join('')}</section>` : ''}`;
  }
  function trainingsSection(t, pid) {
    const own = (t.trainings || []).filter(tr => providerAllows(tr, pid));
    const laneTr = (t.lanes || []).map(l => ({ lane: l, list: (l.trainings || []).filter(tr => providerAllows(tr, pid)) })).filter(x => x.list.length);
    const name = providerNameOf(pid);
    if (!own.length && !laneTr.length) return `<div class="empty">مفيش تدريبات ${esc(name)} في المسار ده.</div>`;
    return `<div class="traingrid">
      ${own.length ? `<section class="sec"><div class="sechead"><h2>تدريبات المسار</h2><span class="scount">${own.length} تدريب</span></div>
        <p class="laneled">كورسات على منصات زي Coursera وManara وTryHackMe، مش شهادات مزود كلاود.</p>
        <div class="trainwrap">${own.map(trainingCard).join('')}</div></section>` : ''}
      ${laneTr.map(({ lane, list }) => `<section class="sec"><div class="sechead"><h2>${esc(lane.name)}</h2><span class="scount">${list.length} تدريب</span></div>
        <div class="trainwrap">${list.map(trainingCard).join('')}</div></section>`).join('')}
    </div>`;
  }

  function topBar(title) {
    return `<header class="top">
      <a class="brand" href="#/" aria-label="Cloud Tracks، الرئيسية"><span class="brandmark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M6 23h5l5-7 4 1 6-9"/><circle cx="26" cy="8" r="2"/></svg></span><div><b dir="ltr">${esc(title || 'CLOUD TRACKS')}</b><span>مسارات الكلاود</span></div></a>
      <button class="iconbtn" data-act="search" aria-label="بحث">${SEARCH}</button>
      <button class="iconbtn" data-act="settings" aria-label="إعدادات">${DOTS}</button>
    </header>`;
  }

  function home() {
    const n = newItems().slice(0, 6);
    return topBar() + `
    <section class="hero signal-hero home-hero">
      ${SIGNAL}
      <div class="signal-content">
        <span class="kicker" dir="ltr"><i></i> THE CLOUD MAP</span>
        <h1>طريقك في<br><em>الكلاود</em> يبدأ هنا</h1>
        <p class="lede">اعرف تبدأ منين. اختار مسار، وتابع الشهادات والتدريبات خطوة بخطوة.</p>
        <a class="hero-cta" href="#/tracks">استكشف المسارات <span aria-hidden="true">←</span></a>
      </div>
      <div class="signal-footer"><span>آخر تحديث للشهادات والتدريبات</span><b>${esc(D.updatedLabel || D.updated)}</b></div>
    </section>

    <a class="job-entry" href="#/jobs">
      <span class="job-entry-icon">${BRIEFCASE}</span>
      <span class="job-entry-text"><strong>وظائف الكلاود</strong><span>فرص في مصر وريموت${jobs.length ? ` · ${jobs.length} في القائمة` : ''}</span></span>
      <span class="job-entry-arrow" aria-hidden="true">←</span>
    </a>

    ${n.length ? `<section class="sec"><div class="sechead"><h2>آخر التحديثات</h2><a href="#/new">كل التحديثات ←</a></div>
      <div class="rail">${n.map(x => `<a class="newcard" href="${x.href}">
        <div class="tag">${esc(x.kind)} · ${esc(x.date)}</div>
        <h3>${esc(x.title)}</h3><p>${esc(x.sub)}</p>
        <div class="meta"><span>${esc(P[x.provider] ? P[x.provider].name : '')}</span></div></a>`).join('')}</div></section>` : ''}

    ${startCard()}
    <section class="sec"><div class="sechead"><h2>الخريطة</h2><a href="#/tracks">الكل</a></div>
      ${mapBlock(9)}</section>

    <section class="sec"><div class="sechead"><h2>أحدث وظائف الكلاود</h2><a href="#/jobs">كل الوظائف ←</a></div>
      <div class="jlist">${jobs.slice(0, 3).map(j => jobCard(j)).join('') || '<div class="empty">مفيش وظائف متحققة دلوقتي.</div>'}</div>
      <p class="jn">${esc(J.note || '')}</p></section>

    <section class="sec"><div class="sechead"><h2>فاوتشرز مفتوحة</h2><a href="#/vouchers">الكل</a></div>
      ${vouchers.filter(v => v.status !== 'closed').slice(0, 3).map(v => voucherCard(v)).join('')}</section>

    <p class="foot-note">تاريخ تحديث بيانات الشهادات والتدريبات والفاوتشرز: ${esc(D.updated)}. اتأكد من السعر والشروط على الصفحة الرسمية قبل التسجيل.</p>`;
  }

  /* ---------- two-tier taxonomy: prerequisites vs career tracks ---------- */
  const GROUP_FIELDS = ['group', 'groupId', 'group_id', 'groupKey', 'groupName', 'section', 'tier', 'category', 'family', 'kind'];
  const PREP_RE = /prereq|prep\b|foundation|fundamental|basics?\b|beginner|essentials|starter|core|أساس|تأسيس|مبتدئ|بداية/i;
  const PREP_TOPIC_RE = /found|fundamental|أساس|linux|لينكس|network|شبك|script|برمج|python|bash|powershell|\bgit\b|version control|terminal|سطر الأوامر/i;
  function groupOf(t) {
    let raw = t.__group;
    if (raw == null) for (const k of GROUP_FIELDS) { const v = t[k]; if (typeof v === 'string' && v.trim()) { raw = v; break; } }
    const text = String(raw == null ? '' : raw);
    const kind = PREP_RE.test(text) ? 'prep'
      : (text ? 'career' : (PREP_TOPIC_RE.test([t.id, t.en, t.name].filter(Boolean).join(' ')) ? 'prep' : 'career'));
    return {
      id: text || kind,
      kind,
      label: t.__groupLabel || (kind === 'prep' ? 'الأساسيات' : 'مسارات الوظائف'),
      sub: t.__groupSub || (kind === 'prep'
        ? 'قبل ما تختار مسار وظيفة: أساسيات الكلاود، لينكس، الشبكات، السكربتنج وGit.'
        : 'مسارات حسب الوظيفة نفسها، من الحاويات لحد معمارية الحلول.')
    };
  }
  function groupedTracks() {
    const map = new Map();
    const order = [];
    const ensure = (id, label, sub, kind) => {
      if (!map.has(id)) { map.set(id, { id, kind, label, sub, tracks: [] }); order.push(id); }
      const g = map.get(id);
      if (label && !g.labelSet) { g.label = label; g.labelSet = true; }
      if (sub && !g.subSet) { g.sub = sub; g.subSet = true; }
      return g;
    };
    asArr(firstOf(D, ['groups', 'trackGroups', 'taxonomy', 'sections'])).forEach((g, i) => {
      const id = String(firstOf(g, ['id', 'key', 'kind', 'slug', 'type']) || ('g' + i));
      const label = firstOf(g, ['name', 'title', 'label']) || (PREP_RE.test(id) ? 'الأساسيات' : 'مسارات الوظائف');
      const sub = firstOf(g, ['note', 'desc', 'description', 'sub', 'tagline']) || '';
      const en = firstOf(g, ['en', 'enName', 'english', 'title_en']) || '';
      const bucket = ensure(id, label, sub, PREP_RE.test(id) ? 'prep' : 'career');
      bucket.labelSet = true; if (sub) bucket.subSet = true;
      if (en) bucket.en = en;
    });
    D.tracks.forEach(t => {
      const g = groupOf(t);
      ensure(g.id, g.label, g.sub, g.kind).tracks.push(t);
    });
    return order.map(id => map.get(id)).filter(g => g.tracks.length);
  }
  const tracksInOrder = () => groupedTracks().reduce((a, g) => a.concat(g.tracks), []);
  function groupHead(g, count) {
    return `<div class="ghead ghead--${g.kind}"><div><h2>${esc(g.label)}</h2><p>${esc(g.sub)}</p></div>${count ? `<span class="gcount">${esc(count)}</span>` : ''}</div>`;
  }
  function prepCard(t) {
    const pr = trackProgress(t);
    const idn = trackIdentity(t);
    const provs = trackProviders(t).map(p => providerShort(p)).join(' · ');
    return `<a class="pcard" href="#/track/${esc(t.id)}" style="--hue:${esc(t.hue || '#b8ed8a')}">
      <span class="pcard-motif" aria-hidden="true">${MOTIF_SVG[idn.motif]}</span>
      <span class="pcard-body"><b>${esc(t.name)}</b><i>${esc(provs)}</i></span>
      <span class="pcard-prog"><b>${pr.done}/${pr.total}</b><span class="prog"><i data-w="${pr.pct}" style="width:${pr.pct}%"></i></span></span>
    </a>`;
  }

  /* ---------- alternative learning routes for one certification ---------- */
  const ROUTE_KEYS = ['routes', 'alternatives', 'altRoutes', 'paths', 'learning', 'learn', 'resources', 'ways', 'options', 'study'];
  function normRoute(r) {
    if (typeof r === 'string') return { title: r, url: /^https?:/i.test(r) ? r : '', provider: '', meta: '', included: false };
    if (!r || typeof r !== 'object') return null;
    const title = firstOf(r, ['title', 'name', 'label', 'text', 'route']);
    const url = firstOf(r, ['link', 'url', 'href']);
    const provider = firstOf(r, ['kind', 'provider', 'platform', 'vendor', 'source', 'by']);
    const meta = [firstOf(r, ['length', 'duration', 'hours', 'time', 'weeks']),
      firstOf(r, ['level', 'type', 'format']),
      firstOf(r, ['price', 'cost', 'fee'])].filter(Boolean).join(' · ');
    if (!title && !url) return null;
    return { title: String(title || url), url: url ? String(url) : '',
      provider: provider && provider !== title ? String(provider) : '', meta, included: r.included === true };
  }
  function routesOf(item) {
    for (const k of ROUTE_KEYS) {
      const v = item && item[k];
      if (Array.isArray(v) && v.length) return v.map(normRoute).filter(Boolean);
      if (v && typeof v === 'object') { const one = normRoute(v); if (one) return [one]; }
    }
    return [];
  }
  function routesBlock(item) {
    const rs = routesOf(item);
    if (!rs.length) return '';
    const allIn = rs.every(r => r.included);
    return `<details class="routes"><summary><span class="rnum">${rs.length}</span> طرق تانية للتحضير${allIn ? '<span class="rinc">داخل اشتراكك</span>' : ''}</summary><ul>${rs.map(r => `<li>
      ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>` : `<span class="rtitle">${esc(r.title)}</span>`}
      <span class="rmeta">${esc([r.provider, r.meta].filter(Boolean).join(' · '))}${r.included ? '<i class="rinc-i">مشترك ✓</i>' : ''}</span></li>`).join('')}</ul></details>`;
  }

  const ROUTE_LIST_KEYS = ['path', 'route', 'steps', 'freeRoute', 'routeSteps', 'learningRoute', 'curriculum'];
  function routeSteps(t) {
    for (const k of ROUTE_LIST_KEYS) {
      const v = t && t[k];
      if (Array.isArray(v) && v.length) {
        return v.filter(x => x && (x.title || x.link)).map((x, i) => {
          const r = normRoute(x) || { title: '', url: '', provider: '', meta: '', included: false };
          return Object.assign({}, r, {
            i,
            included: x.included === true || r.included,
            note: x.note || x.desc || '',
            level: x.level || '',
            length: x.length || x.duration || '',
            cost: x.cost || '',
            resources: Array.isArray(x.resources) ? x.resources : [],
            meta: [x.level, x.length].filter(Boolean).join(' · ')
          });
        }).filter(s => s.title);
      }
    }
    return [];
  }
  const stepKey = (t, i) => t.id + '|r|' + i;
  function routeProgress(t, steps) {
    const done = steps.filter((s) => isDone(stepKey(t, s.i))).length;
    return { done, total: steps.length, pct: steps.length ? Math.round(done / steps.length * 100) : 0 };
  }

  function stepId(t, i, lane) { return 'st-' + esc(t.id) + (lane ? '-' + esc(lane) : '') + '-' + i; }
  function findStep(t, title) {
    if (!title) return null;
    const key = String(title).trim();
    const hit = (list, lane) => list.find(s => s.title === key);
    const main = hit(routeSteps(t));
    if (main) return { id: stepId(t, main.i) };
    for (const l of t.lanes || []) {
      const inLane = hit(routeSteps(l));
      if (inLane) return { id: stepId(t, inLane.i, l.id) };
    }
    return null;
  }
  function vouchersBlock(c) {
    const vs = Array.isArray(c.vouchers) ? c.vouchers.filter(v => v && v.name) : [];
    if (!vs.length) return '';
    return `<details class="vouch"><summary><span class="rnum v">${vs.length}</span> طرق تغطية التكلفة</summary><ul>${vs.map(v => `<li>
      ${v.link ? `<a href="${esc(v.link)}" target="_blank" rel="noopener">${esc(v.name)}</a>` : `<span class="rtitle">${esc(v.name)}</span>`}
      ${v.note ? `<span class="rmeta">${esc(v.note)}</span>` : ''}</li>`).join('')}</ul></details>`;
  }
  function lanePath(lane, t) {
    const steps = routeSteps(lane);
    if (!steps.length) return '';
    const done = steps.filter(s => isDone(stepKey(t, s.i))).length;
    return `<div class="lpath">${steps.map(s => {
      const key = stepKey(t, s.i), d = isDone(key);
      return `<div class="lstep ${d ? 'done' : ''}" id="${stepId(t, s.i, lane.id)}">
        <span class="lnum">${d ? '✓' : s.i + 1}</span>
        <div><h5>${esc(s.title)}</h5><div class="pmeta">${s.provider ? `<span class="pkind">${esc(s.provider)}</span>` : ''}${s.included ? '<span class="rinc">مشمول</span>' : ''}${s.meta ? `<span class="plen">${esc(s.meta)}</span>` : ''}</div></div>
        <button data-act="done" data-key="${esc(key)}" data-on="${d ? 1 : 0}">${d ? '✓' : 'خلصتها'}</button></div>`;
    }).join('')}</div>`;
  }

  function trackCard(t) {
    const pr = trackProgress(t);
    const provs = Object.keys(t.ladder || {});
    const idn = trackIdentity(t);
    return `<a class="tcard" href="#/track/${t.id}" data-variant="${idn.variant}${modClass(idn.mod)}" style="--hue:${esc(t.hue)}">
      <span class="tcard-motif" aria-hidden="true">${MOTIF_SVG[idn.motif]}</span>
      <div class="row"><div><h3>${esc(t.name)}</h3><div class="en">${esc(t.en)}</div></div></div>
      <p class="sum">${esc(t.tagline)}</p>
      <div class="bar">${provs.map(p => `<span class="pill">${esc(P[p] ? P[p].short : p)}</span>`).join('')}
        <span class="pill hue">${pr.done}/${pr.total}</span></div>
      ${nextStep(t) ? `<div class="next">الخطوة اللي بعدك: ${esc(nextStep(t))}</div>` : ''}
      <div class="prog"><i data-w="${pr.pct}" style="width:${pr.pct}%"></i></div>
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

  function homeGroups() {
    const gs = groupedTracks();
    if (gs.length < 2) return `<div class="trackrail">${D.tracks.map(trackCard).join('')}</div>`;
    return gs.map(g => `<div class="hgroup hgroup--${g.kind}">
      <div class="ghead ghead--${g.kind} ghead--slim"><div><h2>${esc(g.label)}</h2></div><span class="gcount">${g.tracks.length}</span></div>
      ${g.kind === 'prep' ? `<div class="preplist">${g.tracks.map(prepCard).join('')}</div>`
        : `<div class="trackrail">${g.tracks.map(trackCard).join('')}</div>`}</div>`).join('');
  }

  function mapNode(t, kind) {
    const pr = trackProgress(t);
    const idn = trackIdentity(t);
    const steps = routeSteps(t);
    const rp = routeProgress(t, steps);
    const pct = steps.length ? rp.pct : pr.pct;
    const segs = 6;
    const lit = Math.round(pct / 100 * segs);
    return `<a class="mapnode mapnode--${kind}" href="#/track/${esc(t.id)}" style="--hue:${esc(t.hue || '#b8ed8a')};--i:${D.tracks.indexOf(t) % 6}">
      <span class="mapdot" aria-hidden="true"></span>
      <span class="mn-motif" aria-hidden="true">${MOTIF_SVG[idn.motif]}</span>
      <span class="mn-body">
        <span class="mn-top"><b>${esc(t.name)}</b><i dir="ltr">${esc(t.en || '')}</i></span>
        <span class="mn-meta">
          <span class="mn-seg" aria-hidden="true">${Array.from({ length: segs }, (_, i) => `<i class="${i < lit ? 'on' : ''}"></i>`).join('')}</span>
          <span class="mn-pct">${pct}%</span>
        </span>
      </span>
      <span class="mn-arrow" aria-hidden="true">←</span>
    </a>`;
  }
  function mapBlock(limit, kind, skipHead) {
    const all = groupedTracks();
    const gs = kind ? all.filter(g => g.kind === kind) : all;
    const total = gs.reduce((n, g) => n + g.tracks.length, 0);
    let shown = 0;
    return `<div class="map">
      <i class="mapline" aria-hidden="true"></i>
      ${gs.map(g => {
        const list = limit ? g.tracks.slice(0, Math.max(1, limit - shown)) : g.tracks;
        shown += list.length;
        if (!list.length) return '';
        return `${skipHead ? '' : `<div class="mapgroup mapgroup--${g.kind}">
          <span class="mapdot" aria-hidden="true"></span>
          <span class="mg-label"><b>${esc(g.label)}<em>${g.tracks.length}</em></b><span>${esc(g.sub)}</span></span>
        </div>`}${list.map(t => mapNode(t, g.kind)).join('')}`;
      }).join('')}
      ${limit && shown < total ? `<a class="mapmore" href="#/tracks">الخريطة كاملة · ${total} مسار <span aria-hidden="true">←</span></a>` : ''}
    </div>`;
  }
  function tracksPage(kind) {
    const isPrep = kind === 'prep';
    const g = groupedTracks().find(x => x.kind === (kind || 'career'));
    const total = g ? g.tracks.length : D.tracks.length;
    return topBar(isPrep ? 'BASICS' : 'TRACKS') + `
    <section class="hero signal-hero section-hero tracks-hero">
      <div class="signal-content">
        <span class="kicker" dir="ltr"><i></i> ${isPrep ? 'START HERE' : 'THE CLOUD MAP'}</span>
        <h1>${esc(g ? g.label : 'الخريطة')}</h1>
        <p class="lede">${esc(g ? g.sub : '')}</p>
      </div>
      <div class="groupnav" dir="ltr">
        <a href="#/basics" aria-selected="${isPrep}">${esc(groupEn('prep'))}</a>
        <a href="#/tracks" aria-selected="${!isPrep}">${esc(groupEn('career'))}</a>
      </div>
    </section>
    ${isPrep ? '' : startCard()}
    ${mapBlock(0, kind, true)}
    <p class="foot-note">جوه كل مسار: الطريق المجاني، الشهادات الاختيارية، والتدريبات.</p>`;
  }

  function groupEn(kind) {
    const g = groupedTracks().find(x => x.kind === kind);
    if (g && g.en) return g.en;
    return kind === 'prep' ? 'Prerequisites' : 'Career tracks';
  }
  const GROUP_LINK = { prep: { hash: '#/basics', kind: 'prep' }, career: { hash: '#/tracks', kind: 'career' } };
  function trackTabs(activeId, kind) {
    const g = groupedTracks().find(x => x.kind === (kind || 'career'));
    const list = g ? g.tracks : D.tracks;
    const other = (kind || 'career') === 'career' ? GROUP_LINK.prep : GROUP_LINK.career;
    return `<div class="ttabs" role="tablist" aria-label="المسارات">
      <a class="tswitch" href="${other.hash}" dir="ltr">${esc(groupEn(other.kind))} ↹</a>
      ${list.map(t => `<a role="tab" href="#/track/${esc(t.id)}" aria-selected="${t.id === activeId}" style="--hue:${esc(t.hue)}" dir="ltr">${esc(t.en || t.name)}</a>`).join('')}
    </div>`;
  }
  function providerRail(t, pid, provs, sec) {
    return `<div class="provrail" role="tablist" aria-label="مزودين الكلاود">${provs.map(p => {
      const c = certCount(t, p);
      return `<button type="button" role="tab" id="provider-${esc(p)}" aria-selected="${p === pid}" data-act="prov" data-rerender="1" data-track="${esc(t.id)}" data-prov="${esc(p)}" data-sec="${esc(sec)}">${esc(providerShort(p))} <b>${c}</b></button>`;
    }).join('')}</div>`;
  }
  function sectionTabs(t, sec, pid, steps) {
    const tabs = [
      ['route', 'Route', steps.length],
      ['certs', 'Certificates', certCount(t, pid)],
      ['trainings', 'Trainings', (t.trainings || []).length]
    ];
    return `<div class="sectabs" role="tablist" aria-label="أقسام المسار">${tabs.map(([k, label, n]) =>
      `<a role="tab" href="#/track/${esc(t.id)}/${k}" aria-selected="${sec === k}">${label}${n ? `<b>${n}</b>` : ''}</a>`).join('')}</div>`;
  }

  const RES_KIND = { course: 'كورس', lab: 'معمل', path: 'مسار', video: 'فيديو', docs: 'توثيق', book: 'كتاب' };
  function stepResList(s) {
    return (Array.isArray(s.resources) ? s.resources : []).filter(r => r && (r.name || r.link));
  }
  function stepResources(s) {
    const rs = stepResList(s);
    if (!rs.length) return '';
    return `<ul class="sres">${rs.map(r => {
      const name = r.name || r.link;
      const meta = [r.provider, r.kind, r.length].filter(Boolean);
      const cost = r.included ? '<span class="rinc">مشمول</span>'
        : (r.cost === 0 ? '<span class="rfree">مجاني</span>'
        : (typeof r.cost === 'number' ? `<span class="rcost">$${r.cost}</span>` : ''));
      return `<li>
        ${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(name)} <span aria-hidden="true">↗</span></a>` : `<span class="sname">${esc(name)}</span>`}
        ${meta.length ? `<span class="rmeta2">${[r.provider ? `<span class="rp">${esc(r.provider)}</span>` : '', r.kind ? `<span class="rk">${esc(RES_KIND[r.kind] || r.kind)}</span>` : '', r.length ? `<span class="rl">${esc(r.length)}</span>` : ''].join('')}</span>` : ''}
        ${cost}</li>`;
    }).join('')}</ul>`;
  }

  function stepCard(t, s, steps) {
    const key = stepKey(t, s.i), done = isDone(key);
    const open = steps.find(x => !isDone(stepKey(t, x.i)));
    const now = !done && open && open.i === s.i;
    return `<div class="pstep ${done ? 'done' : ''}${now ? ' now' : ''}" data-i="${s.i}" style="--i:${s.i}" id="${stepId(t, s.i)}">
      ${now ? '<span class="pnow">ابدأ من هنا</span>' : ''}
      <span class="pnum">${done ? '✓' : s.i + 1}</span>
      <div class="pbody">
        <div class="pmeta">${s.provider ? `<span class="pkind">${esc(s.provider)}</span>` : ''}${s.included ? '<span class="rinc">مشمول في اشتراكك</span>' : ''}${s.meta ? `<span class="plen">${esc(s.meta)}</span>` : ''}</div>
        <h4>${esc(s.title)}</h4>
        ${s.note ? `<p>${esc(s.note)}</p>` : ''}
        ${stepResources(s)}
        <div class="pfoot">${(!stepResList(s).length && s.url) ? `<a class="go" href="${esc(s.url)}" target="_blank" rel="noopener">افتح الخطوة ↗</a>` : ''}
          <button data-act="done" data-key="${esc(key)}" data-on="${done ? 1 : 0}">${done ? 'خلصتها ✓' : 'خلصتها'}</button></div>
      </div></div>`;
  }

  function routeSection(t, steps) {
    const pr = routeProgress(t, steps);
    const two = steps.length >= 6;
    const half = Math.ceil(steps.length / 2);
    const column = (list) => {
      const done = list.filter(s => isDone(stepKey(t, s.i))).length;
      const pct = list.length ? Math.round(done / list.length * 100) : 0;
      return `<div class="path" style="--fill:${pct}%">
        <i class="pline" aria-hidden="true"></i>
        <i class="pdot" aria-hidden="true"></i>
        ${list.map(s => stepCard(t, s, steps)).join('')}
      </div>`;
    };
    return `<section class="sec routesec" data-route>
      <div class="sechead"><h2>الطريق من غير فلوس</h2><span class="scount">${pr.done}/${pr.total} خلصت</span></div>
      <p class="laneled">خطوات مرتبة على Coursera وManara وTryHackMe، كلها داخلة في اشتراكك.</p>
      <div class="pathwrap${two ? ' two' : ''}">
        ${two ? column(steps.slice(0, half)) + column(steps.slice(half)) : column(steps)}
      </div>
      ${(t.lanes || []).filter(l => routeSteps(l).length).map(l => `<div class="branch">
        <i class="fork" aria-hidden="true"></i>
        <div class="bhead"><span class="bname">${esc(l.name)}</span><span class="bcount">${routeSteps(l).length} خطوة</span></div>
        ${l.tagline ? `<p class="btag">${esc(l.tagline)}</p>` : ''}
        ${lanePath(l, t)}
      </div>`).join('')}
    </section>`;
  }
  function startCard() {
    const gs = groupedTracks();
    const first = gs.length ? gs[0].tracks : D.tracks;
    const pick = first.find(t => trackProgress(t).done < trackProgress(t).total) || first[0];
    if (!pick) return '';
    const ns = nextStep(pick);
    return `<a class="startcard" href="#/track/${esc(pick.id)}" style="--hue:${esc(pick.hue || '#b8ed8a')}">
      <span class="startk">ابدأ من هنا</span>
      <b>${esc(pick.name)}</b>
      <span class="starts">${ns ? esc(ns) : 'افتح المسار وابدأ أول خطوة'}</span>
      <span class="startgo" aria-hidden="true">←</span></a>`;
  }

  function trackPage(id, providerSel, section) {
    const t = trackById(id);
    if (!t) return notFound();
    const provs = trackProviders(t);
    const pid = provs.includes(providerSel) ? providerSel : provs[0];
    const pr = trackProgress(t);
    const idn = trackIdentity(t);
    const steps = routeSteps(t);
    const rp = routeProgress(t, steps);
    const sec = ['certs', 'trainings'].includes(section) ? section : 'route';
    const kind = groupOf(t).kind;
    const index = String(D.tracks.indexOf(t) + 1).padStart(2, '0');
    const stat1 = steps.length
      ? `<div class="stat"><b data-count="${rp.done}">${rp.done}</b><span>من ${rp.total} خطوة مجانية</span></div>`
      : `<div class="stat"><b data-count="${pr.done}">${pr.done}</b><span>من ${pr.total} شهادة</span></div>`;
    return `<div class="trackpage" data-variant="${idn.variant}" data-motif="${idn.motif}" style="--page-accent:${esc(t.hue || '#b8ed8a')};--hue:${esc(t.hue || '#b8ed8a')}">
      ${topBar()}${trackTabs(t.id, kind)}
      <section class="hero signal-hero th th--${idn.variant}${modClass(idn.mod)}" data-track="${esc(t.id)}" style="--page-accent:${esc(t.hue || '#b8ed8a')}">
        <div class="th-motif" aria-hidden="true">${MOTIF_SVG[idn.motif]}</div>
        <div class="th-body">
          <span class="kicker" dir="ltr"><i></i> ${esc(t.en || '')}</span>
          <h1>${esc(t.name)}</h1>
          <p class="lede">${esc(t.tagline || '')}</p>
          <div class="stats">
            ${stat1}
            <div class="stat"><b data-count="${pr.total}">${pr.total}</b><span>شهادة اختيارية</span></div>
          </div>
          ${steps.length ? `<div class="th-strip"><span class="sdots" aria-hidden="true">${steps.map(x => `<i class="${isDone(stepKey(t, x.i)) ? 'on' : ''}"></i>`).join('')}</span><span class="slabel">${rp.done} من ${rp.total} خطوة · ${esc([...new Set(steps.map(x => x.provider).filter(Boolean))].join(' · '))}</span></div>` : ''}
        </div>
        <div class="th-meta"><span dir="ltr">TRACK ${index}</span><i aria-hidden="true"></i><span dir="ltr">${esc(idn.label)}</span></div>
      </section>

      <div class="trackbar">
        ${providerRail(t, pid, provs, sec)}
        ${sectionTabs(t, sec, pid, steps.length)}
      </div>

      <div class="trackbody" data-sec="${sec}">
        ${sec === 'route' ? (steps.length ? routeSection(t, steps) : `<div class="empty">مفيش طريق مجاني متسجل للمسار ده لسه.</div>`)
          : sec === 'certs' ? certsSection(t, pid) : trainingsSection(t, pid)}
      </div>

      <p class="foot-note">المزودين بيحددوا الشهادات والتدريبات. الطريق المجاني فوق مش تابع لمزود.</p>
    </div>`;
  }

  function vouchersPage(filter, provFilter) {
    let list = vouchers.slice();
    if (filter === 'open') list = list.filter(v => v.status === 'open');
    if (filter === 'closing') list = list.filter(v => v.status === 'closing');
    if (provFilter && provFilter !== 'all') list = list.filter(v => v.provider === provFilter);
    const provsUsed = Array.from(new Set(vouchers.map(v => v.provider)));
    return topBar() + `<section class="hero signal-hero section-hero vouchers-hero">
      ${SIGNAL}<span class="kicker" dir="ltr"><i></i> VOUCHERS</span>
      <h1>فاوتشرز وخصومات</h1>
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
      <h3>${esc(j.title)}</h3>${jobFit(j)}
      ${j.note ? `<p class="jdesc">${esc(j.note)}</p>` : ''}
      <div class="jmeta"><span>${esc(j.place)}</span><i>·</i><span>اتنشرت ${esc(fmtDate(j.posted))}</span></div>
      <div class="jfoot"><span class="jlv">${esc(j.level)}</span><span class="jsrc">${esc(j.source)}</span>
        <a class="jgo" href="${esc(j.link)}" target="_blank" rel="noopener">الوظيفة ↗</a></div>
    </article>`;
  }

  function jobsPage(filter) {
    const p = activeProfile();
    const candidates = jobs.filter(j => matchJob(j, p)?.fit === 'yes');
    const listed = p && filter === 'fit' ? candidates : jobs;
    const remote = listed.filter(j => j.group === 'remote');
    const egypt = listed.filter(j => j.group === 'egypt');
    const counts = { all: jobs.length, remote: jobs.filter(j => j.group === 'remote').length, egypt: jobs.filter(j => j.group === 'egypt').length, fit: candidates.length };
    const filters = [['all', 'الكل'], ['remote', 'ريموت'], ['egypt', 'مصر']];
    if (p) filters.push(['fit', 'مناسب ليك']);
    const group = (title, sub, list, cls) => list.length ? `<div class="jgroup ${cls}"><b>${title}</b><span>${list.length} وظائف · ${sub}</span><i></i></div>
      <div class="jlist">${list.map(jobCard).join('')}</div>` : '';
    return topBar() + `<section class="hero signal-hero section-hero jobs-hero">
      ${SIGNAL}<span class="kicker" dir="ltr"><i></i> CLOUD JOBS</span>
      <h1>وظائف الكلاود</h1>
      <p class="lede">فرص شغل في مصر أو ريموت من مصر. افتح الإعلان الأصلي للتقديم ومراجعة الشروط.</p>
      ${J.verified ? `<div class="stamp"><span class="vdot"></span> آخر تحقق <b>${esc(J.verifiedLabel || J.verified)}</b> · ${jobs.length} وظيفة</div>` : ''}</section>
      ${profileStatus()}
      <div class="prov" role="tablist" aria-label="فلترة الوظائف">
        ${filters.map(([k, l]) =>
          `<button data-act="jfilter" data-j="${k}" aria-selected="${filter === k}">${l} <b>${counts[k]}</b></button>`).join('')}
      </div>
      ${filter !== 'egypt' ? group('ريموت', 'تشتغل منها من مصر', remote, 'remote') : ''}
      ${filter !== 'remote' ? group('مصر', 'القاهرة والجيزة', egypt, 'egypt') : ''}
      ${!listed.length ? '<p class="empty">مفيش ترشيحات مؤكدة بالفلتر ده. جرّب تراجع الوظائف اللي عليها «ممكن» أو افتح القائمة كلها.</p>' : ''}
      <p class="foot-note">آخر تحقق هو التاريخ المكتوب فوق. ممكن الإعلان يتقفل بعد التاريخ ده، فراجع صفحة التقديم الأصلية.</p>`;
  }

  function notFound() { return topBar() + '<div class="empty">الصفحة مش موجودة.</div>'; }

  /* ---------- ambient background ---------- */
  function ambHash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function ambRng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  let ambSeq = 0;
  function ambHex(cx, cy, r) {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  function ambientLayer(seed, hue, small) {
    const rnd = ambRng(ambHash(seed));
    const n = ++ambSeq, W = 1200, H = 420;
    const pick = (a, b) => a + rnd() * (b - a);
    const grads = [], orbs = [];
    const orbCount = small ? 2 : 3;
    for (let i = 0; i < orbCount; i++) {
      grads.push(`<radialGradient id="amb-g${n}-${i}"><stop offset="0" stop-color="${hue}" stop-opacity="${(0.62 - i * 0.14).toFixed(2)}"/><stop offset="1" stop-color="${hue}" stop-opacity="0"/></radialGradient>`);
      orbs.push(`<circle class="amb-orb" cx="${pick(0.08, 0.92) * W | 0}" cy="${pick(0.1, 0.9) * H | 0}" r="${(small ? pick(90, 180) : pick(150, 290)) | 0}" fill="url(#amb-g${n}-${i})" style="--dx:${pick(-70, 70) | 0}px;--dy:${pick(-44, 44) | 0}px;animation-duration:${pick(17, 33).toFixed(1)}s;animation-delay:${(-pick(0, 22)).toFixed(1)}s"/>`);
    }
    const hx = pick(0.1, 0.9) * W, hy = pick(0.15, 0.85) * H, hr = pick(38, 74);
    const ringX = pick(0.1, 0.9) * W, ringY = pick(0.15, 0.85) * H, ringR = pick(46, 96);
    const dotX = pick(0.1, 0.9) * W, dotY = pick(0.15, 0.85) * H, dotR = pick(30, 64);
    const shapes = `
      <g class="amb-shape" style="--dx:${pick(-46, 46) | 0}px;--dy:${pick(-30, 30) | 0}px;animation-duration:${pick(24, 40).toFixed(1)}s;animation-delay:${(-pick(0, 16)).toFixed(1)}s">
        <path class="amb-hex" d="${ambHex(hx, hy, hr)}"/></g>
      <g class="amb-spin" style="transform-origin:${ringX.toFixed(0)}px ${ringY.toFixed(0)}px;animation-duration:${pick(46, 80).toFixed(1)}s;animation-delay:${(-pick(0, 30)).toFixed(1)}s">
        <circle class="amb-ring" cx="${ringX.toFixed(0)}" cy="${ringY.toFixed(0)}" r="${ringR.toFixed(0)}"/></g>
      <g class="amb-spin amb-spin--rev" style="transform-origin:${dotX.toFixed(0)}px ${dotY.toFixed(0)}px;animation-duration:${pick(34, 62).toFixed(1)}s;animation-delay:${(-pick(0, 24)).toFixed(1)}s">
        <circle class="amb-dots" cx="${dotX.toFixed(0)}" cy="${dotY.toFixed(0)}" r="${dotR.toFixed(0)}"/></g>
      <g class="amb-shape amb-shape--deep" style="--dx:${pick(-30, 30) | 0}px;--dy:${pick(-20, 20) | 0}px;animation-duration:${pick(30, 46).toFixed(1)}s">
        <path class="amb-hex amb-hex--deep" d="${ambHex(pick(0.1, 0.9) * W, pick(0.15, 0.85) * H, pick(70, 120))}"/></g>`;
    const nodes = [], links = [];
    const count = small ? 5 : 8;
    const pts = [];
    for (let i = 0; i < count; i++) {
      const x = pick(0.06, 0.94) * W, y = pick(0.12, 0.88) * H;
      pts.push([x, y]);
      nodes.push(`<circle class="amb-node" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${pick(1.8, 3.4).toFixed(1)}" style="animation-duration:${pick(4.5, 9).toFixed(1)}s;animation-delay:${(-pick(0, 6)).toFixed(1)}s"/>`);
      if (i) links.push(`<path class="amb-link" d="M${pts[i - 1][0].toFixed(0)} ${pts[i - 1][1].toFixed(0)}L${x.toFixed(0)} ${y.toFixed(0)}" style="animation-duration:${pick(7, 13).toFixed(1)}s;animation-delay:${(-pick(0, 8)).toFixed(1)}s"/>`);
    }
    links.push(`<path class="amb-link" d="M${pts[0][0].toFixed(0)} ${pts[0][1].toFixed(0)}L${pts[count - 1][0].toFixed(0)} ${pts[count - 1][1].toFixed(0)}" style="animation-duration:${pick(9, 15).toFixed(1)}s"/>`);
    return `<svg class="amb${small ? ' amb--small' : ''}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>${grads.join('')}</defs>
      <g class="amb-orbs">${orbs.join('')}</g>
      <g class="amb-net">${links.join('')}${nodes.join('')}</g>
      ${shapes}
    </svg>`;
  }
  function injectAmbient(r) {
    const track = r.page === 'track' ? D.tracks.find(x => x.id === r.arg) : null;
    const hue = (track && track.hue) || (r.page === 'jobs' ? '#d4bdff' : r.page === 'vouchers' ? '#ffc38d' : '#b8ed8a');
    const seed = r.page + '/' + (r.arg || '') + '/' + (r.sub || '');
    const hero = document.querySelector('.signal-hero');
    if (hero && !hero.querySelector('.amb')) hero.insertAdjacentHTML('afterbegin', ambientLayer(seed, hue, false));
    const route = document.querySelector('.routesec');
    if (route && !route.querySelector('.amb')) route.insertAdjacentHTML('afterbegin', ambientLayer(seed + '/route', hue, true));
  }

  /* ---------- render ---------- */
  let vfilter = 'all', vprov = 'all', jfilter = 'all';
  const providerByTrack = new Map();
  function render() {
    const r = route();
    let html = '';
    if (r.page === 'home') html = home();
    else if (r.page === 'tracks') html = tracksPage('career');
    else if (r.page === 'basics') html = tracksPage('prep');
    else if (r.page === 'track') html = trackPage(r.arg, providerByTrack.get(r.arg), r.sub);
    else if (r.page === 'jobs') html = jobsPage(jfilter === 'fit' && !activeProfile() ? 'all' : jfilter);
    else if (r.page === 'profile') html = profilePage();
    else if (r.page === 'vouchers') html = vouchersPage(vfilter, vprov);
    else if (r.page === 'review') html = reviewPage();
    else if (r.page === 'saved') html = savedPage();
    else if (r.page === 'new') html = newPage();
    else html = notFound();
    document.getElementById('app').innerHTML = html;
    injectAmbient(r);
    document.getElementById('tabbar').innerHTML = tabs(r);
    window.scrollTo(0, 0);
    motionSetup();
  }

  function tabs(r) {
    const on = p => (r.page === p || (p === 'tracks' && (r.page === 'track' || r.page === 'basics')) || (p === 'jobs' && r.page === 'profile')) ? 'aria-current="page"' : '';
    const ico = {
      home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',
      tracks: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
      vouchers: '<svg viewBox="0 0 24 24"><path d="M3 9V6h18v3a2 2 0 0 0 0 6v3H3v-3a2 2 0 0 0 0-6z"/></svg>',
      review: '<svg viewBox="0 0 24 24"><path d="M12 7v5l3 2M20 12a8 8 0 1 1-3-6.2"/></svg>',
      jobs: BRIEFCASE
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
      const trackId = el.dataset.track, pid = el.dataset.prov;
      if (!trackById(trackId)) return;
      providerByTrack.set(trackId, pid);
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }
    if (act === 'goto') {
      const target = document.getElementById(el.dataset.target);
      if (target) window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - 128, behavior: reduced() ? 'auto' : 'smooth' });
      el.closest('.gswitch')?.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b === el)));
      return;
    }
    if (act === 'profile-save') {
      const value = id => document.getElementById(id).value;
      const checked = sel => [...document.querySelectorAll(sel + ':checked')].map(box => box.value);
      const p = sanitizeProfile({level: value('p-level'), years: value('p-years') !== '' ? Number(value('p-years')) : null,
        location: value('p-location'), skills: value('p-skills').split(/[,،;]/), roles: checked('[data-role]'),
        modes: checked('[data-mode]'), updated: todayISO()});
      if (!p) { profileMessage('كمّل مستواك، سنين الخبرة، مكانك، المهارات، واختار دور ونظام شغل واحد على الأقل.'); return; }
      persistProfile(p); return;
    }
    if (act === 'profile-delete') {
      if (!confirm('تمسح بروفايل الوظائف من المتصفح ده؟')) return;
      try { localStorage.removeItem(PROFILE_KEY); } catch { profileMessage('ما قدرناش نمسح البروفايل.'); return; }
      profile = null;
      render(); profileMessage('البروفايل اتمسح من الجهاز.'); return;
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

  document.addEventListener('change', async event => {
    if (event.target.id !== 'p-import') return;
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 16000) throw new Error('Profile file too large');
      const p = sanitizeProfile(JSON.parse(await file.text()));
      if (!p) throw new Error('Invalid profile');
      if (route().page === 'profile') persistProfile(p);
    } catch { profileMessage('ملف البروفايل مش صالح. استورد JSON فيه بيانات البروفايل المطلوبة، مش ملف الـCV.'); }
  });

  function addDays(n) { return new Date(Date.now() + n * DAY).toISOString().slice(0, 10); }

  /* ---------- search ---------- */
  function openSearch() {
    const el = document.getElementById('search');
    el.hidden = false;
    el.innerHTML = `<div class="box"><input id="q" placeholder="دوّر على شهادة، تدريب، وظيفة أو فاوتشر" autofocus><button class="iconbtn" data-close="1">✕</button></div><div id="hits"></div>`;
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

  /* ---------- motion ---------- */
  const RM_QUERY = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => !!(RM_QUERY && RM_QUERY.matches);
  let revealObserver = null;
  let parallaxBound = false;

  function countUp(el) {
    const target = Number(el.dataset.count || 0);
    if (!Number.isFinite(target) || target < 0) return;
    if (reduced() || target === 0) { el.textContent = String(target); return; }
    const started = performance.now(), span = 640;
    const tick = now => {
      const p = Math.min(1, (now - started) / span);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick); else el.textContent = String(target);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  }

  function motionSetup() {
    const app = document.getElementById('app');
    if (app && !reduced()) {
      app.classList.remove('screen-in');
      void app.offsetWidth;
      app.classList.add('screen-in');
    }
    document.querySelectorAll('[data-count]').forEach(countUp);

    document.querySelectorAll('.prog i[data-w]').forEach(el => {
      const w = el.dataset.w + '%';
      if (reduced()) { el.style.width = w; return; }
      el.style.width = '0%';
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.width = w; }));
    });

    const map = document.querySelector('.map');
    if (map) {
      const line = map.querySelector('.mapline');
      const draw = () => {
        if (!line) return;
        if (reduced()) { line.style.setProperty('--fill', '1'); return; }
        const r = map.getBoundingClientRect(), vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.7 - r.top) / Math.max(1, r.height)));
        line.style.setProperty('--fill', p.toFixed(3));
      };
      if (window.__mapDraw) window.removeEventListener('scroll', window.__mapDraw);
      window.__mapDraw = draw;
      window.addEventListener('scroll', draw, { passive: true });
      draw();
    }
    document.querySelectorAll('.path').forEach(path => {
      const dot = path.querySelector('.pdot');
      if (!dot) return;
      const steps = [...path.querySelectorAll('.pstep')];
      const target = steps.find(s => !s.classList.contains('done')) || steps[steps.length - 1];
      if (target) dot.style.top = (target.offsetTop + 10) + 'px';
    });

    const gsw = document.querySelector('.gswitch');
    if (gsw) {
      const secs = [...document.querySelectorAll('.gsec')];
      const sync = () => {
        let cur = secs[0];
        secs.forEach(s => { if (s.getBoundingClientRect().top <= 150) cur = s; });
        if (!cur) return;
        gsw.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.target === cur.id)));
      };
      if (window.__gswSync) window.removeEventListener('scroll', window.__gswSync);
      window.__gswSync = sync;
      window.addEventListener('scroll', sync, { passive: true });
      sync();
    }

    const activeTab = document.querySelector('.ttabs a[aria-selected="true"]');
    if (activeTab) {
      const strip = activeTab.parentElement;
      const a = activeTab.getBoundingClientRect(), b = strip.getBoundingClientRect();
      if (a.left < b.left || a.right > b.right) activeTab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'auto' });
    }

    if (revealObserver) revealObserver.disconnect();
    const items = [...document.querySelectorAll('.tcard,.pcard,.cert,.step,.vcard,.jcard,.rev,.pstep,.mapnode,.startcard,.mapgroup')];
    if (reduced() || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); }
    else {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
      items.forEach(el => {
        const i = [...el.parentElement.children].indexOf(el);
        el.style.setProperty('--i', String(Math.min(Math.max(i, 0), 6)));
        el.classList.add('reveal');
        revealObserver.observe(el);
      });
    }
    bindParallax();
  }

  function bindParallax() {
    if (parallaxBound) return;
    parallaxBound = true;
    let raf = 0;
    const hero = () => document.querySelector('.th');
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = hero();
        if (!el || reduced()) return;
        el.style.setProperty('--par', (Math.min(window.scrollY, 320) * -0.055).toFixed(2) + 'px');
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointermove', event => {
      const el = hero();
      if (!el || reduced() || event.pointerType === 'touch') return;
      const box = el.getBoundingClientRect();
      if (event.clientY < box.top - 60 || event.clientY > box.bottom + 60) return;
      el.style.setProperty('--mx', ((((event.clientX - box.left) / Math.max(box.width, 1)) - .5) * 12).toFixed(2) + 'px');
      el.style.setProperty('--my', ((((event.clientY - box.top) / Math.max(box.height, 1)) - .5) * 8).toFixed(2) + 'px');
    }, { passive: true });
  }

  /* ---------- boot ---------- */
  window.addEventListener('hashchange', render);
  render();
})();
