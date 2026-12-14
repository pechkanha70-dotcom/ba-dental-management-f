const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let T = localStorage.getItem('ba_token'), ME = null, page = 'dashboard';

const api = async (m, u, b) => {
  const r = await fetch('/api' + u, {
    method: m,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + T },
    body: b ? JSON.stringify(b) : undefined
  });
  if (r.status === 401 && u !== '/login') { logout(); throw new Error('Session expired'); }
  const contentType = (r.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    throw new Error(`Unexpected server response (HTTP ${r.status}). Restart the backend and try again.`);
  }
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || 'Error');
  return j;
};
const toast = m => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 2500); };
const logout = () => { localStorage.removeItem('ba_token'); T = null; showLogin(); };
const MAX_PROFILE_PHOTO_BYTES = 2 * 1024 * 1024;
const PROFILE_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const fileToDataUrl = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read the selected photo.'));
  reader.onerror = () => reject(new Error('Could not read the selected photo.'));
  reader.readAsDataURL(file);
});
const clinicSlugFromUrl = () => {
  const match = /^\/([^/]+)\/?$/.exec(location.pathname);
  return match ? decodeURIComponent(match[1]) : '';
};

function showLogin() {
  $('#app').innerHTML = `<div class="login"><form id="lf" autocomplete="off"><h1>🦷 BA Dental<br><small>Management System</small></h1>
  <label>Username<input name="u" autocomplete="off" required></label>
  <label>Password<input name="p" type="password" autocomplete="new-password" required></label>
  <div class="err" id="le"></div><button class="p">Login</button></form></div>`;
  $('#lf').onsubmit = async e => {
    e.preventDefault();
    try {
      const body = { username: e.target.u.value, password: e.target.p.value };
      const clinicSlug = clinicSlugFromUrl();
      if (clinicSlug) body.clinicSlug = clinicSlug;
      const r = await api('POST', '/login', body);
      T = r.token; ME = { ...r.user, clinic: r.clinic }; localStorage.setItem('ba_token', T); showApp();
    } catch (x) { $('#le').textContent = x.message; }
  };
}

const NAV = [['dashboard', 'Dashboard'], ['patients', 'Patients'], ['treatments', 'Treatments'], ['appointments', 'Appointments'], ['queue', 'Queue'], ['record', 'Dental Record'], ['dentists', 'Dentists']];
const NAV_ICONS = {
  dashboard: '📊', patients: '👥', treatments: '🦷', appointments: '📅', queue: '🎟️',
  record: '🗂️', prescriptions: '💊', insurance: '🛡️', billing: '🧾', payments: '💳',
  expenses: '💸', dentists: '🩺', stock: '📦', reports: '📈', staff: '👥',
  imaging: '🖼️', settings: '⚙️'
};

async function showApp() {
  if (!ME) { try { ME = await api('GET', '/me'); } catch { return; } }
  const permissionForPage = p => p === 'record' ? 'records' : p;
  const visibleNav = ME.permissions && !ME.permissions.includes('*')
    ? NAV.filter(n => ME.permissions.includes(permissionForPage(n[0])))
    : NAV;
  $('#app').innerHTML = `<div class="layout"><aside><div class="brand">BA Dental<small>DENTAL CLINIC MANAGEMENT</small></div>
  <nav>${visibleNav.map(n => `<a data-p="${n[0]}"><span class="nav-icon" aria-hidden="true">${NAV_ICONS[n[0]]}</span>${n[1]}</a>`).join('')}</nav>
  <div class="me"><b>${esc(ME.name)}</b><span>${esc(ME.role)}</span><span>${esc(ME.clinic && ME.clinic.name)}</span><button class="g" id="lo">Logout</button></div></aside><main id="main"></main></div>`;
  document.querySelectorAll('nav a').forEach(a => a.onclick = () => go(a.dataset.p));
  $('#lo').onclick = logout;
  if (!visibleNav.some(n => n[0] === page) && visibleNav.length) page = visibleNav[0][0];
  go(page);
}
function go(p, ...args) {
  page = p;
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.p === p));
  PAGES[p](...args).catch(e => toast(e.message));
}

function modal(title, fields, v, save) {
  const m = document.createElement('div'); m.className = 'ov';
  m.innerHTML = `<div class="md"><h3>${title}</h3><div class="fg">${fields.map(f => {
    let inp, value = f.currency ? displayAmount(v[f.k]) : v[f.k];
    if (f.t === 'select') inp = `<select name="${f.k}">${f.o.map(o => { o = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(o[0])}" ${String(v[f.k]) === String(o[0]) ? 'selected' : ''}>${esc(o[1])}</option>`; }).join('')}</select>`;
    else if (f.t === 'textarea') inp = `<textarea name="${f.k}" rows="3">${esc(v[f.k])}</textarea>`;
    else if (f.t === 'file') inp = `<img class="photo-preview" data-photo-preview="${f.k}" src="${v[f.k] ? esc(v[f.k]) : ''}" alt="" ${v[f.k] ? '' : 'hidden'}><input name="${f.k}" type="file" accept="image/jpeg,image/png,image/webp"><small class="field-hint">PNG, JPG, or WebP. Max 2 MB.</small>`;
    else inp = `<input name="${f.k}" type="${f.t || 'text'}" value="${esc(value)}" ${f.currency ? 'step="any"' : ''} ${f.req ? 'required' : ''}>`;
    return `<label class="${f.w ? 'w' : ''}">${f.l}${inp}</label>`;
  }).join('')}</div><div class="bt"><button class="g" id="mc">Cancel</button><button class="p" id="ms">Save</button></div></div>`;
  document.body.appendChild(m);
  const previewUrls = [];
  m.querySelectorAll('input[type="file"]').forEach(input => {
    input.onchange = () => {
      const file = input.files[0];
      if (!file) return;
      if (!PROFILE_PHOTO_TYPES.includes(file.type)) { toast('Choose a JPG, PNG, or WebP image.'); input.value = ''; return; }
      if (file.size > MAX_PROFILE_PHOTO_BYTES) { toast('Profile photos must be 2 MB or smaller.'); input.value = ''; return; }
      const preview = m.querySelector(`[data-photo-preview="${input.name}"]`);
      if (preview) {
        preview.src = URL.createObjectURL(file);
        preview.hidden = false;
        previewUrls.push(preview.src);
      }
    };
  });
  const close = () => { previewUrls.forEach(url => URL.revokeObjectURL(url)); m.remove(); };
  $('#mc').onclick = close;
  $('#ms').onclick = async () => {
    try {
      const o = {};
      const invalid = fields.map(f => m.querySelector(`[name="${f.k}"]`)).find(el => !el.checkValidity());
      if (invalid) { invalid.reportValidity(); return; }
      for (const f of fields) {
        const el = m.querySelector(`[name="${f.k}"]`);
        if (f.t === 'file') {
          const file = el.files[0];
          if (!file) continue;
          if (!PROFILE_PHOTO_TYPES.includes(file.type)) throw new Error('Choose a JPG, PNG, or WebP image.');
          if (file.size > MAX_PROFILE_PHOTO_BYTES) throw new Error('Profile photos must be 2 MB or smaller.');
          o[f.k] = await fileToDataUrl(file);
        } else {
          const value = f.t === 'number' ? Number(el.value) : el.value;
          o[f.k] = f.currency ? baseAmount(value) : value;
        }
      }
      await save(o);
      close();
    } catch (e) { toast(e.message); }
  };
}

const head = (t, sub, btns = '') => `<div class="top"><div><h1>${t}</h1><p>${sub}</p></div><div>${btns}</div></div>`;
const profilePhoto = photo => photo ? `<img class="profile-photo" src="${esc(photo)}" alt="">` : '<span class="profile-photo profile-placeholder" aria-hidden="true">👤</span>';
function viewProfile(title, name, photo, fields) {
  const m = document.createElement('div');
  m.className = 'ov';
  m.innerHTML = `<section class="md profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-view-title">
    <div class="profile-modal-head">${profilePhoto(photo)}<div><h3 id="profile-view-title">${esc(title)}</h3><div class="profile-modal-name">${esc(name)}</div></div></div>
    <dl class="profile-details">${fields.map(field => {
      const value = field.value === null || field.value === undefined || field.value === '' ? 'Not provided' : String(field.value);
      return `<div class="profile-detail${field.wide ? ' wide' : ''}"><dt>${esc(field.label)}</dt><dd>${esc(value)}</dd></div>`;
    }).join('')}</dl>
    <div class="bt"><button type="button" class="p" data-profile-close>Close</button></div>
  </section>`;
  const previousFocus = document.activeElement;
  const onKeyDown = event => { if (event.key === 'Escape') close(); };
  const close = () => {
    document.removeEventListener('keydown', onKeyDown);
    m.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  };
  m.addEventListener('click', event => { if (event.target === m) close(); });
  m.querySelector('[data-profile-close]').addEventListener('click', close);
  document.addEventListener('keydown', onKeyDown);
  document.body.appendChild(m);
  m.querySelector('[data-profile-close]').focus();
}
const del = async (c, id, cb, message = 'Delete this item?') => { if (confirmInApp(message)) { await api('DELETE', `/${c}/${id}`); cb(); } };
const isWholeMouthTreatment = treatment => String(treatment.category || '').trim().toLowerCase() === 'orthodontic treatment';

const PAGES = {
  async dashboard() {
    const s = await api('GET', '/stats');
    $('#main').innerHTML = `<div class="stats">
      <div class="card stat"><span>TOTAL PATIENTS</span><b>${s.patients}</b></div>
      <div class="card stat"><span>APPOINTMENTS (TODAY)</span><b>${s.appointmentsToday}</b></div>
      <div class="card stat"><span>TOTAL REVENUE</span><b>${money(s.revenue)}</b></div>
      <div class="card stat"><span>NET PROFIT</span><b>${money(s.profit)}</b></div></div>
      <div class="card"><h3>Recent Appointments</h3>${s.recent.length ? `<table>${s.recent.map(a => `<tr><td>${esc(a.patientName)}</td><td>${esc(a.date)} ${esc(a.time)}</td><td>${esc(a.reason)}</td></tr>`).join('')}</table>` : '<div class="empty">No appointments yet</div>'}</div>`;
  },

  async patients(q = '') {
    const canViewRecords = Array.isArray(ME.permissions) && (ME.permissions.includes('*') || ME.permissions.includes('records'));
    const [all, records] = await Promise.all([
      api('GET', '/patients'),
      canViewRecords ? api('GET', '/records') : Promise.resolve([])
    ]);
    const treatmentsByPatient = new Map();
    records.slice().reverse().forEach(record => {
      const treatment = String(record.treatment || '').trim();
      if (!treatment) return;
      const patientId = String(record.patientId);
      if (!treatmentsByPatient.has(patientId)) treatmentsByPatient.set(patientId, []);
      const treatments = treatmentsByPatient.get(patientId);
      if (!treatments.includes(treatment)) treatments.push(treatment);
    });
    const list = all.filter(p => (p.firstName + ' ' + p.lastName + p.code).toLowerCase().includes(q.toLowerCase()));
    $('#main').innerHTML = head('Patients', 'Patient database management', `<input id="sq" placeholder="Search..." value="${esc(q)}" style="width:220px;display:inline-block;margin-right:10px"><button class="p" id="np">+ New Patient</button>`) +
      `<div class="card"><table><tr><th>Code</th><th>Patient</th><th>Contact</th><th>Age</th><th>Category</th><th>Blood</th><th>Treatments</th><th>Medical notes</th><th>Registration</th><th>Actions</th></tr>
      ${list.map(p => {
        const treatments = treatmentsByPatient.get(String(p.id)) || [];
        const medicalNotes = String(p.notes || '').trim();
        const treatmentCell = !canViewRecords ? '<small>—</small>' : treatments.length
          ? `<div class="patient-treatments" title="${esc(treatments.join(', '))}">${treatments.slice(0, 3).map(treatment => `<span class="patient-treatment-name">${esc(treatment)}</span>`).join('')}${treatments.length > 3 ? `<small class="patient-treatments-more">+${treatments.length - 3} more</small>` : ''}</div>`
          : '<small class="patient-treatments-empty">No treatments recorded</small>';
        const notesCell = medicalNotes
          ? `<span class="patient-notes" title="${esc(medicalNotes)}">${esc(medicalNotes)}</span>`
          : '<small>—</small>';
        return `<tr><td><span class="tag">${esc(p.code)}</span></td><td><div class="profile-cell">${profilePhoto(p.photo)}<div><b>${esc(p.firstName)} ${esc(p.lastName)}</b><br><small>📍 ${esc(p.address)}</small></div></div></td><td>${esc(p.phone)}<br><small>${esc(p.email)}</small></td><td>${p.age} years</td><td><span class="tag">${p.age >= 18 ? 'ADULT' : 'CHILD'}</span></td><td><span class="tag r">${esc(p.bloodType)}</span></td><td>${treatmentCell}</td><td>${notesCell}</td><td>${esc(p.registered)}</td>
      <td><button class="ic" type="button" data-view-patient="${p.id}" aria-label="View Profile" title="View Profile">👁️</button><button class="ic" data-e="${p.id}">✏️</button><button class="ic" data-d="${p.id}">🗑️</button></td></tr>`;
      }).join('')}</table>
      <p><small><b>TOTAL: ${list.length} PATIENTS</b></small></p></div>`;
    $('#sq').oninput = e => { clearTimeout(window._t); window._t = setTimeout(() => PAGES.patients(e.target.value).then(() => { const i = $('#sq'); i.focus(); i.setSelectionRange(99, 99); }), 250); };
    const F = [{ k: 'firstName', l: 'First name', req: 1 }, { k: 'lastName', l: 'Last name', req: 1 }, { k: 'age', l: 'Age', t: 'number' }, { k: 'phone', l: 'Phone' }, { k: 'email', l: 'Email', t: 'email', w: 1 }, { k: 'address', l: 'Address', w: 1 }, { k: 'bloodType', l: 'Blood type', t: 'select', o: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] }, { k: 'photo', l: 'Profile photo', t: 'file', w: 1 }, { k: 'notes', l: 'Medical notes', t: 'textarea', w: 1 }];
    $('#np').onclick = () => modal('New Patient', F, { bloodType: 'O+', age: 0 }, async o => {
      const patient = await api('POST', '/patients', o);
      toast('Patient added');
      go('record', patient.id);
    });
    document.querySelectorAll('[data-view-patient]').forEach(button => button.onclick = () => {
      const p = all.find(patient => patient.id == button.dataset.viewPatient);
      if (!p) return;
      const hasAge = p.age !== null && p.age !== undefined && String(p.age).trim() !== '';
      viewProfile('Patient Profile', `${p.firstName} ${p.lastName}`, p.photo, [
        { label: 'Code', value: p.code },
        { label: 'Age', value: hasAge ? `${p.age} years` : '' },
        { label: 'Category', value: hasAge ? (Number(p.age) >= 18 ? 'ADULT' : 'CHILD') : '' },
        { label: 'Phone', value: p.phone },
        { label: 'Email', value: p.email },
        { label: 'Address', value: p.address, wide: true },
        { label: 'Blood type', value: p.bloodType },
        { label: 'Registration', value: p.registered },
        { label: 'Medical notes', value: p.notes, wide: true }
      ]);
    });
    document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => modal('Edit Patient', F, all.find(p => p.id == b.dataset.e), async o => { await api('PUT', '/patients/' + b.dataset.e, o); PAGES.patients(); }));
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('patients', b.dataset.d, PAGES.patients));
  },

  async treatments() {
    const list = await api('GET', '/treatments');
    const categories = new Map();
    list.forEach(treatment => {
      const category = String(treatment.category || 'General').trim() || 'General';
      if (!categories.has(category)) categories.set(category, []);
      categories.get(category).push(treatment);
    });
    $('#main').innerHTML = head('Treatments', 'Treatment catalog and pricing', '<button class="p" id="nt">+ Add Treatment</button>') +
      (categories.size ? `<div class="treatment-catalog">${[...categories.entries()].map(([category, treatments]) => `
        <section class="card treatment-category"><h2>${esc(category)}</h2>
          ${treatments.map(t => `<div class="treatment-row"><div class="treatment-item-details"><b>${esc(t.name)}</b>
            ${t.duration ? `<small>🕒 ${esc(t.duration)}</small>` : ''}
            ${t.description ? `<small>${esc(t.description)}</small>` : ''}
          </div><div class="treatment-row-actions"><b class="${t.priceSet === false ? 'treatment-unpriced' : 'treatment-price'}">${t.priceSet === false ? 'Price not set' : money(t.price)}</b>
            <button type="button" class="ic" data-e="${t.id}" aria-label="Edit treatment" title="Edit treatment">✏️</button><button type="button" class="ic" data-d="${t.id}" aria-label="Delete treatment" title="Delete treatment">🗑️</button>
          </div></div>`).join('')}
        </section>`).join('')}</div>` : '<div class="card empty">No treatments yet</div>');
    const F = [{ k: 'category', l: 'Category', req: 1 }, { k: 'name', l: 'Treatment name', w: 1, req: 1 }, { k: 'price', l: 'Price (' + CUR + ')', t: 'number', currency: true, req: 1 }, { k: 'duration', l: 'Estimated duration' }, { k: 'description', l: 'Description', t: 'textarea', w: 1 }];
    $('#nt').onclick = () => modal('New Treatment', F, { category: 'General', price: 0 }, async o => { await api('POST', '/treatments', { ...o, priceSet: true }); PAGES.treatments(); });
    document.querySelectorAll('.treatment-category [data-e]').forEach(button => button.onclick = () => {
      const treatment = list.find(item => item.id == button.dataset.e);
      if (!treatment) return;
      modal('Edit Treatment', F, { ...treatment, category: treatment.category || 'General' }, async o => {
        o.priceSet = treatment.priceSet === false && Number(o.price) === 0 ? false : true;
        await api('PUT', '/treatments/' + treatment.id, o);
        PAGES.treatments();
      });
    });
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('treatments', b.dataset.d, PAGES.treatments));
  },

  async appointments() {
    const [list, pts, dts] = await Promise.all([api('GET', '/appointments'), api('GET', '/patients'), api('GET', '/dentists')]);
    $('#main').innerHTML = head('Appointments', 'Schedule and consultation management', '<button class="p" id="na">+ New Appointment</button>') +
      `<div class="card"><table><tr><th>Patient</th><th>Date & Time</th><th>Dentist</th><th>Reason</th><th>Status</th><th>Actions</th></tr>
      ${list.map(a => `<tr><td>${esc(a.patientName)}</td><td>${esc(a.date)} ${esc(a.time)}</td><td>${esc(a.dentistName)}</td><td>${esc(a.reason)}</td>
      <td><select data-s="${a.id}" style="width:auto">${['scheduled', 'completed', 'cancelled'].map(s => `<option ${a.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td><td><button class="ic" data-d="${a.id}">🗑️</button></td></tr>`).join('')}</table>
      ${list.length ? '' : '<div class="empty">No appointments</div>'}</div>`;
    const F = [{ k: 'patientId', l: 'Patient', t: 'select', w: 1, o: pts.map(p => [p.id, p.firstName + ' ' + p.lastName]) }, { k: 'dentistId', l: 'Dentist', t: 'select', w: 1, o: dts.map(d => [d.id, 'Dr. ' + d.firstName + ' ' + d.lastName]) }, { k: 'date', l: 'Date', t: 'date' }, { k: 'time', l: 'Time', t: 'time' }, { k: 'reason', l: 'Reason', w: 1 }];
    $('#na').onclick = () => {
      if (!pts.length) return toast('Add a patient first');
      modal('New Appointment', F, { date: new Date().toISOString().slice(0, 10), time: '09:00' }, async o => {
        const p = pts.find(x => x.id == o.patientId), d = dts.find(x => x.id == o.dentistId);
        await api('POST', '/appointments', { ...o, patientName: p ? p.firstName + ' ' + p.lastName : '', dentistName: d ? 'Dr. ' + d.firstName + ' ' + d.lastName : '-', status: 'scheduled' });
        PAGES.appointments();
      });
    };
    document.querySelectorAll('[data-s]').forEach(s => s.onchange = async () => { await api('PUT', '/appointments/' + s.dataset.s, { status: s.value }); });
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('appointments', b.dataset.d, PAGES.appointments));
  },

  async queue(filter = 'all', q = '') {
    const all = await api('GET', '/queue');
    const c = s => all.filter(x => x.status === s).length;
    const list = all.filter(x => (filter === 'all' || x.status === filter) && String(x.number).includes(q));
    const ST = ['pending', 'called', 'completed', 'cancelled'];
    $('#main').innerHTML = head('Queue Management', new Date().toLocaleDateString(APP_LANGUAGE === 'km' ? 'km-KH' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }), '<button class="p" id="gt">+ Generate Ticket</button> <button class="d" id="rq">Reset Queue</button>') +
      `<div class="stats">${[['Total', all.length], ['Pending', c('pending')], ['Called', c('called')], ['Completed', c('completed')]].map(x => `<div class="card stat" style="text-align:center"><b>${x[1]}</b>${x[0]}</div>`).join('')}</div>
      <div class="card chips nopr">${['all', ...ST].map(s => `<button data-f="${s}" class="${filter === s ? 'on' : ''}">${s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</div>
      ${list.length ? list.map(t => `<div class="q"><div><span class="qn">#${t.number}</span><b>${t.status}</b> <small>${t.time}</small></div><div>
      <button class="g" data-pr="${t.number}">🖨 Print</button> <select data-s="${t.id}" style="width:auto">${ST.map(s => `<option ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select> <button class="d" data-d="${t.id}">🗑</button></div></div>`).join('') : '<div class="card empty"><h3>No ticket</h3>Generate a ticket to start</div>'}`;
    $('#gt').onclick = async () => { await api('POST', '/queue', {}); PAGES.queue(filter); };
    $('#rq').onclick = async () => { if (confirmInApp('Reset the whole queue?')) { await api('DELETE', '/queue'); PAGES.queue(); } };
    document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => PAGES.queue(b.dataset.f));
    document.querySelectorAll('[data-s]').forEach(s => s.onchange = async () => { await api('PUT', '/queue/' + s.dataset.s, { status: s.value }); PAGES.queue(filter); });
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('queue', b.dataset.d, () => PAGES.queue(filter)));
    document.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => printWin(`<div style="text-align:center;font-family:sans-serif"><h1>${esc(CLINIC.name)}</h1><h2>Ticket #${b.dataset.pr}</h2></div>`));
  },

  async record(pid, sf = '') {
    const pts = await api('GET', '/patients');
    const p = pts.find(x => x.id == pid);
    const recs = p ? (await api('GET', '/records')).filter(r => r.patientId == p.id) : [];
    const trs = p ? await api('GET', '/treatments') : [];
    const selectedTreatmentIds = new Set(), selectedTeeth = new Set();
    const treatmentGroups = new Map();
    trs.forEach(treatment => {
      const category = String(treatment.category || 'General').trim() || 'General';
      if (!treatmentGroups.has(category)) treatmentGroups.set(category, []);
      treatmentGroups.get(category).push(treatment);
    });
    const TOP = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28], BOT = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
    const st = n => { const r = recs.filter(x => x.tooth == n).pop(); return r ? r.status : ''; };
    const row = (arr, n) => { const cut = (16 - n) / 2; return `<div class="row">${arr.slice(Math.ceil(cut), 16 - Math.floor(cut)).map(t => `<button type="button" class="tooth ${st(t)} ${selectedTeeth.has(t) ? 'selected' : ''}" data-t="${t}" aria-pressed="${selectedTeeth.has(t)}" title="Tooth ${t}">${t}</button>`).join('')}</div>`; };
    const hist = recs.filter(r => !sf || r.status === sf);
    const treatmentPicker = `<section class="record-treatment-picker nopr">
      <div class="record-treatment-heading"><div><h3>Choose treatments</h3><p>Orthodontic items apply to the whole mouth; select teeth for other treatments.</p></div><span class="record-selection-summary" id="record-selection-summary">0 treatments · 0 teeth · 0 records</span></div>
      ${treatmentGroups.size ? `<div class="record-treatment-groups">${[...treatmentGroups.entries()].map(([category, treatments]) => `<fieldset class="record-treatment-group"><legend>${esc(category)}</legend>
        ${category.toLowerCase() === 'orthodontic treatment' ? '<small class="record-treatment-scope">Whole-mouth treatment — no tooth selection needed</small>' : ''}
        ${treatments.map(treatment => `<label class="record-treatment-option"><input type="checkbox" data-record-treatment="${esc(treatment.id)}" value="${esc(treatment.id)}"><span><b>${esc(treatment.name)}</b><small>${treatment.priceSet === false ? 'Price not set' : money(treatment.price)}</small></span></label>`).join('')}
      </fieldset>`).join('')}</div>` : '<div class="empty">No treatments available</div>'}
      <div class="record-treatment-footer"><label>Status<select id="record-treatment-status"><option value="completed">completed</option><option value="planned">planned</option><option value="urgent">urgent</option></select></label>
        <label class="record-treatment-notes">Notes<textarea id="record-treatment-notes" rows="2"></textarea></label>
        <button type="button" class="p" id="apply-record-treatments" disabled>Apply selected treatments</button>
      </div>
    </section>`;
    $('#main').innerHTML = head('Dental Record', 'Odontogram and treatment history') + `<div class="split"><div class="card"><input placeholder="Search..." id="ps">${pts.map(x => `<div class="pl ${p && p.id === x.id ? 'on' : ''}" data-p="${x.id}"><b>${esc(x.firstName)} ${esc(x.lastName)}</b><br><small>ID: ${x.id}</small></div>`).join('')}</div>
    <div class="card">${p ? `<div style="display:flex;justify-content:space-between"><h2>${esc(p.firstName)} ${esc(p.lastName)}</h2><div class="legend"><span><i class="dot" style="background:var(--g)"></i>COMPLETED</span><span><i class="dot" style="background:var(--y)"></i>PLANNED</span><span><i class="dot" style="background:var(--r)"></i>URGENT</span></div></div>
    ${treatmentPicker}
    <div class="cnt"><div><b>TOP TEETH</b><span class="n"><button class="d" data-c="topTeeth,-2">−</button>${p.topTeeth}<button class="p" data-c="topTeeth,2">+</button></span></div><div><b>BOTTOM TEETH</b><span class="n"><button class="d" data-c="bottomTeeth,-2">−</button>${p.bottomTeeth}<button class="p" data-c="bottomTeeth,2">+</button></span></div></div>
    ${row(TOP, p.topTeeth)}<div class="median">MEDIAN LINE</div>${row(BOT, p.bottomTeeth)}
    <h3>Treatment History</h3><div class="nopr"><select id="hf" style="width:auto"><option value="">All Statuses</option>${['completed', 'planned', 'urgent'].map(s => `<option ${sf === s ? 'selected' : ''}>${s}</option>`).join('')}</select> <button class="d" id="print-record">⬇ Download PDF</button> <button class="p" id="new-lab-form">+ Lab Form</button></div>
    ${hist.length ? `<table><tr><th>Date</th><th>Tooth</th><th>Treatment</th><th>Status</th><th>Notes</th><th>Actions</th></tr>${hist.map(r => `<tr><td>${esc(r.date)}</td><td>${r.tooth == null ? 'Whole mouth' : esc(r.tooth)}</td><td>${esc(r.treatment)}</td><td><span class="tag ${r.status === 'urgent' ? 'r' : r.status === 'planned' ? 'y' : ''}">${esc(r.status)}</span></td><td>${esc(r.notes)}</td><td><button type="button" class="ic" data-record-edit="${esc(r.id)}" title="Edit treatment record" aria-label="Edit treatment record">✏️</button><button type="button" class="ic" data-record-delete="${esc(r.id)}" title="Delete treatment record" aria-label="Delete treatment record">🗑️</button></td></tr>`).join('')}</table>` : '<div class="empty">No records found matching the filters.</div>'}`
        : '<div class="empty"><h3>Select a Patient</h3>Choose a patient from the list to see their odontogram</div>'}</div></div>`;
    document.querySelectorAll('#main [data-p]').forEach(e => e.onclick = () => PAGES.record(e.dataset.p));
    if (!p) return;
    document.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => { const [k, d] = b.dataset.c.split(','); const v = Math.min(16, Math.max(0, p[k] + Number(d))); await api('PUT', '/patients/' + p.id, { [k]: v }); PAGES.record(p.id, sf); });
    document.querySelectorAll('[data-record-edit]').forEach(button => button.onclick = () => {
      const record = recs.find(item => item.id == button.dataset.recordEdit);
      if (!record) return;
      const availableTeeth = [...new Set([...TOP, ...BOT, ...(record.tooth == null ? [] : [Number(record.tooth)])])];
      const recordFields = [
        { k: 'date', l: 'Date', t: 'date', req: 1 },
        { k: 'tooth', l: 'Tooth', t: 'select', o: [['whole-mouth', 'Whole mouth'], ...availableTeeth.map(tooth => [String(tooth), String(tooth)])] },
        { k: 'treatment', l: 'Treatment', req: 1, w: 1 },
        { k: 'status', l: 'Status', t: 'select', o: ['completed', 'planned', 'urgent'] },
        { k: 'notes', l: 'Notes', t: 'textarea', w: 1 }
      ];
      modal('Edit Treatment Record', recordFields, {
        date: record.date || '',
        tooth: record.tooth == null ? 'whole-mouth' : String(record.tooth),
        treatment: record.treatment || '',
        status: record.status || 'completed',
        notes: record.notes || ''
      }, async values => {
        const updatedRecord = { ...values, tooth: values.tooth === 'whole-mouth' ? null : Number(values.tooth) };
        await api('PUT', '/records/' + encodeURIComponent(record.id), updatedRecord);
        toast('Treatment record updated');
        PAGES.record(p.id, sf);
      });
    });
    document.querySelectorAll('[data-record-delete]').forEach(button => button.onclick = () => del('records', button.dataset.recordDelete, () => PAGES.record(p.id, sf), 'Delete this treatment record?'));
    $('#hf').onchange = e => PAGES.record(p.id, e.target.value);
    const applyButton = $('#apply-record-treatments');
    const selectedTreatmentItems = () => trs.filter(treatment => selectedTreatmentIds.has(String(treatment.id)));
    const updateSelection = () => {
      const selectedTreatments = selectedTreatmentItems();
      const wholeMouthCount = selectedTreatments.filter(isWholeMouthTreatment).length;
      const toothSpecificCount = selectedTreatments.length - wholeMouthCount;
      const recordsCount = wholeMouthCount + toothSpecificCount * selectedTeeth.size;
      const billingTotal = selectedTreatments.reduce((total, treatment) => {
        const quantity = isWholeMouthTreatment(treatment) ? 1 : selectedTeeth.size;
        return total + (Number(treatment.price) || 0) * quantity;
      }, 0);
      const treatmentUnit = toothSpecificCount === 1 ? 'treatment' : 'treatments';
      const wholeMouthUnit = wholeMouthCount === 1 ? 'treatment' : 'treatments';
      const toothUnit = selectedTeeth.size === 1 ? 'tooth' : 'teeth';
      const recordUnit = recordsCount === 1 ? 'record' : 'records';
      const summaryParts = [];
      if (wholeMouthCount) summaryParts.push(`${wholeMouthCount} whole-mouth ${wholeMouthUnit}`);
      if (toothSpecificCount) summaryParts.push(`${toothSpecificCount} ${treatmentUnit} × ${selectedTeeth.size} ${toothUnit}`);
      $('#record-selection-summary').textContent = summaryParts.length
        ? `${summaryParts.join(' + ')} · ${recordsCount} ${recordUnit} · Estimated billing ${money(billingTotal)}`
        : `0 treatments · 0 teeth · 0 records · Estimated billing ${money(0)}`;
      applyButton.disabled = !selectedTreatments.length || (toothSpecificCount > 0 && selectedTeeth.size === 0);
      applyButton.textContent = recordsCount ? `Apply selected treatments (${recordsCount} ${recordUnit})` : 'Apply selected treatments';
    };
    document.querySelectorAll('[data-record-treatment]').forEach(input => input.onchange = () => {
      if (input.checked) selectedTreatmentIds.add(input.value);
      else selectedTreatmentIds.delete(input.value);
      if (!selectedTreatmentItems().some(treatment => !isWholeMouthTreatment(treatment))) {
        selectedTeeth.clear();
        document.querySelectorAll('[data-t]').forEach(button => {
          button.classList.remove('selected');
          button.setAttribute('aria-pressed', 'false');
        });
      }
      updateSelection();
    });
    document.querySelectorAll('[data-t]').forEach(button => button.onclick = () => {
      if (!selectedTreatmentIds.size) return toast('Select at least one treatment before choosing teeth.');
      if (!selectedTreatmentItems().some(treatment => !isWholeMouthTreatment(treatment))) {
        return toast('Orthodontic treatments apply to the whole mouth; teeth are not needed.');
      }
      const tooth = Number(button.dataset.t);
      if (selectedTeeth.has(tooth)) selectedTeeth.delete(tooth);
      else selectedTeeth.add(tooth);
      button.classList.toggle('selected', selectedTeeth.has(tooth));
      button.setAttribute('aria-pressed', String(selectedTeeth.has(tooth)));
      updateSelection();
    });
    applyButton.onclick = async () => {
      const selectedTreatments = selectedTreatmentItems();
      const teeth = [...selectedTeeth];
      const wholeMouthCount = selectedTreatments.filter(isWholeMouthTreatment).length;
      const toothSpecificTreatments = selectedTreatments.filter(treatment => !isWholeMouthTreatment(treatment));
      const recordsCount = wholeMouthCount + toothSpecificTreatments.length * teeth.length;
      if (!recordsCount || (toothSpecificTreatments.length && !teeth.length)) return;
      applyButton.disabled = true;
      let saved = 0;
      const saveRecord = async (treatment, tooth) => {
        const name = treatment.category ? `${treatment.category} - ${treatment.name}` : treatment.name;
        await api('POST', '/records', {
          patientId: p.id,
          tooth,
          treatment: name,
          status: $('#record-treatment-status').value,
          notes: $('#record-treatment-notes').value.trim(),
          price: Number(treatment.price) || 0
        });
        saved++;
      };
      try {
        for (const treatment of selectedTreatments.filter(isWholeMouthTreatment)) await saveRecord(treatment, null);
        for (const tooth of teeth) {
          for (const treatment of toothSpecificTreatments) await saveRecord(treatment, tooth);
        }
      } catch (error) {
        toast(`${saved} of ${recordsCount} records saved. ${error.message}`);
        if (saved) PAGES.record(p.id, sf);
        else updateSelection();
        return;
      }
      toast(`Saved ${saved} treatment ${saved === 1 ? 'record' : 'records'}`);
      PAGES.record(p.id, sf);
    };
  },

  async dentists() {
    const list = await api('GET', '/dentists');
    $('#main').innerHTML = head('Dentists', 'Manage practitioners and their commissions', '<button class="p" id="nd">+ Add Dentist</button>') +
      `<div class="card"><table><tr><th>Dentist</th><th>Specialty</th><th>Commission (%)</th><th>Actions</th></tr>
      ${list.map(d => `<tr><td><div class="profile-cell">${profilePhoto(d.photo)}<div><b>Dr. ${esc(d.firstName)} ${esc(d.lastName)}</b><br><small>${esc(d.email)}</small></div></div></td><td><span class="tag">${esc(d.specialty)}</span></td><td>${d.commission}%</td><td><button class="ic" data-e="${d.id}">✏️</button><button class="ic" data-d="${d.id}">🗑️</button></td></tr>`).join('')}</table></div>`;
    const F = [{ k: 'firstName', l: 'First name', req: 1 }, { k: 'lastName', l: 'Last name', req: 1 }, { k: 'specialty', l: 'Specialty' }, { k: 'commission', l: 'Commission (%)', t: 'number' }, { k: 'phone', l: 'Phone' }, { k: 'email', l: 'Email', t: 'email' }, { k: 'photo', l: 'Profile photo', t: 'file', w: 1 }];
    $('#nd').onclick = () => modal('Add Dentist', F, { specialty: 'Dentist', commission: 0 }, async o => { await api('POST', '/dentists', o); toast('Dentist ' + o.firstName + ' added successfully'); PAGES.dentists(); });
    document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => modal('Edit Dentist', F, list.find(d => d.id == b.dataset.e), async o => { await api('PUT', '/dentists/' + b.dataset.e, o); PAGES.dentists(); }));
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('dentists', b.dataset.d, PAGES.dentists));
  }
};

