// Clinic operations: dashboard, expenses, inventory, reports, personnel, and imaging.
const sum = (a, k) => a.reduce((s, x) => s + (Number(x[k]) || 0), 0);
const nowDay = () => new Date().toISOString().slice(0, 10);
const kpi = (label, val, bg, col, extra = '') => `<div class="card" style="background:${bg};border:1.5px solid ${col}55;margin:0"><span style="font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--mut)">${label}</span><b style="display:block;font-size:30px;margin:8px 0;color:${col}">${val}</b>${extra}</div>`;
const barChart = pay => {
  const y = new Date().getFullYear(), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const v = M.map((_, i) => pay.filter(p => (p.date || '').startsWith(y + '-' + String(i + 1).padStart(2, '0'))).reduce((s, p) => s + p.amount, 0)), mx = Math.max(1, ...v);
  return `<div class="card"><h3>📈 Monthly Revenue (${y})</h3><div style="display:flex;align-items:flex-end;gap:2%;height:200px;background:#f5f3ff;border-radius:16px;padding:10px 20px">${v.map((x, i) => `<div style="flex:1;text-align:center"><div title="${money(x)}" style="height:${Math.max(x / mx * 170, x ? 4 : 0)}px;background:linear-gradient(#818cf8,#4f46e5);border-radius:10px 10px 0 0"></div><small style="color:var(--mut);font-weight:700">${M[i]}</small></div>`).join('')}</div></div>`;
};

// ---------- Dashboard ----------
PAGES.dashboard = async () => {
  const [s, pay, exp, prods, apps] = await Promise.all([api('GET', '/stats'), api('GET', '/payments'), api('GET', '/expenses'), api('GET', '/products'), api('GET', '/appointments')]);
  const rev = sum(pay, 'amount'), ex = sum(exp, 'amount'), ym = nowDay().slice(0, 7);
  const ser = a => Array.from({ length: 31 }, (_, i) => sum(a.filter(x => x.date === ym + '-' + String(i + 1).padStart(2, '0')), 'amount'));
  const R = ser(pay), E = ser(exp), mx = Math.max(1, ...R, ...E), pts = a => a.map((v, i) => `${40 + i * 23},${190 - v / mx * 170}`).join(' ');
  const low = prods.filter(p => p.quantity <= 10).length;
  $('#main').innerHTML = `<div class="stats">
    <a class="card stat dashboard-link" href="#patients" data-dashboard-link="patients"><span>TOTAL PATIENTS</span><b>${s.patients}</b></a><a class="card stat dashboard-link" href="#appointments" data-dashboard-link="appointments"><span>APPOINTMENTS (TODAY)</span><b>${s.appointmentsToday}</b></a>
    <a class="card stat dashboard-link" href="#payments" data-dashboard-link="payments"><span>TOTAL REVENUE</span><b>${money(rev)}</b></a><a class="card stat dashboard-link" href="#reports" data-dashboard-link="reports"><span>NET PROFIT</span><b>${money(rev - ex)}</b></a></div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:20px"><div class="card"><div style="display:flex;justify-content:space-between"><div><h3 style="margin:0">Cash Flow</h3><small>REVENUE VS EXPENSES (CURRENT MONTH)</small></div><small><i class="dot" style="background:var(--g)"></i>REVENUE <i class="dot" style="background:var(--r)"></i>EXPENSES</small></div>
    <svg viewBox="0 0 760 230" style="width:100%"><line x1="40" y1="190" x2="740" y2="190" stroke="#e2e8f0"/><text x="0" y="24" font-size="10" fill="#94a3b8">${money(mx)}</text><text x="0" y="194" font-size="11" fill="#94a3b8">0</text>
    <polyline points="${pts(R)}" fill="none" stroke="#10b981" stroke-width="3"/><polyline points="${pts(E)}" fill="none" stroke="#f43f5e" stroke-width="3"/>${R.map((_, i) => i % 3 ? '' : `<text x="${40 + i * 23}" y="215" font-size="10" fill="#94a3b8">${String(i + 1).padStart(2, '0')}</text>`).join('')}</svg></div>
    <div class="card"><h3 style="margin:0">Recent Appointments</h3><small>LATEST CONSULTATIONS</small>${apps.slice(-5).reverse().map(a => `<p><b>${esc(a.patientName)}</b><br><small>${fdate(a.date)} ${esc(a.time)} · ${esc(a.reason)}</small></p>`).join('') || '<div class="empty">No appointments yet</div>'}<hr><small>STOCK ALERT</small> <span class="tag ${low ? 'r' : ''}" style="float:right">${low} items low</span></div></div>`;
  document.querySelectorAll('[data-dashboard-link]').forEach(a => a.onclick = e => { e.preventDefault(); go(a.dataset.dashboardLink); });
};

// ---------- Expenses ----------
PAGES.expenses = async (q = '') => {
  const all = await api('GET', '/expenses'), list = all.filter(e => (e.description + e.category).toLowerCase().includes(q.toLowerCase()));
  $('#main').innerHTML = head('Expenses', 'Manage clinic spending', '<button class="p" id="ne">+ New Expense</button>') +
    `<div class="card" style="max-width:420px;background:#fff1f2"><span style="color:var(--r);font-weight:700;font-size:12px">TOTAL EXPENSES</span><b style="display:block;font-size:30px">${money(sum(all, 'amount'))}</b></div>
    <div class="card"><input id="eq" placeholder="Search an expense..." value="${esc(q)}" style="max-width:380px"><table><tr><th>Description</th><th>Category</th><th>Date</th><th>Amount</th><th>Actions</th></tr>
    ${list.map(e => `<tr><td><b>${esc(e.description)}</b></td><td><span class="tag" style="background:#f1f5f9;color:var(--mut)">${esc(e.category).toUpperCase()}</span></td><td>${fdate(e.date)}</td><td><b>${money(e.amount)}</b></td><td><button class="ic" data-d="${e.id}">🗑️</button></td></tr>`).join('')}</table></div>`;
  $('#eq').onchange = e => PAGES.expenses(e.target.value);
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('expenses', b.dataset.d, () => PAGES.expenses(q)));
  $('#ne').onclick = () => modal('Add Expense', [{ k: 'description', l: 'Description', w: 1, req: 1 }, { k: 'amount', l: 'Amount (' + CUR + ')', t: 'number', currency: true }, { k: 'category', l: 'Category', t: 'select', o: ['Other', 'Utilities', 'Supplies', 'Salaries', 'Rent', 'Equipment', 'Maintenance'] }, { k: 'date', l: 'Date', t: 'date', w: 1 }],
    { amount: 0, category: 'Other', date: nowDay() }, async o => { if (!o.description.trim() || !(o.amount > 0)) throw new Error('Enter description and amount'); await api('POST', '/expenses', o); toast('Expense added'); PAGES.expenses(); });
};

// ---------- Stock ----------
PAGES.stock = async (q = '') => {
  const [prods, mv] = await Promise.all([api('GET', '/products'), api('GET', '/movements')]);
  const list = prods.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  $('#main').innerHTML = head('Stock', 'Supplies and inventory management', `<input id="sq" placeholder="Search..." value="${esc(q)}" style="width:220px;display:inline-block;margin-right:10px"><button class="p" id="np">+ New Product</button>`) +
    `<div class="grid3">${list.map(p => `<div class="card" style="margin:0"><div style="text-align:right"><button class="ic" data-e="${p.id}">✏️</button><button class="ic" data-d="${p.id}">🗑️</button></div><h3 style="margin:0">${esc(p.name)}</h3><small style="color:var(--mut);font-weight:700">UNIT: ${esc(p.unit).toUpperCase()}</small>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px"><div><b style="font-size:28px;color:${p.quantity <= 10 ? 'var(--r)' : 'inherit'}">${p.quantity}</b><br><small>IN STOCK</small></div><div><button class="g" data-in="${p.id}">⬆</button> <button class="d" data-out="${p.id}">⬇</button></div></div></div>`).join('')}</div>
    <div class="card" style="margin-top:20px"><h3>🕒 Movement History</h3><table><tr><th>Date</th><th>Product</th><th>Type</th><th>Quantity</th><th>Reason</th><th>Actions</th></tr>${mv.slice().reverse().map(m => `<tr><td>${esc(m.stamp)}</td><td>${esc(m.productName)}</td><td><span class="tag ${m.type === 'exit' ? 'r' : ''}">${m.type.toUpperCase()}</span></td><td><b>${m.quantity}</b></td><td><i>${esc(m.reason)}</i></td><td><button class="ic" data-m="${m.id}">🗑️</button></td></tr>`).join('')}</table></div>`;
  $('#sq').onchange = e => PAGES.stock(e.target.value);
  const F = [{ k: 'name', l: 'Product name', w: 1, req: 1 }, { k: 'unit', l: 'Unit', t: 'select', o: ['unit', 'boxes', 'packs', 'bottles'] }, { k: 'quantity', l: 'Initial quantity', t: 'number' }];
  $('#np').onclick = () => modal('New Product', F, { unit: 'unit', quantity: 0 }, async o => { await api('POST', '/products', o); PAGES.stock(q); });
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => modal('Edit Product', F, prods.find(p => p.id == b.dataset.e), async o => { await api('PUT', '/products/' + b.dataset.e, o); PAGES.stock(q); }));
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('products', b.dataset.d, () => PAGES.stock(q)));
  const move = (id, type) => {
    const p = prods.find(x => x.id == id);
    modal(type === 'entry' ? 'Stock Entry' : 'Stock Exit', [{ k: 'quantity', l: `Quantity (${p.name})`, t: 'number', w: 1 }, { k: 'reason', l: 'Reason / Details', t: 'textarea', w: 1 }], { quantity: 10 }, async o => {
      if (!(o.quantity > 0)) throw new Error('Invalid quantity');
      if (type === 'exit' && o.quantity > p.quantity) throw new Error('Not enough stock');
      await api('POST', '/movements', { productId: p.id, productName: p.name, type, quantity: o.quantity, reason: o.reason, stamp: new Date().toLocaleString('en-GB') });
      await api('PUT', '/products/' + p.id, { quantity: p.quantity + (type === 'entry' ? o.quantity : -o.quantity) }); PAGES.stock(q);
    });
  };
  document.querySelectorAll('[data-in]').forEach(b => b.onclick = () => move(b.dataset.in, 'entry'));
  document.querySelectorAll('[data-out]').forEach(b => b.onclick = () => move(b.dataset.out, 'exit'));
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = async () => {
    const m = mv.find(x => x.id == b.dataset.m), p = prods.find(x => x.id == m.productId);
    if (!confirmInApp('Delete this movement? Stock will be reverted.')) return;
    if (p) await api('PUT', '/products/' + p.id, { quantity: p.quantity + (m.type === 'entry' ? -m.quantity : m.quantity) });
    await api('DELETE', '/movements/' + m.id); PAGES.stock(q);
  });
};

// ---------- Reports ----------
PAGES.reports = async (tab = 'financial') => {
  const [pay, exp, pts, apps, prods] = await Promise.all([api('GET', '/payments'), api('GET', '/expenses'), api('GET', '/patients'), api('GET', '/appointments'), api('GET', '/products')]);
  const rev = sum(pay, 'amount'), ex = sum(exp, 'amount');
  const T = {
    financial: [['Date', 'Description', 'Type', 'Amount'], [...pay.map(p => [p.date, `${p.patientName} (invoice #${p.invoiceId})`, 'Revenue', money(p.amount)]), ...exp.map(e => [e.date, e.description, 'Expense', money(e.amount)])].sort((a, b) => a[0] < b[0] ? 1 : -1).map(r => [fdate(r[0]), ...r.slice(1)])],
    patients: [['Nom', 'Code', 'Téléphone', 'Email', 'Inscrit'], pts.map(p => [p.firstName + ' ' + p.lastName, p.code, p.phone, p.email, fdate(p.registered)])],
    appointments: [['Date', 'Heure', 'Patient', 'Motif', 'Statut'], apps.map(a => [fdate(a.date), a.time, a.patientName, a.reason, a.status])],
    stock: [['Produit', 'Unité', 'Quantité'], prods.map(p => [p.name, p.unit, p.quantity])]
  };
  const [h, rows] = T[tab], tbl = `<table id="rt"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
  $('#main').innerHTML = `<div class="card" style="display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,#faf5ff,#fff1f2)"><div><h1 style="margin:0;color:#7c3aed;font-size:34px">Reports</h1><small>📊 Complete analysis of your data</small></div><div><button class="g" id="xl">Excel (XLSX)</button> <button class="p" id="pf">⬇ PDF</button></div></div>
  <div class="stats">${kpi('TOTAL REVENUE', money(rev), '#ecfdf5', '#059669')}${kpi('NET PROFIT', money(rev - ex), '#eef2ff', '#4f46e5')}${kpi('EXPENSES', money(ex), '#fff1f2', '#e11d48')}${kpi('ACTIVE PATIENTS', pts.length, '#fffbeb', '#d97706')}</div>
  <div class="chips" style="margin-bottom:20px">${[['financial', '$ Financial'], ['patients', '👥 Patients'], ['appointments', '📅 Appointments'], ['stock', '📦 Stock']].map(t => `<button data-t="${t[0]}" class="${tab === t[0] ? 'on' : ''}" style="${tab === t[0] ? 'background:#6d28d9' : 'background:#fff'}">${t[1]}</button>`).join('')}</div>
  ${barChart(pay)}<div class="card"><h3>Details - ${tab[0].toUpperCase() + tab.slice(1)}</h3>${tbl}${rows.length ? '' : '<div class="empty">No data</div>'}</div>`;
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => PAGES.reports(b.dataset.t));
  $('#pf').onclick = () => printWin(`<div class="b"><h1>Report - ${tab}</h1>Revenue: ${money(rev)} | Expenses: ${money(ex)} | Net profit: ${money(rev - ex)}${tbl}</div>`);
  $('#xl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + tbl], { type: 'application/vnd.ms-excel' })); a.download = `report_${tab}_${nowDay()}.xls`; a.click(); };
};

// ---------- Personnel ----------
PAGES.staff = async () => {
  const list = await api('GET', '/staff');
  $('#main').innerHTML = head('Personnel', 'Clinic team management', '<button class="p" id="nm">+ Add Member</button>') +
    (list.length ? `<div class="grid3">${list.map(m => `<div class="card staff-card" style="margin:0"><div style="text-align:right"><button class="ic" type="button" data-view-staff="${m.id}" aria-label="View Profile" title="View Profile">👁️</button><button class="ic" data-e="${m.id}">✏️</button><button class="ic" data-d="${m.id}">🗑️</button></div><div class="staff-profile">${profilePhoto(m.photo)}<div><h3 style="margin:0">${esc(m.firstName)} ${esc(m.lastName)}</h3><span class="tag">${esc(m.role).toUpperCase()}</span> <small>${esc(m.specialty)}</small></div></div><p><small>📞 ${esc(m.phone)}<br>✉️ ${esc(m.email)}</small></p></div>`).join('')}</div>` : '<div class="empty">No team members yet</div>');
  const F = [{ k: 'firstName', l: 'First name', req: 1 }, { k: 'lastName', l: 'Last name', req: 1 }, { k: 'role', l: 'Role', t: 'select', w: 1, o: ['Dentist', 'Assistant', 'Receptionist', 'Nurse', 'Accountant', 'Other'] }, { k: 'specialty', l: 'Specialty (optional)', w: 1 }, { k: 'phone', l: 'Phone' }, { k: 'email', l: 'Email', t: 'email' }, { k: 'photo', l: 'Profile photo', t: 'file', w: 1 }];
  $('#nm').onclick = () => modal('New Member', F, { role: 'Dentist' }, async o => { await api('POST', '/staff', o); PAGES.staff(); });
  document.querySelectorAll('[data-view-staff]').forEach(button => button.onclick = () => {
    const member = list.find(m => m.id == button.dataset.viewStaff);
    if (!member) return;
    viewProfile('Personnel Profile', `${member.firstName} ${member.lastName}`, member.photo, [
      { label: 'Role', value: member.role },
      { label: 'Specialty', value: member.specialty },
      { label: 'Phone', value: member.phone },
      { label: 'Email', value: member.email }
    ]);
  });
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => modal('Edit Member', F, list.find(m => m.id == b.dataset.e), async o => { await api('PUT', '/staff/' + b.dataset.e, o); PAGES.staff(); }));
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('staff', b.dataset.d, PAGES.staff));
};

// ---------- Imaging ----------
PAGES.imaging = async (pid, q = '') => {
  const [pts, imgs] = await Promise.all([api('GET', '/patients'), api('GET', '/images')]);
  const p = pts.find(x => x.id == pid), mine = p ? imgs.filter(i => i.patientId == p.id) : [];
  const L = pts.filter(x => (x.firstName + ' ' + x.lastName).toLowerCase().includes(q.toLowerCase()));
  $('#main').innerHTML = `<div class="split"><div class="card"><h3>Patients</h3><input id="iq" placeholder="Search..." value="${esc(q)}">${L.map(x => `<div class="pl ${p && p.id === x.id ? 'on' : ''}" data-p="${x.id}"><b>${esc(x.firstName)} ${esc(x.lastName)}</b><br><small>${esc(x.phone)}</small></div>`).join('')}</div>
  <div><div class="top"><div><h1>Image Gallery</h1><p>X-rays and clinical photos</p></div>${p ? '<button class="p" id="as">+ Add Scan</button>' : ''}</div>
  ${!p ? '<div class="empty"><h3>Select a Patient</h3>Choose a patient to see their images</div>' : mine.length ? `<div class="grid3">${mine.map(i => `<div class="card" style="margin:0;padding:12px"><img src="${i.data}" data-v="${i.id}" style="width:100%;height:170px;object-fit:cover;border-radius:14px;cursor:pointer"><p><span class="tag">${esc(i.type)}</span> <small>${fdate(i.date)}</small><br>${esc(i.description)}</p><button class="d" data-d="${i.id}" style="padding:6px 12px">Delete</button></div>`).join('')}</div>` : '<div class="empty"><h3>No images</h3>Start by adding an X-ray or photo.</div>'}</div></div>`;
  document.querySelectorAll('#main [data-p]').forEach(e => e.onclick = () => PAGES.imaging(e.dataset.p, q));
  $('#iq').onchange = e => PAGES.imaging(pid, e.target.value);
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('images', b.dataset.d, () => PAGES.imaging(pid, q)));
  document.querySelectorAll('[data-v]').forEach(i => i.onclick = () => { const o = document.createElement('div'); o.className = 'ov'; o.innerHTML = `<img src="${i.src}" style="max-width:92vw;max-height:92vh;border-radius:16px">`; o.onclick = () => o.remove(); document.body.appendChild(o); });
  if (!p) return;
  $('#as').onclick = () => {
    const m = document.createElement('div'); m.className = 'ov'; let data = '';
    m.innerHTML = `<div class="md"><h3>Add Image</h3><label>Import image<div id="dz" style="border:2px dashed var(--g);border-radius:16px;background:#ecfdf5;padding:28px;text-align:center;cursor:pointer;color:var(--gd);text-transform:none">⬆ <b>Click to import</b><br><small>PNG, JPG, GIF (Max 5MB)</small></div></label><input type="file" id="fi" accept="image/png,image/jpeg,image/gif" hidden>
    <label style="margin-top:14px">Image type<select id="it"><option>Clinical Photo</option><option>X-Ray</option><option>Panoramic</option><option>Scan</option></select></label><label style="margin-top:14px">Description<input id="id" placeholder="Ex: Pre-operative panoramic X-ray"></label><div class="bt"><button class="g" id="mc">Cancel</button><button class="p" id="ms" disabled style="opacity:.5">Add</button></div></div>`;
    document.body.appendChild(m);
    $('#dz').onclick = () => m.querySelector('#fi').click();
    m.querySelector('#fi').onchange = e => { const f = e.target.files[0]; if (!f) return; if (f.size > 5 * 1024 * 1024) return toast('File too large (max 5MB)'); const r = new FileReader(); r.onload = () => { data = r.result; m.querySelector('#dz').innerHTML = '✅ ' + esc(f.name); const b = m.querySelector('#ms'); b.disabled = false; b.style.opacity = 1; }; r.readAsDataURL(f); };
    $('#mc').onclick = () => m.remove();
    $('#ms').onclick = async () => { await api('POST', '/images', { patientId: p.id, data, type: m.querySelector('#it').value, description: m.querySelector('#id').value, date: nowDay() }); m.remove(); toast('Image added'); PAGES.imaging(p.id, q); };
  };
};

// ---------- Settings ----------
PAGES.settings = async () => {
  const s = await api('GET', '/settings');
  $('#main').innerHTML = head('Settings', 'Clinic information used on invoices and documents') + `<div class="card" style="max-width:560px"><div class="fg"><label class="w">Clinic name<input id="sn" value="${esc(s.name)}"></label><label class="w">Address<input id="sa" value="${esc(s.addr)}"></label><label>Phone<input id="sp" value="${esc(s.phone)}"></label><label>Email<input id="se" value="${esc(s.email)}"></label></div><div class="bt"><button class="p" id="ss">Save</button></div></div>`;
  $('#ss').onclick = async () => { const o = await api('PUT', '/settings', { name: $('#sn').value, addr: $('#sa').value, phone: $('#sp').value, email: $('#se').value }); Object.assign(CLINIC, o); toast('Settings saved'); };
};

// ---------- Close Payment Period (payslips) ----------
function payslip(d, list) {
  const tot = list.reduce((s, i) => s + i.total * d.commission / 100, 0);
  printWin(`<style>th{background:#1e2a44!important}</style><div class="b"><h1 style="text-align:center;font-weight:normal">FICHE DE PAIE</h1><p>Cabinet: ${esc(CLINIC.name)}<br>Adresse: ${esc(CLINIC.addr)}<br>Téléphone: ${esc(CLINIC.phone)}</p><h2>Dr. ${esc(d.firstName)} ${esc(d.lastName)}</h2><p>Spécialité: ${esc(d.specialty)}<br>Email: ${esc(d.email)}<br>Téléphone: ${esc(d.phone)}</p>
  <h3>RÉSUMÉ DES COMMISSIONS</h3><table><tr><th>Facture</th><th>Date</th><th>Commission</th><th>Montant Facture</th></tr>${list.map(i => `<tr><td>#${i.id}</td><td>${fdate(i.date)}</td><td>${money(i.total * d.commission / 100)}</td><td>${money(i.total)}</td></tr>`).join('')}</table><h2>TOTAL À PAYER: ${money(tot)}</h2><small>Générée le: ${new Date().toLocaleString('fr-FR')}</small></div>`);
}
const baseDentists = PAGES.dentists;
PAGES.dentists = async () => {
  await baseDentists();
  const b = $('#cm'); if (!b) return;
  b.onclick = async () => {
    const [ds, inv] = await Promise.all([api('GET', '/dentists'), api('GET', '/invoices')]);
    const open = inv.filter(i => i.status === 'paid' && !i.closed), rows = ds.map(d => ({ d, l: open.filter(i => i.dentistId == d.id) })).filter(r => r.l.length);
    if (!rows.length) return toast('Nothing to close');
    const c = r => r.l.reduce((s, i) => s + i.total * r.d.commission / 100, 0), m = document.createElement('div'); m.className = 'ov';
    m.innerHTML = `<div class="md"><h3>Close Payment Period</h3><div style="background:#fffbeb;border-left:4px solid var(--y);padding:12px;border-radius:8px;margin-bottom:14px"><b style="color:#92400e">Attention</b><br><small>This action will generate payslips for all dentists and close the period.</small></div><b>Payments Summary</b>
    ${rows.map((r, i) => `<div class="card" style="background:#f8fafc;box-shadow:none;margin:8px 0;padding:14px;display:flex;justify-content:space-between"><div><b>Dr. ${esc(r.d.firstName)} ${esc(r.d.lastName)}</b><br><small>${esc(r.d.specialty)}</small></div><div style="text-align:right"><b style="color:var(--gd)">${money(c(r))}</b><br><a data-pdf="${i}" style="cursor:pointer;color:var(--b);font-size:12px">⬇ PDF</a></div></div>`).join('')}
    <div class="card" style="background:#ecfdf5;box-shadow:none;padding:14px">Total to pay: <b style="font-size:20px;color:var(--gd)">${money(rows.reduce((s, r) => s + c(r), 0))}</b></div><div class="bt"><button class="g" id="mc">Cancel</button><button class="p" id="ms">🔒 Close and Download</button></div></div>`;
    document.body.appendChild(m);
    m.querySelectorAll('[data-pdf]').forEach(a => a.onclick = () => payslip(rows[a.dataset.pdf].d, rows[a.dataset.pdf].l));
    $('#mc').onclick = () => m.remove();
    $('#ms').onclick = async () => { for (const i of open) await api('PUT', '/invoices/' + i.id, { closed: true }); rows.forEach(r => payslip(r.d, r.l)); m.remove(); toast('Period closed'); PAGES.dentists(); };
  };
};

// ---------- Menu, clinic settings and boot ----------
NAV.length = 0;
NAV.push(['dashboard', 'Dashboard'], ['patients', 'Patients'], ['treatments', 'Treatments'], ['appointments', 'Appointments'], ['queue', 'Queue'], ['record', 'Dental Record'], ['prescriptions', 'Prescriptions'], ['insurance', 'Insurance'], ['billing', 'Billing'], ['payments', 'Payments'], ['expenses', 'Expenses'], ['dentists', 'Dentists'], ['stock', 'Stock'], ['reports', 'Reports'], ['staff', 'Personnel'], ['imaging', 'Imaging'], ['settings', 'Settings']);
const baseShowApp = showApp;
showApp = async () => { await baseShowApp(); try { Object.assign(CLINIC, await api('GET', '/settings')); } catch { } };
