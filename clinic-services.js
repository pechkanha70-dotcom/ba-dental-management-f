// Clinic services: billing, payments, insurance, prescriptions, and dentist commissions.
let CUR = 'KHR';
let USD_TO_KHR = 4000;
const displayAmount = n => CUR === 'KHR' ? (Number(n) || 0) * USD_TO_KHR : (Number(n) || 0);
const baseAmount = n => CUR === 'KHR' ? (Number(n) || 0) / USD_TO_KHR : (Number(n) || 0);
const money = n => displayAmount(n).toLocaleString('en-US', { maximumFractionDigits: CUR === 'KHR' ? 0 : 2 }).replace(/,/g, ' ') + ' ' + CUR;
const CLINIC = { name: 'BA Dental', addr: 'Clinic address', phone: '00000000', email: 'contact@badental.com' };
const fdate = d => (d || '').split('-').reverse().join('/');
const fdateTime = (date, timestamp) => {
  const formattedDate = fdate(date);
  if (!timestamp) return formattedDate;
  const recordedAt = new Date(timestamp);
  return Number.isNaN(recordedAt.getTime())
    ? formattedDate
    : `${formattedDate} ${recordedAt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
};

function printWin(html, targetWindow) {
  const w = targetWindow || window.open('', '_blank');
  if (!w) { toast('Allow pop-ups to print this document.'); return; }
  const header = CLINIC.headerImage ? `<div class="print-banner print-header" id="print-header"><img src="${esc(CLINIC.headerImage)}" alt=""></div>` : '';
  const footerImage = CLINIC.footerImage ? `<div class="print-banner"><img src="${esc(CLINIC.footerImage)}" alt=""></div>` : '';
  const footerText = CLINIC.footerText && CLINIC.footerText.trim() ? `<div class="print-footer-text">${esc(CLINIC.footerText.trim())}</div>` : '';
  const hasFooter = footerImage || footerText;
  const controls = `<div class="print-controls">${header ? '<label><input type="checkbox" id="show-print-header" checked> Show header</label>' : ''}${hasFooter ? '<label><input type="checkbox" id="show-print-footer" checked> Show footer</label>' : ''}<button id="print-document" type="button">Print</button></div>`;
  const footer = hasFooter ? `<div class="print-footer" id="print-footer">${footerImage}${footerText}</div>` : '';
  w.document.write(`<html><head><title>BA Dental</title><style>body{font-family:Arial,sans-serif;margin:0;color:#111}.h{background:#4caf50;color:#fff;padding:40px;display:flex;justify-content:space-between;align-items:center}.b{padding:24px 40px}.print-controls{position:sticky;top:0;display:flex;align-items:center;gap:16px;padding:12px 40px;background:#fff;border-bottom:1px solid #ddd;font-size:13px}.print-controls label{display:flex;align-items:center;gap:6px}.print-controls input{width:auto;margin:0}.print-controls button{border:0;border-radius:6px;background:#059669;color:#fff;padding:8px 16px;font:inherit;cursor:pointer}.print-banner{margin:16px 40px;text-align:center}.print-banner img{display:block;width:100%;max-height:90px;object-fit:contain}.print-footer-text{margin:0 40px 16px;text-align:center;white-space:pre-wrap;font-size:10px}table{width:100%;border-collapse:collapse;margin:16px 0}th{background:#4caf50;color:#fff;text-align:left;padding:10px}td{border:1px solid #ddd;padding:10px}.t{font-size:24px;color:#4caf50;font-weight:bold}hr{border:0;border-top:2px solid #4caf50;margin:20px 0}.od span{display:inline-block;width:30px;margin:2px;padding:5px 0;text-align:center;background:#ddd;font-size:11px;font-weight:bold}.completed{background:#4caf50!important;color:#fff}.planned{background:#fbc02d!important}.urgent{background:#f44336!important;color:#fff}.r{text-align:right}@media print{.print-controls{display:none!important}}</style></head><body>${controls}${header}${html}${footer}</body></html>`);
  w.document.close();
  const bindToggle = (controlId, contentId) => {
    const control = w.document.getElementById(controlId);
    if (control) control.onchange = () => { w.document.getElementById(contentId).style.display = control.checked ? '' : 'none'; };
  };
  bindToggle('show-print-header', 'print-header');
  bindToggle('show-print-footer', 'print-footer');
  w.document.getElementById('print-document').onclick = () => {
    const images = Array.from(w.document.querySelectorAll('.print-header img, .print-footer img'));
    Promise.all(images.map(image => new Promise(resolve => {
      if (image.complete) resolve();
      else { image.onload = resolve; image.onerror = resolve; }
    }))).then(() => w.print());
  };
}
const statusTag = s => `<span class="tag ${s === 'pending' || s === 'planned' || s === 'draft' ? 'y' : s === 'cancelled' || s === 'urgent' || s === 'inactive' ? 'r' : ''}">${String(s).toUpperCase()}</span>`;

function printInvoice(i, payments = [], targetWindow) {
  const invoicePayments = payments.filter(payment => String(payment.invoiceId) === String(i.id));
  const paid = Number(i.paid || invoicePayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0));
  const balance = Math.max(0, Number(i.total) - paid);
  const items = Array.isArray(i.items) ? i.items : [];
  const itemDiscountTotals = new Map();
  invoicePayments.forEach(payment => {
    (Array.isArray(payment.itemDiscounts) ? payment.itemDiscounts : []).forEach(discount => {
      const index = Number(discount.index);
      if (!Number.isInteger(index) || !items[index]) return;
      const item = items[index];
      const itemTotal = Number(item.price || 0) * Number(item.quantity || item.qty || 1);
      const value = Number(discount.value);
      if (!Number.isFinite(value) || value <= 0) return;
      const amount = discount.type === 'percent' ? itemTotal * value / 100 : value;
      itemDiscountTotals.set(index, (itemDiscountTotals.get(index) || 0) + amount);
    });
  });
  const itemRows = items.map((item, index) => {
    const quantity = Number(item.quantity || item.qty || 1);
    const amount = Number(item.price || 0) * quantity;
    const discount = itemDiscountTotals.get(index) || 0;
    return `<tr><td>${esc(item.name)}</td><td>${fdateTime(i.date, i.createdAt)}</td><td class="r">${quantity}</td><td class="r">${discount ? `-${money(discount)}` : '-'}</td><td class="r">${money(amount)}</td></tr>`;
  }).join('');
  const paymentHistory = invoicePayments.length
    ? `<h3 style="background:#eee;padding:12px;color:#4caf50">PAYMENT HISTORY</h3>
      <table><tr><th>Date</th><th>Method</th><th>Received by</th><th class="r">Received</th><th class="r">Applied</th><th class="r">Discount</th><th class="r">Change</th></tr>
      ${invoicePayments.map(payment => {
        const received = Number(payment.receivedAmount !== undefined ? payment.receivedAmount : payment.amount || 0);
        const applied = Number(payment.amount || 0);
        return `<tr><td>${fdateTime(payment.date, payment.recordedAt)}</td><td>${esc(payment.method || '-')}</td><td>${esc(payment.receivedBy || '-')}</td><td class="r">${money(received)}</td><td class="r">${money(applied)}</td><td class="r">${payment.discount ? money(payment.discount) : '-'}</td><td class="r">${payment.change ? money(payment.change) : '-'}</td></tr>`;
      }).join('')}</table>`
    : '<h3 style="background:#eee;padding:12px;color:#4caf50">PAYMENT HISTORY</h3><p>No payments recorded.</p>';
  printWin(`<style>.print-header{margin-bottom:4px}</style><div class="h" style="padding:4px 28px"><h1>INVOICE</h1><div>Invoice #${i.id}<br>Date: ${fdateTime(i.date, i.createdAt)}</div></div><div class="b" style="padding:0 28px"><b style="font-size:18px">${CLINIC.name}</b><br>${CLINIC.addr}<br>Phone: ${CLINIC.phone} | Email: ${CLINIC.email}<hr>
  <h3>INVOICE INFORMATION</h3><table style="border:0"><tr><td style="border:0">Patient: <b>${esc(i.patientName)}</b></td><td style="border:0">Practitioner: <b>${esc(i.dentistName)}</b></td></tr></table><hr>
  <table><tr><th>Treatment</th><th>Date</th><th class="r">Q</th><th class="r">Item discount</th><th class="r">Amount</th></tr>${itemRows || '<tr><td colspan="5">No invoice items</td></tr>'}</table>
  ${paymentHistory}
  <h3 style="background:#eee;padding:12px;color:#4caf50">FINANCIAL SUMMARY</h3>${i.discount ? `<p class="r">Discount: <span class="t">-${money(i.discount)}</span></p>` : ''}<p class="r">Total Amount: <span class="t">${money(i.total)}</span></p><p class="r">Paid: <span class="t">${money(paid)}</span></p><p class="r">Balance: <span class="t">${money(balance)}</span></p></div>`, targetWindow);
}

const LAB_WORK_GROUPS = [
  ['Implant Works', ['Zirconia on implant', 'Custom milled zirconia abutment', 'Titanium custom abutment', 'Metal ceramic on implant']],
  ['Metal-Free Ceramic', ['Zirconia', 'Post core zirconia', 'Anatomic zirconia', '3D anatomic zirconia', 'Glass ceramic (CAD)']],
  ['Ceramic Fused to Metal', ['Precious design', 'Metal ceramic', 'Ceramic nickel-free', 'Ceramic palladium']],
  ['Resin-Fused Metal and Full Metal', ['Resin fused metal', 'Full metal', 'Post and core ceramic resin']],
  ['Acrylic Resin and Cr-Co', ['Attachment key', 'Skeletal', 'Skeletal with ceramic', 'Denture setup', 'Denture repair', 'Flexible denture', 'Special tray', 'Magnetic overdenture', 'Space retainer', 'Space maintainer', 'Bleaching tray', 'Night guard']]
];
const LAB_DESIGN_GROUPS = [
  ['Color and Metal Design', ['No metal collar', 'Metal lingual collar', '360° metal collar', 'Metal lingual only', 'Metal occlusal excluding buccal cusp', 'Metal occlusal including buccal cusp', 'Occlusal island']],
  ['Pontic Design', ['Modified ridge', 'Full ridge', 'No ridge', 'No contact', 'Point contact', 'Ovate']],
  ['Contacts and Embrasures', ['Broad', 'Normal', 'Point']],
  ['Ceramic Margin', ['Facial 180°', 'All around 360°']]
];
const LAB_UPPER_TEETH = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LAB_LOWER_TEETH = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
const LAB_IMPLANT_SYSTEMS = ['EB', 'Ostem', 'Biotech', 'MIS', 'Ankylos', 'Amker', 'Mega', 'Gobal', 'Straumann', 'Dentium', 'Q Implant'];
const labChecks = (name, items, className = '', type = 'checkbox') => items.map(item => `<label class="lab-choice ${className}"><input type="${type}" name="${name}" value="${esc(item)}"><span>${esc(item)}</span></label>`).join('');
const labSection = (title, name, items) => `<section class="lab-section"><h4>${esc(title)}</h4><div class="lab-checks">${labChecks(name, items)}</div></section>`;

function openLabOrderForm(patient, records, dentists, filter) {
  const overlay = document.createElement('div');
  overlay.className = 'ov';
  const recordLocation = record => record.tooth == null ? 'Whole mouth' : `Tooth ${record.tooth}`;
  const workSections = LAB_WORK_GROUPS.map(([title, items]) => labSection(title, 'lab-work', items)).join('');
  const designSections = LAB_DESIGN_GROUPS.map(([title, items]) => labSection(title, 'lab-design', items)).join('');
  const relatedRecords = records.map(r => `<option value="${r.id}">${esc(fdate(r.date))} · ${esc(recordLocation(r))} · ${esc(r.treatment)}</option>`).join('');
  const dentistOptions = dentists.map(d => `<option value="${d.id}">Dr. ${esc(d.firstName)} ${esc(d.lastName)}</option>`).join('');
  const toothChoices = teeth => teeth.map(tooth => `<label class="lab-tooth"><input type="checkbox" name="lab-teeth" value="${tooth}"><span>${tooth}</span></label>`).join('');
  overlay.innerHTML = `<div class="md lab-modal" role="dialog" aria-modal="true" aria-labelledby="lab-form-title">
    <h3 id="lab-form-title">Dental Laboratory Form</h3>
    <form id="lab-order-form">
      <div class="lab-layout">
        <section class="lab-section">
          <h4>Clinic, Dentist and Patient</h4>
          <div class="fg">
            <label class="w">Dental laboratory<input id="lab-name" value="SOPHEAKMONGKUL DENTAL GROUP"></label>
            <label>Clinic<input value="${esc(CLINIC.name || '')}" readonly></label>
            <label>Clinic phone<input value="${esc(CLINIC.phone || '')}" readonly></label>
            <label class="w">Dentist<select id="lab-dentist"><option value="">Select dentist</option>${dentistOptions}</select></label>
            <label class="w">Patient<input id="lab-patient-name" value="${esc(patient.firstName + ' ' + patient.lastName)}" required></label>
            <label>Age<input id="lab-patient-age" type="number" min="0" value="${esc(patient.age || '')}"></label>
            <label>Sex<select id="lab-patient-sex"><option value="">Select</option><option>Male</option><option>Female</option></select></label>
            <label class="w">Phone<input id="lab-patient-phone" value="${esc(patient.phone || '')}"></label>
            <label class="w">Related treatment<select id="lab-related-record"><option value="">Select if applicable</option>${relatedRecords}</select></label>
          </div>
        </section>
        <section class="lab-section">
          <h4>Case Type</h4>
          <div class="lab-checks">${labChecks('lab-case-type', ['New case', 'Continuation of case', 'Remake / redo'], 'lab-radio', 'radio')}</div>
          <label style="margin-top:10px">Old case reference<input id="lab-old-reference"></label>
          <label style="margin-top:10px">Shade system</label>
          <div class="lab-checks">${labChecks('lab-shade-system', ['Chromascop', 'Shofu', 'Vitapan', 'Noritake'])}</div>
          <label style="margin-top:10px">Shade / color details<input id="lab-shade-details"></label>
        </section>
        <section class="lab-section lab-wide">
          <h4>Implant and Restoration Work</h4>
          <div class="lab-work-grid">${workSections}</div>
          <label style="margin-top:10px">Other work / details<input id="lab-other-work"></label>
        </section>
        <section class="lab-section">
          <h4>Tooth Selection</h4>
          <div class="lab-teeth"><div class="lab-teeth-row">${toothChoices(LAB_UPPER_TEETH)}</div><div class="lab-teeth-row">${toothChoices(LAB_LOWER_TEETH)}</div></div>
        </section>
        <section class="lab-section">
          <h4>Restoration and Special Instructions</h4>
          <div class="lab-checks">${labChecks('lab-restoration', ['Crown', 'Crown linked', 'Bridges', 'Veneer', 'Inlay / onlay'])}</div>
          <label style="margin-top:10px">Occlusal stain color<select id="lab-stain-color"><option value="">Not specified</option><option>Yes</option><option>No</option></select></label>
          <label style="margin-top:10px">Special instructions<textarea id="lab-special-instructions" rows="3"></textarea></label>
        </section>
        <section class="lab-section lab-wide">
          <h4>Design Options</h4>
          <div class="lab-design-grid">${designSections}</div>
        </section>
        <section class="lab-section">
          <h4>Items Received</h4>
          <div class="lab-checks">${labChecks('lab-received', ['Impression tray for working model', 'Opposite', 'Bite registration (if necessary)', 'This form'])}</div>
        </section>
        <section class="lab-section">
          <h4>Implant Parts and System</h4>
          <div class="lab-checks">${labChecks('lab-implant-parts', ['Impression post', 'Abutment', 'Analog'])}</div>
          <label style="margin-top:10px">Implant system</label>
          <div class="lab-checks">${labChecks('lab-implant-system', LAB_IMPLANT_SYSTEMS)}</div>
        </section>
        <section class="lab-section lab-wide">
          <h4>Doctor Note</h4>
          <textarea id="lab-doctor-note" rows="4" style="width:100%"></textarea>
        </section>
        <section class="lab-section lab-wide">
          <h4>Dates</h4>
          <div class="fg">
            <label>Sent date<input id="lab-sent-date" type="date" value="${new Date().toISOString().slice(0, 10)}" required></label>
            <label>Try-in date<input id="lab-try-in-date" type="date"></label>
            <label>Required date<input id="lab-required-date" type="date"></label>
          </div>
        </section>
      </div>
      <div class="bt"><button type="button" class="g" id="lab-cancel">Cancel</button><button type="button" class="g" id="lab-preview">Print Preview</button><button type="submit" class="p" id="lab-save">Save and Print</button></div>
    </form>
  </div>`;
  document.body.appendChild(overlay);
  const form = overlay.querySelector('#lab-order-form');
  overlay.querySelector('#lab-cancel').onclick = () => overlay.remove();
  overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };
  overlay.querySelector('#lab-related-record').onchange = e => {
    const record = records.find(r => String(r.id) === e.target.value);
    if (record && record.tooth != null) {
      const tooth = overlay.querySelector(`input[name="lab-teeth"][value="${record.tooth}"]`);
      if (tooth) tooth.checked = true;
    }
  };
  const selected = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
  const readOrder = () => {
    const dentist = dentists.find(d => String(d.id) === form.querySelector('#lab-dentist').value);
    const related = records.find(r => String(r.id) === form.querySelector('#lab-related-record').value);
    return {
      patientId: patient.id,
      patientName: form.querySelector('#lab-patient-name').value.trim(),
      patientAge: form.querySelector('#lab-patient-age').value,
      patientSex: form.querySelector('#lab-patient-sex').value,
      patientPhone: form.querySelector('#lab-patient-phone').value.trim(),
      clinicName: CLINIC.name || '',
      clinicPhone: CLINIC.phone || '',
      labName: form.querySelector('#lab-name').value.trim(),
      dentistId: dentist ? dentist.id : '',
      dentistName: dentist ? `Dr. ${dentist.firstName} ${dentist.lastName}` : '',
      caseType: selected('lab-case-type')[0] || '',
      oldCaseReference: form.querySelector('#lab-old-reference').value.trim(),
      relatedTreatment: related ? `${recordLocation(related)}: ${related.treatment}` : '',
      work: selected('lab-work'),
      otherWork: form.querySelector('#lab-other-work').value.trim(),
      teeth: selected('lab-teeth').map(Number),
      shadeSystems: selected('lab-shade-system'),
      shadeDetails: form.querySelector('#lab-shade-details').value.trim(),
      restoration: selected('lab-restoration'),
      stainColor: form.querySelector('#lab-stain-color').value,
      specialInstructions: form.querySelector('#lab-special-instructions').value.trim(),
      design: {
        colorMetal: selected('lab-design').filter(value => LAB_DESIGN_GROUPS[0][1].includes(value)),
        pontic: selected('lab-design').filter(value => LAB_DESIGN_GROUPS[1][1].includes(value)),
        contacts: selected('lab-design').filter(value => LAB_DESIGN_GROUPS[2][1].includes(value)),
        ceramicMargin: selected('lab-design').filter(value => LAB_DESIGN_GROUPS[3][1].includes(value))
      },
      receivedItems: selected('lab-received'),
      implantParts: selected('lab-implant-parts'),
      implantSystems: selected('lab-implant-system'),
      doctorNote: form.querySelector('#lab-doctor-note').value.trim(),
      sentDate: form.querySelector('#lab-sent-date').value,
      tryInDate: form.querySelector('#lab-try-in-date').value,
      requiredDate: form.querySelector('#lab-required-date').value,
      createdAt: new Date().toISOString()
    };
  };
  overlay.querySelector('#lab-preview').onclick = () => {
    const previewWindow = window.open('', '_blank');
    if (!previewWindow) { toast('Allow pop-ups to preview this lab form.'); return; }
    printLabOrder(readOrder(), previewWindow);
  };
  form.onsubmit = async e => {
    e.preventDefault();
    const printWindow = window.open('', '_blank');
    if (!printWindow) { toast('Allow pop-ups to save and print this lab form.'); return; }
    const submit = overlay.querySelector('#lab-save');
    submit.disabled = true;
    const order = readOrder();
    try {
      const saved = await api('POST', '/labOrders', order);
      overlay.remove();
      printLabOrder(saved, printWindow);
      toast('Lab form saved');
      PAGES.record(patient.id, filter);
    } catch (error) {
      printWindow.close();
      submit.disabled = false;
      toast(error.message);
    }
  };
}

function printLabOrder(order, targetWindow) {
  const marked = (selected, value) => (selected || []).includes(value);
  const checkbox = (selected, value) => `${marked(selected, value) ? '☑' : '□'} ${esc(value)}`;
  const printChoices = (title, items, selected) => `<section class="lab-card"><h3>${esc(title)}</h3><div class="lab-checks">${items.map(item => `<span>${checkbox(selected, item)}</span>`).join('')}</div></section>`;
  const work = order.work || [];
  const teeth = new Set(order.teeth || []);
  const toothMarkup = teethList => teethList.map(tooth => `<span class="${teeth.has(tooth) ? 'selected' : ''}">${tooth}</span>`).join('');
  const workSections = LAB_WORK_GROUPS.map(([title, items]) => `<section class="lab-work-group"><h3>${esc(title)}</h3>${items.map(item => `<div>${checkbox(work, item)}</div>`).join('')}</section>`).join('');
  const design = order.design || {};
  const designMarkup = LAB_DESIGN_GROUPS.map(([title, items], i) => printChoices(title, items, [design.colorMetal, design.pontic, design.contacts, design.ceramicMargin][i])).join('');
  const caseTypes = ['New case', 'Continuation of case', 'Remake / redo'];
  const caseMarkup = caseTypes.map(value => `<div class="lab-case-option">${checkbox([order.caseType], value)}${value !== 'New case' ? `<small>Old case Ref #: ${esc(order.oldCaseReference || '')}</small>` : ''}</div>`).join('');
  const restoration = ['Crown', 'Crown linked', 'Bridges', 'Veneer', 'Inlay / onlay'];
  const valueLine = value => `<span class="lab-value">${esc(value || '') || '&nbsp;'}</span>`;
  const html = `<style>
    @page{size:A4 portrait;margin:12mm}
    .lab-form{box-sizing:border-box;width:100%;color:#17233f;font:9.5pt/1.3 Arial,sans-serif}
    .lab-header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #243b67;padding:0 3px 8px;margin-bottom:10px}
    .lab-header h1{margin:0 0 4px;color:#243b67;font-size:18pt}
    .lab-header p{margin:0;font-size:9pt}
    .lab-header-meta{text-align:right;font-size:9pt}
    .lab-info-grid{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;margin-bottom:10px}
    .lab-card{min-width:0;border:1px solid #aab5c7;border-radius:3px;padding:8px;margin:0 0 8px;break-inside:avoid}
    .lab-card h3{margin:0 0 7px;padding-bottom:5px;border-bottom:1px solid #d5dce7;color:#243b67;font-size:10pt}
    .lab-field{display:flex;gap:6px;min-height:22px;align-items:baseline}
    .lab-field b{white-space:nowrap}
    .lab-value{min-width:0;flex:1;border-bottom:1px dotted #9aa7bc}
    .lab-case-option{display:flex;gap:4px;align-items:baseline;min-height:22px}
    .lab-case-option small{margin-left:auto;font-size:8pt;color:#475569}
    .lab-main{display:grid;grid-template-columns:1fr 1fr;gap:9px;align-items:start}
    .lab-work-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
    .lab-work-group{border:1px solid #d3dae5;border-radius:3px;padding:7px;break-inside:avoid;font-size:8.5pt}
    .lab-work-group h3{margin:0 0 5px;color:#243b67;font-size:9pt}
    .lab-work-group div{margin:4px 0}
    .lab-teeth-grid{display:grid;grid-template-columns:repeat(16,minmax(0,1fr));gap:3px;margin:8px 0}
    .lab-teeth-grid span{padding:5px 0;border:1px solid #b7c1d0;border-radius:3px;text-align:center;font-size:7.5pt}
    .lab-teeth-grid span.selected{background:#dbe5f4;border-color:#243b67;font-weight:bold}
    .lab-shade-line{margin-top:7px}
    .lab-checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 8px;font-size:8.5pt}
    .lab-checks span{min-width:0}
    .lab-restoration{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 8px;font-size:8.5pt}
    .lab-note{min-height:45mm;padding:7px;border:1px solid #c1cad8;white-space:pre-wrap;overflow-wrap:anywhere}
    .lab-design-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .lab-supply-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:5px}
    .lab-dates{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:5px}
    .lab-dates .lab-card{min-height:18mm}
    .lab-dates b{display:block;color:#243b67;margin-bottom:10px}
    .lab-other{margin-top:7px}
    @media print{
      .lab-form{padding:0}
      .print-banner{margin:1mm 5mm}
      .print-banner img{max-height:8mm}
      .print-footer-text{margin:0 5mm 1mm;font-size:6pt;line-height:1}
    }
  </style>
    <div class="lab-form">
      <header class="lab-header">
        <div><h1>${esc(order.labName || 'Dental Laboratory')}</h1><p>Dental Laboratory Form · ${esc(order.clinicName || '')} · H/P: ${esc(order.clinicPhone || '')}</p></div>
        <div class="lab-header-meta"><b>${order.id ? `Form #${esc(order.id)}` : 'Print Preview'}</b><br>Sent: ${esc(fdate(order.sentDate))}</div>
      </header>
      <div class="lab-info-grid">
        <section class="lab-card"><h3>Clinic and Dentist</h3><div class="lab-field"><b>Clinic:</b>${valueLine(order.clinicName)}</div><div class="lab-field"><b>Dentist:</b>${valueLine(order.dentistName)}</div><div class="lab-field"><b>Phone:</b>${valueLine(order.clinicPhone)}</div></section>
        <section class="lab-card"><h3>Patient</h3><div class="lab-field"><b>Name:</b>${valueLine(order.patientName)}</div><div class="lab-field"><b>Age / Sex:</b>${valueLine([order.patientAge, order.patientSex].filter(Boolean).join(' / '))}</div><div class="lab-field"><b>Phone:</b>${valueLine(order.patientPhone)}</div><div class="lab-field"><b>Treatment:</b>${valueLine(order.relatedTreatment)}</div></section>
        <section class="lab-card"><h3>Case Type</h3>${caseMarkup}<div class="lab-field"><b>Reference:</b>${valueLine(order.oldCaseReference)}</div><div class="lab-field"><b>Shade:</b>${valueLine(order.shadeDetails)}</div></section>
      </div>
      <div class="lab-main">
        <section class="lab-card">
          <h3>Requested Work</h3>
          <div class="lab-work-grid">${workSections}</div>
          ${order.otherWork ? `<div class="lab-field lab-other"><b>Other work:</b>${valueLine(order.otherWork)}</div>` : ''}
        </section>
        <div>
          <section class="lab-card">
            <h3>Tooth Selection and Shade System</h3>
            <div class="lab-teeth-grid">${toothMarkup(LAB_UPPER_TEETH)}</div>
            <div class="lab-teeth-grid">${toothMarkup(LAB_LOWER_TEETH)}</div>
            <div class="lab-checks">${['Chromascop', 'Shofu', 'Vitapan', 'Noritake'].map(item => `<span>${checkbox(order.shadeSystems, item)}</span>`).join('')}</div>
          </section>
          <section class="lab-card">
            <h3>Restoration and Special Instructions</h3>
            <div class="lab-restoration">${restoration.map(item => `<span>${checkbox(order.restoration, item)}</span>`).join('')}</div>
            <div class="lab-field lab-other"><b>Occlusal stain:</b>${valueLine(order.stainColor)}</div>
            ${order.specialInstructions ? `<div class="lab-other"><b>Instructions:</b> ${esc(order.specialInstructions)}</div>` : ''}
          </section>
          <div class="lab-design-grid">${designMarkup}</div>
          <section class="lab-card"><h3>Doctor Note</h3><div class="lab-note">${esc(order.doctorNote || '')}</div></section>
        </div>
      </div>
      <div class="lab-supply-grid">
        ${printChoices('Items Received', ['Impression tray for working model', 'Opposite', 'Bite registration (if necessary)', 'This form'], order.receivedItems)}
        ${printChoices('Implant Parts', ['Impression post', 'Abutment', 'Analog'], order.implantParts)}
        ${printChoices('Implant System', LAB_IMPLANT_SYSTEMS, order.implantSystems)}
      </div>
      <div class="lab-dates">
        <section class="lab-card"><b>Sent Date</b>${esc(fdate(order.sentDate))}</section>
        <section class="lab-card"><b>Try-in Date</b>${esc(fdate(order.tryInDate))}</section>
        <section class="lab-card"><b>Required Date</b>${esc(fdate(order.requiredDate))}</section>
      </div>
    </div>`;
  printWin(html, targetWindow);
}

// ---------- Billing ----------
PAGES.billing = async (q = '') => {
  const [inv, pts, dts, trs, recs] = await Promise.all([api('GET', '/invoices'), api('GET', '/patients'), api('GET', '/dentists'), api('GET', '/treatments'), api('GET', '/records')]);
  const billableTreatments = trs.filter(treatment => treatment.priceSet !== false);
  const list = inv.filter(i => (i.patientName || '').toLowerCase().includes(q.toLowerCase()));
  $('#main').innerHTML = head('Billing', 'Manage payments and revenues', '<button class="p" id="ni">+ New Invoice</button>') +
    `<div class="card"><input id="bq" placeholder="Patient" value="${esc(q)}" style="max-width:380px"><table><tr><th>Invoice</th><th>Patient</th><th>Dentist</th><th>Date</th><th>Status</th><th>Total</th><th>Balance</th><th>Actions</th></tr>
    ${list.map(i => `<tr><td><b>#${i.id}</b></td><td><b>${esc(i.patientName)}</b></td><td>${esc(i.dentistName)}</td><td>${fdate(i.date)}</td><td>${statusTag(i.status)}</td><td><b>${money(i.total)}</b></td><td style="color:var(--r)"><b>${i.total - i.paid > 0 ? money(i.total - i.paid) : '-'}</b></td>
    <td><button class="ic" data-pdf="${i.id}">⬇️</button>${i.status !== 'paid' ? `<button class="ic" data-pay="${i.id}">✅</button>` : ''}<button class="ic" data-d="${i.id}">🗑️</button></td></tr>`).join('')}</table>${list.length ? '' : '<div class="empty">No invoices</div>'}</div>`;
  $('#bq').oninput = e => { clearTimeout(window._t); window._t = setTimeout(() => PAGES.billing(e.target.value).then(() => { const x = $('#bq'); x.focus(); x.setSelectionRange(99, 99); }), 250); };
  document.querySelectorAll('[data-pdf]').forEach(b => b.onclick = async () => {
    const i = inv.find(x => x.id == b.dataset.pdf);
    if (!i) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return toast('Allow pop-ups to print this invoice.');
    try {
      const payments = await api('GET', '/payments');
      printInvoice(i, payments, printWindow);
    } catch (error) {
      printWindow.close();
      toast(error.message);
    }
  });
  const openInvoicePayment = invoice => {
    const items = Array.isArray(invoice.items) ? invoice.items : [];
    const lineQuantity = item => Number(item.quantity || item.qty || 1);
    const lineTotal = item => Number(item.price || 0) * lineQuantity(item);
    const itemDiscounts = new Map();
    const balance = Math.max(0, Number(invoice.total) - Number(invoice.paid || 0));
    const paymentModal = document.createElement('div');
    paymentModal.className = 'ov';
    paymentModal.innerHTML = `<section class="md pay-modal" role="dialog" aria-modal="true" aria-labelledby="pay-modal-title">
      <div class="pay-modal-heading"><h3 id="pay-modal-title"><span>Pay All</span> — ${esc(invoice.patientName)}</h3><button type="button" class="ic" id="close-pay-modal" aria-label="Close">×</button></div>
      <div class="pay-patient-summary"><div><small>Patient</small><b>${esc(invoice.patientName)}</b></div><div><small>Unpaid services</small><b>${items.length}</b></div><div><small>Invoice</small><b>#${esc(invoice.id)}</b></div></div>
      <div class="pay-service-table"><table><thead><tr><th>#</th><th>Service / Description</th><th>Q</th><th>Amount</th></tr></thead><tbody>${items.map((item, index) => `<tr><td>${index + 1}</td><td>${esc(item.name)}</td><td>${lineQuantity(item)}</td><td>${money(lineTotal(item))}</td></tr>`).join('') || '<tr><td colspan="4">No invoice items</td></tr>'}</tbody></table></div>
      <div class="pay-totals">
        <div class="pay-total-row"><span>Total price</span><b>${money(invoice.total)}</b></div>
        <div class="pay-total-row pay-all-discount-row">
          <span>Discount all services</span>
          <div class="pay-discount-controls">
            <select id="pay-all-discount-type" aria-label="All-services discount type"><option value="amount">Amount (${CUR})</option><option value="percent">Percent (%)</option></select>
            <input id="pay-all-discount" type="number" min="0" step="any" value="0" aria-label="All-services discount value">
          </div>
        </div>
        <div class="pay-total-row"><span>Discount selected services</span><div class="pay-selected-discount"><b id="pay-selected-discount">${money(0)}</b><button type="button" class="g" id="select-discounted-items">Select items</button></div></div>
        <div class="pay-total-row pay-final-total"><span>Final total</span><b id="pay-final-total">${money(invoice.total)}</b></div>
        <div class="pay-total-row pay-balance-row"><span>Previously paid</span><b>${money(invoice.paid || 0)}</b></div>
        <div class="pay-total-row pay-balance-row pay-remaining-row"><span>Remaining balance in Unpaid</span><b id="pay-remaining">${money(balance)}</b></div>
        <div class="pay-total-row" id="pay-change-row" hidden><span>Change</span><b id="pay-change">${money(0)}</b></div>
        <small class="pay-note">A valid discount is applied to the invoice when this payment is recorded.</small>
        <p class="pay-error" id="pay-error" role="alert" hidden></p>
      </div>
      <div class="pay-details">
        <label><span>Payment method</span><select id="pay-method"><option>Cash</option><option>Card</option><option>Mobile Money</option><option>Bank Transfer</option></select></label>
        <label><span>Payment date</span><input id="pay-date" type="date" value="${new Date().toISOString().slice(0, 10)}" required></label>
        <label><span>Money received</span> (${CUR})<input id="pay-received" type="number" min="0" step="any" value="${displayAmount(balance)}" required></label>
        <label><span>Received by</span><input id="pay-received-by" value="${esc(ME && ME.name || '')}" required></label>
      </div>
      <div class="bt pay-modal-actions"><button type="button" class="g" id="cancel-pay-modal">Cancel</button><button type="button" class="p" id="confirm-pay-modal">Confirm payment</button></div>
    </section>`;
    document.body.appendChild(paymentModal);

    const allDiscountInput = paymentModal.querySelector('#pay-all-discount');
    const allDiscountType = paymentModal.querySelector('#pay-all-discount-type');
    const receivedInput = paymentModal.querySelector('#pay-received');
    const error = paymentModal.querySelector('#pay-error');
    let receivedManuallyChanged = false;
    const allDiscountAmount = () => {
      const value = Number(allDiscountInput.value) || 0;
      return allDiscountType.value === 'percent' ? balance * value / 100 : baseAmount(value);
    };
    const selectedDiscountBase = () => [...itemDiscounts.entries()].reduce((sum, [index, discount]) => {
      if (!discount || !Number.isFinite(Number(discount.value))) return sum;
      const itemBase = lineTotal(items[index]);
      const value = Number(discount.value) || 0;
      return sum + (discount.type === 'percent' ? itemBase * value / 100 : baseAmount(value));
    }, 0);
    const hasValidItemDiscounts = () => [...itemDiscounts.entries()].every(([index, discount]) => {
      if (!Number.isFinite(Number(discount.value)) || Number(discount.value) < 0) return false;
      if (discount.type === 'percent') return Number(discount.value) <= 100;
      return baseAmount(Number(discount.value)) <= lineTotal(items[index]);
    });
    const requestedDiscountBase = () => allDiscountAmount() + selectedDiscountBase();
    const syncDefaultReceived = () => {
      if (!receivedManuallyChanged) {
        const discount = requestedDiscountBase();
        receivedInput.value = String(displayAmount(Math.max(0, balance - Math.min(discount, balance))));
      }
      updateSummary();
    };
    const updateSummary = () => {
      const requestedDiscount = requestedDiscountBase();
      const validDiscount = Number.isFinite(requestedDiscount) && requestedDiscount >= 0 &&
        requestedDiscount < balance && hasValidItemDiscounts();
      const received = baseAmount(Number(receivedInput.value) || 0);
      const discountApplies = requestedDiscount > 0 && validDiscount;
      const discount = discountApplies ? requestedDiscount : 0;
      const amountApplied = Math.min(received, balance - discount);
      const remaining = Math.max(0, balance - discount - amountApplied);
      const change = Math.max(0, received - amountApplied);
      paymentModal.querySelector('#pay-selected-discount').textContent = money(selectedDiscountBase());
      paymentModal.querySelector('#pay-final-total').textContent = money(Math.max(Number(invoice.paid || 0), Number(invoice.total) - discount));
      paymentModal.querySelector('#pay-remaining').textContent = money(remaining);
      paymentModal.querySelector('#pay-change').textContent = money(change);
      paymentModal.querySelector('#pay-change-row').hidden = change <= 0;
      error.hidden = validDiscount;
      error.textContent = validDiscount
        ? ''
        : !hasValidItemDiscounts()
          ? 'An item discount cannot exceed that service amount. Confirm to record payment without a discount.'
          : 'Discount must be less than the outstanding balance. Confirm to record payment without a discount.';
    };
    allDiscountInput.oninput = () => { error.hidden = true; syncDefaultReceived(); };
    allDiscountType.onchange = () => { error.hidden = true; syncDefaultReceived(); };
    receivedInput.oninput = () => { receivedManuallyChanged = true; updateSummary(); };
    paymentModal.querySelector('#close-pay-modal').onclick = () => paymentModal.remove();
    paymentModal.querySelector('#cancel-pay-modal').onclick = () => paymentModal.remove();
    paymentModal.querySelector('#select-discounted-items').onclick = () => {
      const picker = document.createElement('div');
      picker.className = 'ov pay-items-overlay';
      picker.innerHTML = `<div class="md pay-items-picker"><h3>Adjust item discounts</h3><div class="pay-items-options">${items.map((item, index) => {
        const existing = itemDiscounts.get(index);
        return `<div class="pay-item-discount-row"><label><input type="checkbox" data-discounted-item="${index}" ${existing ? 'checked' : ''}><span>${esc(item.name)}</span><b>${money(lineTotal(item))}</b></label><div class="pay-item-discount-controls"><select data-discount-type="${index}" aria-label="Discount type for ${esc(item.name)}"><option value="amount" ${existing && existing.type === 'amount' ? 'selected' : ''}>Amount (${CUR})</option><option value="percent" ${existing && existing.type === 'percent' ? 'selected' : ''}>Percent (%)</option></select><input type="number" min="0" step="any" value="${existing ? esc(existing.value) : 0}" data-discount-value="${index}" aria-label="Discount value for ${esc(item.name)}"></div></div>`;
      }).join('') || '<p>No invoice items</p>'}</div><div class="bt"><button type="button" class="g" id="cancel-item-selection">Cancel</button><button type="button" class="p" id="apply-item-selection">Apply discounts</button></div></div>`;
      document.body.appendChild(picker);
      picker.querySelector('#cancel-item-selection').onclick = () => picker.remove();
      picker.querySelector('#apply-item-selection').onclick = () => {
        itemDiscounts.clear();
        picker.querySelectorAll('[data-discounted-item]:checked').forEach(input => {
          const index = Number(input.dataset.discountedItem);
          const type = picker.querySelector(`[data-discount-type="${index}"]`).value;
          const value = Number(picker.querySelector(`[data-discount-value="${index}"]`).value) || 0;
          itemDiscounts.set(index, { type, value });
        });
        picker.remove();
        error.hidden = true;
        syncDefaultReceived();
      };
    };
    paymentModal.querySelector('#confirm-pay-modal').onclick = async () => {
      const allDiscountValue = Number(allDiscountInput.value || 0);
      const allDiscountKind = allDiscountType.value;
      const discount = requestedDiscountBase();
      const discountIsValid = Number.isFinite(discount) && discount >= 0 && discount < balance &&
        Number.isFinite(allDiscountValue) && allDiscountValue >= 0 &&
        (allDiscountKind !== 'percent' || allDiscountValue <= 100) &&
        hasValidItemDiscounts();
      const receivedAmount = baseAmount(Number(receivedInput.value));
      if (!Number.isFinite(receivedAmount) || receivedAmount <= 0) {
        error.textContent = 'Enter a valid amount received.';
        error.hidden = false;
        return;
      }
      const date = paymentModal.querySelector('#pay-date').value;
      const receivedBy = paymentModal.querySelector('#pay-received-by').value.trim();
      if (!date || !receivedBy) {
        error.textContent = 'Enter the payment date and who received the payment.';
        error.hidden = false;
        return;
      }
      const confirmButton = paymentModal.querySelector('#confirm-pay-modal');
      confirmButton.disabled = true;
      try {
        await api('POST', `/invoices/${encodeURIComponent(invoice.id)}/payments`, {
          receivedAmount,
          allServicesDiscount: discountIsValid && allDiscountKind === 'amount' ? baseAmount(allDiscountValue) : 0,
          allServicesDiscountType: discountIsValid ? allDiscountKind : 'amount',
          allServicesDiscountValue: discountIsValid
            ? allDiscountKind === 'amount' ? baseAmount(allDiscountValue) : allDiscountValue
            : 0,
          itemDiscounts: discountIsValid
            ? [...itemDiscounts.entries()].map(([index, itemDiscount]) => ({ index, ...itemDiscount }))
            : [],
          discountedItemIndexes: discountIsValid ? [...itemDiscounts.keys()] : [],
          method: paymentModal.querySelector('#pay-method').value,
          date,
          receivedBy
        });
        paymentModal.remove();
        toast(discountIsValid ? 'Payment recorded' : 'Payment recorded without the invalid discount');
        PAGES.billing(q);
      } catch (e) {
        if (e.message === 'Session expired') {
          paymentModal.remove();
          return;
        }
        confirmButton.disabled = false;
        error.textContent = e.message;
        error.hidden = false;
      }
    };
    updateSummary();
  };
  document.querySelectorAll('[data-pay]').forEach(b => b.onclick = () => {
    const invoice = inv.find(item => item.id == b.dataset.pay);
    if (!invoice) return toast('Invoice not found');
    openInvoicePayment(invoice);
  });
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('invoices', b.dataset.d, () => PAGES.billing(q)));
  $('#ni').onclick = () => {
    if (!pts.length || !dts.length) return toast('Add a patient and a dentist first');
    const m = document.createElement('div'); m.className = 'ov';
    const invoiceTreatmentOptions = billableTreatments.map(treatment => {
      const searchText = `${treatment.category || ''} ${treatment.name}`.toLowerCase();
      return `<label class="invoice-treatment-option" data-invoice-treatment data-treatment-search="${esc(searchText)}" style="text-transform:none;display:flex;gap:10px;align-items:center;font-size:14px;color:var(--ink)"><input type="checkbox" class="ck" value="${esc(treatment.id)}" style="width:auto;margin:0"> ${esc(treatment.name)} <b style="margin-left:auto;white-space:nowrap;flex-shrink:0">${money(treatment.price)}</b></label>`;
    }).join('');
    const invoicedRecordIds = new Set(
      inv.flatMap(invoice => (Array.isArray(invoice.items) ? invoice.items : [])
        .map(item => item.recordId)
        .filter(recordId => recordId != null))
    );
    const recordOptionsForPatient = patientId => recs
      .filter(record => String(record.patientId) === String(patientId) &&
        record.priceSet !== false &&
        Number(record.price) > 0 &&
        !invoicedRecordIds.has(String(record.id)) &&
        !invoicedRecordIds.has(record.id))
      .map(record => ({
        id: record.id,
        name: record.treatment,
        location: record.tooth == null ? 'Whole mouth' : `Tooth ${record.tooth}`,
        price: Number(record.price) || 0
      }));
    m.innerHTML = `<div class="md"><h3>New Invoice</h3><div class="fg"><label>Patient<select id="ip">${pts.map(p => `<option value="${p.id}">${esc(p.firstName)} ${esc(p.lastName)}</option>`).join('')}</select></label>
    <label>Dentist<select id="id">${dts.map(d => `<option value="${d.id}">Dr. ${esc(d.firstName)} ${esc(d.lastName)}</option>`).join('')}</select></label><label class="w">Treatments</label>
    ${billableTreatments.length ? `<label class="w invoice-treatment-search">Search treatments<input type="search" id="invoice-treatment-search" placeholder="Treatment name or category..." autocomplete="off"></label>
    <div class="w invoice-treatment-list">${invoiceTreatmentOptions}</div><p class="w invoice-treatment-empty" id="invoice-treatment-empty" hidden>No treatments match your search.</p>` : '<p class="w">Set a price on a treatment before creating an invoice.</p>'}
    <label class="w">From Dental Record</label>
    <div class="w invoice-treatment-list" id="invoice-record-treatment-list"></div>
    <p class="w invoice-treatment-empty" id="invoice-record-treatment-empty">No unbilled dental record treatments.</p>
    <div class="w card" style="background:#ecfdf5;margin:0">Total to pay <b id="tt" style="float:right;font-size:22px;color:var(--gd)">${money(0)}</b></div></div><div class="bt"><button class="g" id="mc">Cancel</button><button class="p" id="ms">Create invoice</button></div></div>`;
    document.body.appendChild(m);
    const updateRecordOptions = () => {
      const records = recordOptionsForPatient(m.querySelector('#ip').value);
      const list = m.querySelector('#invoice-record-treatment-list');
      list.innerHTML = records.map(record => `<label class="invoice-treatment-option" style="text-transform:none;display:flex;gap:10px;align-items:center;font-size:14px;color:var(--ink)"><input type="checkbox" class="record-bill-check" value="${esc(record.id)}" checked style="width:auto;margin:0"><span>${esc(record.name)}<br><small>${esc(record.location)}</small></span><b style="margin-left:auto;white-space:nowrap;flex-shrink:0">${money(record.price)}</b></label>`).join('');
      m.querySelector('#invoice-record-treatment-empty').hidden = records.length > 0;
      list.querySelectorAll('.record-bill-check').forEach(check => check.onchange = updateTotal);
      updateTotal();
    };
    const catalogItems = () => billableTreatments.filter(t => [...m.querySelectorAll('.ck:checked')].some(c => c.value == t.id));
    const recordItems = () => {
      const records = recordOptionsForPatient(m.querySelector('#ip').value);
      return records
        .filter(record => [...m.querySelectorAll('.record-bill-check:checked')].some(check => check.value == record.id))
        .map(record => ({ name: record.name, price: record.price, quantity: 1, recordId: record.id }));
    };
    const updateTotal = () => {
      const catalogTotal = catalogItems().reduce((sum, treatment) => sum + Number(treatment.price), 0);
      const recordTotal = recordItems().reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0);
      m.querySelector('#tt').textContent = money(catalogTotal + recordTotal);
    };
    const treatmentSearch = m.querySelector('#invoice-treatment-search');
    if (treatmentSearch) treatmentSearch.oninput = () => {
      const query = treatmentSearch.value.trim().toLowerCase();
      let visible = 0;
      m.querySelectorAll('[data-invoice-treatment]').forEach(option => {
        const matches = option.dataset.treatmentSearch.includes(query);
        option.classList.toggle('is-filtered-out', !matches);
        if (matches) visible++;
      });
      m.querySelector('#invoice-treatment-empty').hidden = visible > 0;
    };
    m.querySelectorAll('.ck').forEach(check => check.onchange = updateTotal);
    m.querySelector('#ip').onchange = updateRecordOptions;
    updateRecordOptions();
    $('#mc').onclick = () => m.remove();
    $('#ms').onclick = async () => {
      const items = [
        ...catalogItems().map(t => ({ name: t.category ? `${t.category} - ${t.name}` : t.name, price: t.price })),
        ...recordItems()
      ];
      if (!items.length) return toast('Select at least one treatment');
      const p = pts.find(x => x.id == m.querySelector('#ip').value), d = dts.find(x => x.id == m.querySelector('#id').value);
      await api('POST', '/invoices', { patientId: p.id, patientName: p.firstName + ' ' + p.lastName, dentistId: d.id, dentistName: 'Dr. ' + d.lastName, items, total: items.reduce((s, t) => s + t.price, 0) });
      m.remove(); toast('Invoice created'); PAGES.billing();
    };
  };
};

// ---------- Payments ----------
PAGES.payments = async (q = '') => {
  const [pay, inv] = await Promise.all([api('GET', '/payments'), api('GET', '/invoices')]);
  const list = pay.filter(p => (p.patientName || '').toLowerCase().includes(q.toLowerCase()));
  $('#main').innerHTML = head('Payments', 'Payment tracking and history', `<input id="pq" placeholder="Search..." value="${esc(q)}" style="width:220px;display:inline-block;margin-right:10px"><button class="p" id="rp">+ Record Payment</button>`) +
    `<div class="card"><table><tr><th>Date</th><th>Patient</th><th>Invoice #</th><th>Method</th><th>Received by</th><th>Notes</th><th>Amount</th><th>Actions</th></tr>
    ${list.map(p => `<tr><td>📅 ${fdate(p.date)}</td><td><b>${esc(p.patientName)}</b></td><td><span class="tag">#${p.invoiceId}</span></td><td>${esc(p.method)}</td><td>${esc(p.receivedBy) || '-'}</td><td>${esc(p.notes) || '-'}</td><td style="color:var(--gd)"><b>${money(p.amount)}</b></td><td><button class="ic" data-d="${p.id}">🗑️</button></td></tr>`).join('')}</table>${list.length ? '' : '<div class="empty">No payments</div>'}</div>`;
  $('#pq').oninput = e => { clearTimeout(window._t); window._t = setTimeout(() => PAGES.payments(e.target.value).then(() => { const x = $('#pq'); x.focus(); x.setSelectionRange(99, 99); }), 250); };
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('payments', b.dataset.d, () => PAGES.payments(q)));
  $('#rp').onclick = () => {
    const open = inv.filter(i => i.status !== 'paid');
    if (!open.length) return toast('No unpaid invoices');
    modal('Record Payment', [
      { k: 'invoiceId', l: 'Invoice', t: 'select', w: 1, o: open.map(i => [i.id, `#${i.id} - ${i.patientName} (balance ${money(i.total - i.paid)})`]) },
      { k: 'amount', l: 'Amount (' + CUR + ')', t: 'number', currency: true }, { k: 'method', l: 'Method', t: 'select', o: ['Cash', 'Card', 'Mobile Money', 'Bank Transfer'] },
      { k: 'date', l: 'Date', t: 'date', w: 1 }, { k: 'notes', l: 'Notes', t: 'textarea', w: 1 }],
      { amount: open[0].total - open[0].paid, method: 'Cash', date: new Date().toISOString().slice(0, 10) }, async o => {
        const i = inv.find(x => x.id == o.invoiceId);
        if (!(o.amount > 0)) throw new Error('Enter a valid amount');
        if (o.amount > i.total - i.paid) throw new Error('Amount exceeds balance');
        await api('POST', '/payments', { ...o, invoiceId: i.id, patientName: i.patientName }); toast('Payment recorded'); PAGES.payments();
      });
  };
};

// ---------- Insurance ----------
PAGES.insurance = async (f = 'all', q = '') => {
  const [all, pts] = await Promise.all([api('GET', '/insurances'), api('GET', '/patients')]);
  const act = all.filter(i => i.active === 'active'), avg = (a, k) => a.length ? Math.round(a.reduce((s, i) => s + i[k], 0) / a.length) : 0;
  const list = all.filter(i => (f === 'all' || i.active === f) && (i.patientName + i.company + i.policyNumber).toLowerCase().includes(q.toLowerCase()));
  $('#main').innerHTML = head('Insurance Management', "Manage your patients' insurance information", '<button class="p" id="ai">+ Add Insurance</button>') +
    `<div class="stats">${[['Total', all.length], ['Active', act.length], ['Avg Coverage', avg(all, 'coverage') + '%'], ['Avg Reimbursement', avg(all, 'reimbursement') + '%']].map(x => `<div class="card stat" style="text-align:center"><b>${x[1]}</b>${x[0]}</div>`).join('')}</div>
    <div class="card chips"><input id="iq" placeholder="Search by patient, company or policy number..." value="${esc(q)}" style="flex:1;margin:0">${['all', 'active', 'inactive'].map(s => `<button data-f="${s}" class="${f === s ? 'on' : ''}">${s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</div>
    ${list.length ? `<div class="card"><table><tr><th>Patient</th><th>Company</th><th>Policy</th><th>Coverage</th><th>Reimb.</th><th>Valid</th><th>Status</th><th></th></tr>${list.map(i => `<tr><td><b>${esc(i.patientName)}</b></td><td>${esc(i.company)}</td><td>${esc(i.policyNumber)}</td><td>${i.coverage}%</td><td>${i.reimbursement}%</td><td>${fdate(i.startDate)}${i.endDate ? ' → ' + fdate(i.endDate) : ''}</td><td>${statusTag(i.active)}</td><td><button class="ic" data-e="${i.id}">✏️</button><button class="ic" data-d="${i.id}">🗑️</button></td></tr>`).join('')}</table></div>` : '<div class="card empty"><h3>No insurance</h3>Add an insurance to get started</div>'}`;
  document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => PAGES.insurance(b.dataset.f, q));
  $('#iq').onchange = e => PAGES.insurance(f, e.target.value);
  const F = [{ k: 'patientId', l: 'Choose a patient', t: 'select', w: 1, o: pts.map(p => [p.id, p.firstName + ' ' + p.lastName]) }, { k: 'company', l: 'Insurance company', w: 1, req: 1 }, { k: 'policyNumber', l: 'Policy number', w: 1 },
    { k: 'coverage', l: 'Coverage (%)', t: 'range' }, { k: 'reimbursement', l: 'Reimbursement (%)', t: 'range' }, { k: 'details', l: 'Coverage details', t: 'textarea', w: 1 },
    { k: 'startDate', l: 'Activation date', t: 'date' }, { k: 'endDate', l: 'Expiration date (optional)', t: 'date' }, { k: 'notes', l: 'Additional notes (optional)', t: 'textarea', w: 1 }, { k: 'active', l: 'Insurance active', t: 'select', w: 1, o: ['active', 'inactive'] }];
  const sv = id => async o => { const p = pts.find(x => x.id == o.patientId); await api(id ? 'PUT' : 'POST', '/insurances' + (id ? '/' + id : ''), { ...o, coverage: +o.coverage, reimbursement: +o.reimbursement, patientName: p ? p.firstName + ' ' + p.lastName : '' }); PAGES.insurance(f, q); };
  $('#ai').onclick = () => pts.length ? modal('Add Insurance', F, { coverage: 80, reimbursement: 85, active: 'active', startDate: new Date().toISOString().slice(0, 10) }, sv()) : toast('Add a patient first');
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => modal('Edit Insurance', F, all.find(i => i.id == b.dataset.e), sv(b.dataset.e)));
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('insurances', b.dataset.d, () => PAGES.insurance(f, q)));
};

// ---------- Prescriptions ----------
PAGES.prescriptions = async (f = 'all', q = '') => {
  const [all, pts] = await Promise.all([api('GET', '/prescriptions'), api('GET', '/patients')]);
  const ST = ['draft', 'active', 'completed', 'cancelled'];
  const list = all.filter(r => (f === 'all' || r.status === f) && (r.patientName + r.meds.map(m => m.name).join(' ')).toLowerCase().includes(q.toLowerCase()));
  $('#main').innerHTML = head('Medical Prescriptions', "Manage your patients' prescriptions", '<button class="p" id="np">+ New Prescription</button>') +
    `<div class="card chips"><input id="rq" placeholder="Search by patient, medication..." value="${esc(q)}" style="flex:1;margin:0">${['all', 'draft', 'active', 'completed', 'cancelled'].map(s => `<button data-f="${s}" class="${f === s ? 'on' : ''}">${s === 'all' ? 'All' : s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</div>
    ${list.length ? list.map(r => `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><div><b>${esc(r.patientName)}</b> <small>${fdate(r.date)}</small></div><div><select data-s="${r.id}" style="width:auto">${ST.map(s => `<option ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select> <button class="ic" data-pr="${r.id}">🖨</button><button class="ic" data-d="${r.id}">🗑️</button></div></div>
    <table>${r.meds.map(m => `<tr><td><b>${esc(m.name)}</b></td><td>${esc(m.dosage)}</td><td>${esc(m.frequency)}</td><td>${esc(m.duration)}</td><td>${esc(m.instructions)}</td></tr>`).join('')}</table>${r.notes ? `<small>${esc(r.notes)}</small>` : ''}</div>`).join('') : '<div class="card empty"><h3>No prescriptions</h3>Create a new prescription to get started</div>'}`;
  document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => PAGES.prescriptions(b.dataset.f, q));
  $('#rq').onchange = e => PAGES.prescriptions(f, e.target.value);
  document.querySelectorAll('[data-s]').forEach(s => s.onchange = () => api('PUT', '/prescriptions/' + s.dataset.s, { status: s.value }));
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('prescriptions', b.dataset.d, () => PAGES.prescriptions(f, q)));
  document.querySelectorAll('[data-pr]').forEach(b => { const r = all.find(x => x.id == b.dataset.pr); b.onclick = () => printWin(`<div class="h"><h1>PRESCRIPTION</h1><div>${fdate(r.date)}</div></div><div class="b"><b>${CLINIC.name}</b><hr>Patient: <b>${esc(r.patientName)}</b><table><tr><th>Medication</th><th>Dosage</th><th>Frequency</th><th>Duration</th><th>Instructions</th></tr>${r.meds.map(m => `<tr><td>${esc(m.name)}</td><td>${esc(m.dosage)}</td><td>${esc(m.frequency)}</td><td>${esc(m.duration)}</td><td>${esc(m.instructions)}</td></tr>`).join('')}</table>${esc(r.notes)}</div>`); });
  $('#np').onclick = () => {
    if (!pts.length) return toast('Add a patient first');
    const m = document.createElement('div'); m.className = 'ov';
    const medHtml = () => `<div class="card med" style="background:#f8fafc;box-shadow:none"><div class="fg"><label class="w">Medication name<input class="mn" placeholder="Ex: Amoxicillin, Ibuprofen..."></label><label>Dosage<input class="md2" placeholder="Ex: 500mg"></label><label>Duration<input class="mu" placeholder="Ex: 7 days"></label><label class="w">Frequency<input class="mf" placeholder="Ex: 3 times a day"></label><label class="w">Instructions<input class="mi" placeholder="Ex: Take with a glass of water"></label></div></div>`;
    m.innerHTML = `<div class="md"><h3>New Prescription</h3><div class="fg"><label class="w">Choose a patient<select id="pp">${pts.map(p => `<option value="${p.id}">${esc(p.firstName)} ${esc(p.lastName)}</option>`).join('')}</select></label><label class="w">Notes<textarea id="pn" rows="2"></textarea></label></div><label style="margin-top:14px">Medications</label><div id="meds">${medHtml()}</div><button class="p" id="am" style="width:100%">+ Add medication</button><div class="bt"><button class="g" id="mc">Cancel</button><button class="p" id="ms">Create Prescription</button></div></div>`;
    document.body.appendChild(m);
    $('#am').onclick = () => m.querySelector('#meds').insertAdjacentHTML('beforeend', medHtml());
    $('#mc').onclick = () => m.remove();
    $('#ms').onclick = async () => {
      const g = (e, c) => e.querySelector(c).value;
      const meds = [...m.querySelectorAll('.med')].map(e => ({ name: g(e, '.mn'), dosage: g(e, '.md2'), duration: g(e, '.mu'), frequency: g(e, '.mf'), instructions: g(e, '.mi') })).filter(x => x.name.trim());
      if (!meds.length) return toast('Add at least one medication');
      const p = pts.find(x => x.id == m.querySelector('#pp').value);
      await api('POST', '/prescriptions', { patientId: p.id, patientName: p.firstName + ' ' + p.lastName, notes: m.querySelector('#pn').value, meds, status: 'active' });
      m.remove(); toast('Prescription created'); PAGES.prescriptions();
    };
  };
};

// ---------- Dentists with commissions + Close Month ----------
PAGES.dentists = async () => {
  const [list, inv] = await Promise.all([api('GET', '/dentists'), api('GET', '/invoices')]);
  const open = inv.filter(i => i.status === 'paid' && !i.closed);
  const com = d => open.filter(i => i.dentistId == d.id).reduce((s, i) => s + i.total * d.commission / 100, 0);
  $('#main').innerHTML = head('Dentists', 'Manage practitioners and their commissions', '<button class="p" id="nd">+ Add Dentist</button> <button class="p" id="cm" style="background:#9333ea">🔒 Close Month</button>') +
    `<div class="card"><table><tr><th>Dentist</th><th>Specialty</th><th>Commission (%)</th><th>Total Commissions</th><th>Actions</th></tr>
    ${list.map(d => `<tr><td><div class="profile-cell">${profilePhoto(d.photo)}<div><b>Dr. ${esc(d.firstName)} ${esc(d.lastName)}</b><br><small>${esc(d.email)}</small></div></div></td><td><span class="tag">${esc(d.specialty)}</span></td><td>${d.commission}%</td><td style="color:var(--gd)"><b>${money(com(d))}</b></td><td><button class="ic" type="button" data-view-dentist="${d.id}" aria-label="View Profile" title="View Profile">👁️</button><button class="ic" data-e="${d.id}">✏️</button><button class="ic" data-d="${d.id}">🗑️</button></td></tr>`).join('')}</table></div>`;
  const F = [{ k: 'firstName', l: 'First name', req: 1 }, { k: 'lastName', l: 'Last name', req: 1 }, { k: 'specialty', l: 'Specialty' }, { k: 'commission', l: 'Commission (%)', t: 'number' }, { k: 'phone', l: 'Phone' }, { k: 'email', l: 'Email', t: 'email' }, { k: 'photo', l: 'Profile photo', t: 'file', w: 1 }];
  $('#nd').onclick = () => modal('Add Dentist', F, { specialty: 'Dentist', commission: 0 }, async o => { await api('POST', '/dentists', o); toast('Dentist ' + o.firstName + ' added successfully'); PAGES.dentists(); });
  $('#cm').onclick = async () => { if (!open.length) return toast('Nothing to close'); if (confirmInApp('Close the month? Commission totals will reset to 0.')) { for (const i of open) await api('PUT', '/invoices/' + i.id, { closed: true }); toast('Month closed'); PAGES.dentists(); } };
  document.querySelectorAll('[data-view-dentist]').forEach(button => button.onclick = () => {
    const d = list.find(dentist => dentist.id == button.dataset.viewDentist);
    if (!d) return;
    viewProfile('Dentist Profile', `Dr. ${d.firstName} ${d.lastName}`, d.photo, [
      { label: 'Specialty', value: d.specialty },
      { label: 'Commission (%)', value: d.commission === null || d.commission === undefined ? '' : `${d.commission}%` },
      { label: 'Total Commissions', value: money(com(d)) },
      { label: 'Phone', value: d.phone },
      { label: 'Email', value: d.email }
    ]);
  });
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => modal('Edit Dentist', F, list.find(d => d.id == b.dataset.e), async o => { await api('PUT', '/dentists/' + b.dataset.e, o); PAGES.dentists(); }));
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => del('dentists', b.dataset.d, PAGES.dentists));
};

// ---------- Dental Record: date filter + dossier PDF ----------
const baseRecord = PAGES.record;
PAGES.record = async (pid, sf = '') => {
  await baseRecord(pid, sf);
  if (!pid) return;
  const [pts, recs, dentists] = await Promise.all([api('GET', '/patients'), api('GET', '/records'), api('GET', '/dentists')]);
  let orders = [], orderLoadError = '';
  try { orders = await api('GET', '/labOrders'); }
  catch (error) { orderLoadError = error.message; toast('Could not load laboratory forms: ' + error.message); }
  const patient = pts.find(x => x.id == pid), mine = recs.filter(r => r.patientId == pid);
  if (!patient) return;
  const patientOrders = orders.filter(order => order.patientId == pid).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  const hf = $('#hf'), btn = $('#print-record'), labBtn = $('#new-lab-form');
  if (hf) {
    const df = document.createElement('select'); df.style.width = 'auto'; df.style.marginLeft = '8px';
    df.innerHTML = '<option value="">All Dates</option><option value="today">Today</option><option value="month">This Month</option>';
    hf.after(df);
    df.onchange = () => {
      const now = new Date().toISOString().slice(0, 10);
      document.querySelectorAll('.card table tr').forEach((r, i) => { if (!i || r.children.length < 5) return; const d = r.children[0].textContent; r.style.display = !df.value || (df.value === 'today' ? d === now : d.slice(0, 7) === now.slice(0, 7)) ? '' : 'none'; });
    };
  }
  if (labBtn) labBtn.onclick = () => openLabOrderForm(patient, mine, dentists, sf);
  const recordPanel = $('#main .split');
  if (recordPanel) {
    const section = document.createElement('section');
    section.className = 'card lab-orders';
    section.innerHTML = `<h3>Laboratory Forms</h3>${orderLoadError ? `<div class="empty">Could not load laboratory forms: ${esc(orderLoadError)}</div>` : patientOrders.length ? patientOrders.map(order => `<div class="lab-order-row"><div><b>Form #${order.id} · ${esc(order.caseType || 'Lab request')}</b><br><small>Sent ${esc(fdate(order.sentDate))} · Teeth: ${esc((order.teeth || []).join(', ') || '-')} · ${esc((order.work || []).slice(0, 3).join(', ') || order.otherWork || 'No procedure selected')}</small></div><div><button class="g" data-lab-print="${order.id}">Print</button> <button class="d" data-lab-delete="${order.id}">Delete</button></div></div>`).join('') : '<div class="empty">No lab forms for this patient yet.</div>'}`;
    recordPanel.after(section);
    section.querySelectorAll('[data-lab-print]').forEach(button => {
      button.onclick = () => printLabOrder(patientOrders.find(order => order.id == button.dataset.labPrint));
    });
    section.querySelectorAll('[data-lab-delete]').forEach(button => {
      button.onclick = () => del('labOrders', button.dataset.labDelete, () => PAGES.record(pid, sf));
    });
  }
  if (!btn) return;
  btn.onclick = async () => {
    const st = n => { const r = mine.filter(x => x.tooth == n).pop(); return r ? r.status : ''; };
    const od = a => a.map(t => `<span class="${st(t)}">${t}</span>`).join('');
    printWin(`<div class="b"><h1 style="text-align:center">DENTAL RECORD</h1>Clinic: ${esc(CLINIC.name)}<br>Address: ${esc(CLINIC.addr)} | Tel: ${esc(CLINIC.phone)}<hr><h3>PATIENT INFORMATION</h3>Name: ${esc(patient.firstName)} ${esc(patient.lastName)} &nbsp; Code: ${esc(patient.code)}<br>Age: ${esc(patient.age)} years &nbsp; Phone: ${esc(patient.phone)}<br>Registration date: ${fdate(patient.registered)}<hr><h3>ODONTOGRAM</h3>
      <div class="od">${od([18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28])}<br><br>${od([48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38])}</div><br>
      <span style="color:#4caf50">■</span> Completed &nbsp; <span style="color:#fbc02d">■</span> Planned &nbsp; <span style="color:#f44336">■</span> Urgent<hr><h3>TREATMENT HISTORY</h3>
      <table><tr><th>Tooth</th><th>Treatment</th><th>Date</th><th>Status</th><th>Notes</th></tr>${mine.map(r => `<tr><td>${r.tooth == null ? 'Whole mouth' : esc(r.tooth)}</td><td>${esc(r.treatment)}</td><td>${fdate(r.date)}</td><td>${r.status}</td><td>${esc(r.notes)}</td></tr>`).join('')}</table></div>`);
  };
};

// ---------- Menu + boot ----------
NAV.length = 0;
NAV.push(['dashboard', 'Dashboard'], ['patients', 'Patients'], ['treatments', 'Treatments'], ['appointments', 'Appointments'], ['queue', 'Queue'], ['record', 'Dental Record'], ['prescriptions', 'Prescriptions'], ['insurance', 'Insurance'], ['billing', 'Billing'], ['payments', 'Payments'], ['dentists', 'Dentists']);
