// PocketWeb Billing & Balance Software
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCqQiqSbOz2T7XKVP0ciay464mGBlhPhuQ",
  authDomain: "pocketweb-billing-software.firebaseapp.com",
  projectId: "pocketweb-billing-software",
  storageBucket: "pocketweb-billing-software.firebasestorage.app",
  messagingSenderId: "41225497097",
  appId: "1:41225497097:web:638935da85b92fda88a6d8",
  measurementId: "G-4LVMNQHDS8"
};

let db = null;
let useFirebase = false;
let invoices = [];

const STORAGE_KEY = "pocketweb_invoices_backup_v1";

// Initialize Firebase
try {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  useFirebase = true;
  updateDbStatus(true, "Firebase જોડાયેલ છે", "Cloud Firestore (Live)");
} catch (err) {
  console.warn("Firebase init fallback to localStorage:", err);
  updateDbStatus(false, "ઓફલાઇન મોડ (LocalStorage)", "Firebase સેટઅપ બાકી છે");
}

function updateDbStatus(online, title, sub) {
  const dot = document.getElementById("dbDot");
  dot.className = "dot " + (online ? "online" : "offline");
  document.getElementById("dbStatusTitle").textContent = title;
  document.getElementById("dbStatusSub").textContent = sub;
}

// Navigation Tabs
const pageTitles = {
  dashboard: "ડેશબોર્ડ",
  create: "નવું બિલ બનાવો",
  invoices: "બિલ અને બેલેન્સ",
  clients: "ગ્રાહક ખાતાવહી",
  settings: "બિઝનેસ માહિતી"
};

function switchTab(tabName) {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === "tab-" + tabName);
  });
  document.getElementById("pageTitle").textContent = pageTitles[tabName] || "PocketWeb";
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// Formatting
function formatINR(num) {
  return "₹" + Number(num || 0).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function generateInvoiceNo() {
  const nextNum = String(invoices.length + 1).padStart(3, "0");
  return `PW-2026-${nextNum}`;
}

function getStatus(total, paid) {
  if (paid >= total && total > 0) return "Paid";
  if (paid > 0 && paid < total) return "Partial";
  return "Pending";
}

// Dynamic Item Rows
function createItemRow(desc = "", qty = 1, rate = 0) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input type="text" class="item-desc" value="${desc}" placeholder="સેવા / વસ્તુનું નામ" required /></td>
    <td><input type="number" class="item-qty" min="1" value="${qty}" required /></td>
    <td><input type="number" class="item-rate" min="0" value="${rate}" required /></td>
    <td class="item-amount">₹0</td>
    <td><button type="button" class="btn btn-sm btn-danger" onclick="this.closest('tr').remove(); calculateTotals();"><i class="fa-solid fa-trash"></i></button></td>
  `;
  tr.querySelectorAll("input").forEach(inp => inp.addEventListener("input", calculateTotals));
  document.getElementById("itemsBody").appendChild(tr);
  calculateTotals();
}

function addQuickService(name, rate) {
  createItemRow(name, 1, rate);
}

function calculateTotals() {
  let subtotal = 0;
  document.querySelectorAll("#itemsBody tr").forEach(tr => {
    const qty = Number(tr.querySelector(".item-qty").value) || 0;
    const rate = Number(tr.querySelector(".item-rate").value) || 0;
    const amt = qty * rate;
    subtotal += amt;
    tr.querySelector(".item-amount").textContent = formatINR(amt);
  });

  const discount = Number(document.getElementById("discountInput").value) || 0;
  const gstPct = Number(document.getElementById("gstInput").value) || 0;
  const taxable = Math.max(0, subtotal - discount);
  const gstAmt = (taxable * gstPct) / 100;
  const grandTotal = taxable + gstAmt;
  const paid = Number(document.getElementById("paidInput").value) || 0;
  const balance = Math.max(0, grandTotal - paid);

  document.getElementById("subTotalText").textContent = formatINR(subtotal);
  document.getElementById("grandTotalText").textContent = formatINR(grandTotal);
  document.getElementById("balanceText").textContent = formatINR(balance);

  return { subtotal, discount, gstPct, gstAmt, grandTotal, paid, balance };
}

document.getElementById("addItemBtn").addEventListener("click", () => createItemRow());
["discountInput", "gstInput", "paidInput"].forEach(id => {
  document.getElementById(id).addEventListener("input", calculateTotals);
});

function collectFormData() {
  const items = [];
  document.querySelectorAll("#itemsBody tr").forEach(tr => {
    const desc = tr.querySelector(".item-desc").value.trim();
    const qty = Number(tr.querySelector(".item-qty").value) || 0;
    const rate = Number(tr.querySelector(".item-rate").value) || 0;
    if (desc) items.push({ desc, qty, rate, amount: qty * rate });
  });
  const totals = calculateTotals();
  return {
    invoiceNo: document.getElementById("invoiceNo").value.trim(),
    date: document.getElementById("invoiceDate").value,
    clientName: document.getElementById("clientName").value.trim(),
    clientPhone: document.getElementById("clientPhone").value.trim(),
    clientCompany: document.getElementById("clientCompany").value.trim(),
    clientAddress: document.getElementById("clientAddress").value.trim(),
    notes: document.getElementById("invoiceNotes").value.trim(),
    items,
    ...totals,
    status: getStatus(totals.grandTotal, totals.paid),
    updatedAt: new Date().toISOString()
  };
}

function resetForm() {
  document.getElementById("invoiceForm").reset();
  document.getElementById("editInvoiceId").value = "";
  document.getElementById("formHeading").textContent = "નવું બિલ બનાવો (Create New Invoice)";
  document.getElementById("invoiceDate").value = new Date().toISOString().split("T")[0];
  document.getElementById("invoiceNo").value = generateInvoiceNo();
  document.getElementById("itemsBody").innerHTML = "";
  createItemRow("Multi-Page Website Development", 1, 5000);
}

document.getElementById("resetFormBtn").addEventListener("click", resetForm);

// Save Invoice (Firebase + localStorage fallback)
document.getElementById("invoiceForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = collectFormData();
  const editId = document.getElementById("editInvoiceId").value;

  if (useFirebase && db) {
    try {
      if (editId) {
        await db.collection("invoices").doc(editId).set(data, { merge: true });
      } else {
        await db.collection("invoices").add(data);
      }
      alert("બિલ સફળતાપૂર્વક Firebase માં સેવ થઈ ગયું!");
      resetForm();
      switchTab("invoices");
      return;
    } catch (err) {
      console.warn("Firestore save failed, saving locally:", err);
      updateDbStatus(false, "લોકલ સેવ (Firestore Rule ચેક કરો)", "localStorage સક્રિય છે");
    }
  }

  // Fallback localStorage
  if (editId) {
    const idx = invoices.findIndex(x => x.id === editId);
    if (idx >= 0) invoices[idx] = { id: editId, ...data };
  } else {
    invoices.unshift({ id: "loc_" + Date.now(), ...data });
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
  renderAll();
  alert("બિલ લોકલ મેમરીમાં સેવ થઈ ગયું!");
  resetForm();
  switchTab("invoices");
});

// Load Data
function loadInvoices() {
  const localData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  invoices = localData;
  renderAll();

  if (useFirebase && db) {
    db.collection("invoices").orderBy("updatedAt", "desc").onSnapshot(
      (snapshot) => {
        invoices = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
        updateDbStatus(true, "Firebase જોડાયેલ છે", "Cloud Firestore (Live)");
        renderAll();
      },
      (err) => {
        console.warn("Firestore listener error:", err);
        updateDbStatus(false, "ઓફલાઇન મોડ (LocalStorage)", "Firestore permissions તપાસો");
      }
    );
  }
}

// Render Dashboard, Table, Clients
function renderAll() {
  const totalRev = invoices.reduce((s, i) => s + Number(i.grandTotal || 0), 0);
  const totalPaid = invoices.reduce((s, i) => s + Number(i.paid || 0), 0);
  const totalPending = invoices.reduce((s, i) => s + Number(i.balance || 0), 0);

  document.getElementById("statTotalRevenue").textContent = formatINR(totalRev);
  document.getElementById("statTotalPaid").textContent = formatINR(totalPaid);
  document.getElementById("statTotalPending").textContent = formatINR(totalPending);
  document.getElementById("statInvoiceCount").textContent = invoices.length;

  renderRecent();
  renderInvoicesTable();
  renderClients();
}

function renderRecent() {
  const body = document.getElementById("recentInvoicesBody");
  if (!invoices.length) {
    body.innerHTML = `<tr><td colspan="7" class="empty-cell">હજી સુધી કોઈ બિલ નથી.</td></tr>`;
    return;
  }
  body.innerHTML = invoices.slice(0, 6).map(inv => `
    <tr>
      <td><strong>${inv.invoiceNo}</strong></td>
      <td>${inv.date}</td>
      <td>${inv.clientName}</td>
      <td>${formatINR(inv.grandTotal)}</td>
      <td style="color:${inv.balance > 0 ? '#fca5a5' : '#86efac'}">${formatINR(inv.balance)}</td>
      <td><span class="badge ${inv.status}">${inv.status}</span></td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="openPreviewById('${inv.id}')"><i class="fa-solid fa-eye"></i></button>
        <button class="btn btn-sm btn-whatsapp" onclick="shareWhatsApp('${inv.id}')"><i class="fa-brands fa-whatsapp"></i></button>
      </td>
    </tr>
  `).join("");
}

function renderInvoicesTable() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const st = document.getElementById("statusFilter").value;
  const body = document.getElementById("allInvoicesBody");

  const filtered = invoices.filter(inv => {
    const matchText = (inv.invoiceNo + " " + inv.clientName + " " + (inv.clientPhone || "")).toLowerCase().includes(q);
    const matchStatus = st === "all" || inv.status === st;
    return matchText && matchStatus;
  });

  if (!filtered.length) {
    body.innerHTML = `<tr><td colspan="9" class="empty-cell">કોઈ બિલ મળ્યું નથી.</td></tr>`;
    return;
  }

  body.innerHTML = filtered.map(inv => `
    <tr>
      <td><strong>${inv.invoiceNo}</strong></td>
      <td>${inv.date}</td>
      <td>${inv.clientName}<br/><small style="color:var(--muted)">${inv.clientCompany || ""}</small></td>
      <td>${inv.clientPhone || "-"}</td>
      <td>${formatINR(inv.grandTotal)}</td>
      <td>${formatINR(inv.paid)}</td>
      <td><strong>${formatINR(inv.balance)}</strong></td>
      <td><span class="badge ${inv.status}">${inv.status}</span></td>
      <td style="display:flex; gap:6px; flex-wrap:wrap;">
        <button class="btn btn-sm btn-outline" title="પ્રિવ્યૂ" onclick="openPreviewById('${inv.id}')"><i class="fa-solid fa-print"></i></button>
        <button class="btn btn-sm btn-outline" title="એડિટ" onclick="editInvoice('${inv.id}')"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-sm btn-whatsapp" title="WhatsApp" onclick="shareWhatsApp('${inv.id}')"><i class="fa-brands fa-whatsapp"></i></button>
        <button class="btn btn-sm btn-danger" title="ડિલીટ" onclick="deleteInvoice('${inv.id}')"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

function renderClients() {
  const map = {};
  invoices.forEach(inv => {
    const key = inv.clientName + "|" + (inv.clientPhone || "");
    if (!map[key]) {
      map[key] = { name: inv.clientName, phone: inv.clientPhone || "-", count: 0, total: 0, paid: 0, balance: 0 };
    }
    map[key].count++;
    map[key].total += Number(inv.grandTotal || 0);
    map[key].paid += Number(inv.paid || 0);
    map[key].balance += Number(inv.balance || 0);
  });
  const list = Object.values(map);
  const body = document.getElementById("clientsBody");
  if (!list.length) {
    body.innerHTML = `<tr><td colspan="6" class="empty-cell">હજી કોઈ ગ્રાહક ડેટા નથી.</td></tr>`;
    return;
  }
  body.innerHTML = list.map(c => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td>${c.phone}</td>
      <td>${c.count}</td>
      <td>${formatINR(c.total)}</td>
      <td>${formatINR(c.paid)}</td>
      <td style="color:${c.balance > 0 ? '#fca5a5' : '#86efac'}"><strong>${formatINR(c.balance)}</strong></td>
    </tr>
  `).join("");
}

document.getElementById("searchInput").addEventListener("input", renderInvoicesTable);
document.getElementById("statusFilter").addEventListener("change", renderInvoicesTable);

function editInvoice(id) {
  const inv = invoices.find(x => x.id === id);
  if (!inv) return;
  document.getElementById("editInvoiceId").value = inv.id;
  document.getElementById("formHeading").textContent = "બિલ સુધારો (Edit Invoice: " + inv.invoiceNo + ")";
  document.getElementById("invoiceNo").value = inv.invoiceNo;
  document.getElementById("invoiceDate").value = inv.date;
  document.getElementById("clientName").value = inv.clientName;
  document.getElementById("clientPhone").value = inv.clientPhone || "";
  document.getElementById("clientCompany").value = inv.clientCompany || "";
  document.getElementById("clientAddress").value = inv.clientAddress || "";
  document.getElementById("invoiceNotes").value = inv.notes || "";
  document.getElementById("discountInput").value = inv.discount || 0;
  document.getElementById("gstInput").value = inv.gstPct || 0;
  document.getElementById("paidInput").value = inv.paid || 0;

  document.getElementById("itemsBody").innerHTML = "";
  (inv.items || []).forEach(it => createItemRow(it.desc, it.qty, it.rate));
  calculateTotals();
  switchTab("create");
}

async function deleteInvoice(id) {
  if (!confirm("શું તમે આ બિલ ડિલીટ કરવા માંગો છો?")) return;
  if (useFirebase && db && !id.startsWith("loc_")) {
    try {
      await db.collection("invoices").doc(id).delete();
      return;
    } catch (e) {
      console.warn(e);
    }
  }
  invoices = invoices.filter(x => x.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
  renderAll();
}

function shareWhatsApp(id) {
  const inv = invoices.find(x => x.id === id);
  if (!inv) return;
  const phone = (inv.clientPhone || "").replace(/\D/g, "");
  const msg = `*POCKETWEB - Invoice*\n` +
    `બિલ નં: ${inv.invoiceNo}\n` +
    `ગ્રાહક: ${inv.clientName}\n` +
    `તારીખ: ${inv.date}\n` +
    `કુલ રકમ: ${formatINR(inv.grandTotal)}\n` +
    `મળેલ રકમ: ${formatINR(inv.paid)}\n` +
    `*બાકી બેલેન્સ: ${formatINR(inv.balance)}*\n\n` +
    `આભાર!\nDax Chauhan — PocketWeb\nMo: 8980370599`;
  const url = phone
    ? `https://wa.me/91${phone.slice(-10)}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

function buildPrintHtml(inv) {
  const rows = (inv.items || []).map((it, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${it.desc}</td>
      <td>${it.qty}</td>
      <td>${formatINR(it.rate)}</td>
      <td><strong>${formatINR(it.amount)}</strong></td>
    </tr>
  `).join("");

  return `
    <div class="pi-header">
      <div>
        <div class="pi-brand">POCKET<span>WEB</span></div>
        <div>Custom Web Solutions</div>
        <div style="font-size:12px; margin-top:6px;">
          <strong>Dax Chauhan</strong> — Lead Web Developer<br/>
          Mo: 8980370599 / 9033002275 / 8140585895<br/>
          Email: daxchauhan200@gmail.com<br/>
          Web: daxchauhan200-dot.github.io/pocket-web
        </div>
      </div>
      <div class="pi-meta">
        <h2 style="color:#0a2540;">INVOICE</h2>
        <div><strong>Bill No:</strong> ${inv.invoiceNo}</div>
        <div><strong>Date:</strong> ${inv.date}</div>
        <div><strong>Status:</strong> ${inv.status}</div>
      </div>
    </div>
    <div style="margin-bottom:14px; font-size:13px;">
      <strong>Bill To:</strong><br/>
      ${inv.clientName} ${inv.clientCompany ? "(" + inv.clientCompany + ")" : ""}<br/>
      ${inv.clientAddress || ""} ${inv.clientPhone ? "| Ph: " + inv.clientPhone : ""}
    </div>
    <table class="pi-table">
      <thead>
        <tr>
          <th>#</th><th>Service / Description</th><th>Qty</th><th>Rate</th><th>Amount</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="pi-summary">
      <div><span>Subtotal</span><strong>${formatINR(inv.subtotal)}</strong></div>
      <div><span>Discount</span><strong>-${formatINR(inv.discount)}</strong></div>
      <div><span>GST (${inv.gstPct || 0}%)</span><strong>${formatINR(inv.gstAmt)}</strong></div>
      <div style="font-size:16px; color:#0a2540;"><span>Grand Total</span><strong>${formatINR(inv.grandTotal)}</strong></div>
      <div><span>Paid Amount</span><strong>${formatINR(inv.paid)}</strong></div>
      <div style="font-size:16px; color:#b45309;"><span>Balance Due</span><strong>${formatINR(inv.balance)}</strong></div>
    </div>
    ${inv.notes ? `<p style="margin-top:20px; font-size:12px;"><strong>Note:</strong> ${inv.notes}</p>` : ""}
    <div class="pi-footer">
      Thank you for choosing POCKETWEB — Professional Multi-Page Websites, E-Commerce & Admin Panels.
    </div>
  `;
}

function openPreviewById(id) {
  const inv = invoices.find(x => x.id === id);
  if (!inv) return;
  document.getElementById("printArea").innerHTML = buildPrintHtml(inv);
  document.getElementById("invoiceModal").classList.add("open");
}

document.getElementById("previewBeforeSaveBtn").addEventListener("click", () => {
  const inv = collectFormData();
  document.getElementById("printArea").innerHTML = buildPrintHtml(inv);
  document.getElementById("invoiceModal").classList.add("open");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("invoiceModal").classList.remove("open");
});

// CSV Export
document.getElementById("exportCsvBtn").addEventListener("click", () => {
  if (!invoices.length) return alert("Export કરવા માટે કોઈ બિલ નથી.");
  const header = ["InvoiceNo", "Date", "ClientName", "Phone", "Total", "Paid", "Balance", "Status"];
  const rows = invoices.map(i => [i.invoiceNo, i.date, `"${i.clientName}"`, i.clientPhone, i.grandTotal, i.paid, i.balance, i.status]);
  const csv = [header.join(","), ...rows.map(r => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "pocketweb-billing-report.csv";
  a.click();
});

// Init
resetForm();
loadInvoices();
