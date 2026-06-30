// Application State and Logic for Mundo do Material Mockups (RFS Only, Monospace Minimalist Dark Mode, Clean UI)

// --- INITIAL STATE ---
let state = {
  products: [
    { id: "PROD-001", name: "Cimento Mauá 50kg", category: "Alvenaria", batch: "L-CIM-982", qty: 120, min: 20, lastEntry: "2026-06-25" },
    { id: "PROD-002", name: "Tijolo Baiano 8 furos (Milheiro)", category: "Alvenaria", batch: "L-TIJ-443", qty: 45, min: 10, lastEntry: "2026-06-28" },
    { id: "PROD-003", name: "Areia Lavada Fina m³", category: "Alvenaria", batch: "L-ARE-102", qty: 5, min: 15, lastEntry: "2026-06-15" }, // Stock baixo
    { id: "PROD-004", name: "Argamassa AC-III 20kg", category: "Alvenaria", batch: "L-ARG-771", qty: 80, min: 15, lastEntry: "2026-06-22" },
    { id: "PROD-005", name: "Vergalhão de Aço CA-50 3/8\"", category: "Alvenaria", batch: "L-VER-302", qty: 35, min: 8, lastEntry: "2026-06-24" }
  ],
  suppliers: [
    { name: "Votorantim Cimentos S.A.", cnpj: "01.234.567/0001-89", email: "comercial@votorantim.com.br", phone: "(11) 4004-0001", homologado: "Sim" },
    { name: "Cerâmica Madalena Ltda.", cnpj: "98.765.432/0001-10", email: "vendas@ceramica-madalena.com.br", phone: "(21) 2233-4455", homologado: "Sim" },
    { name: "Gerdau Aços do Brasil", cnpj: "44.555.666/0001-22", email: "faturamento@gerdau.com.br", phone: "(51) 3302-8000", homologado: "Sim" }
  ],
  pos: [
    { id: "OC-001", supplier: "Votorantim Cimentos S.A.", material: "Cimento Mauá 50kg", qty: 100, total: 3500.00, date: "2026-06-25", status: "Encerrada", deliveryStatus: "Entregue" },
    { id: "OC-002", supplier: "Gerdau Aços do Brasil", material: "Vergalhão de Aço CA-50 3/8\"", qty: 50, total: 2250.00, date: "2026-06-28", status: "Pendente", deliveryStatus: "Em Trânsito" },
    { id: "OC-003", supplier: "Cerâmica Madalena Ltda.", material: "Tijolo Baiano 8 furos (Milheiro)", qty: 15, total: 18000.00, date: "2026-06-29", status: "Pendente", deliveryStatus: "Na Alfândega" },
    { id: "OC-004", supplier: "Votorantim Cimentos S.A.", material: "Areia Lavada Fina m³", qty: 20, total: 1600.00, date: "2026-06-30", status: "Gerada", deliveryStatus: "Não Iniciada" }
  ],
  rejectedDeliveries: [
    { id: "REJ-001", poId: "OC-003", supplier: "Cerâmica Madalena Ltda.", date: "2026-06-26", responsible: "Iago Monteiro", reason: "Tijolos quebrados na descarga e divergência física", status: "Registrado" }
  ],
  requests: [
    { id: "SOL-001", requester: "Carlos Silva", material: "Cimento Mauá 50kg", qty: 10, stockSnapshot: 130, date: "2026-06-28", status: "Atendida", obs: "Aprovada pelo saldo de estoque" },
    { id: "SOL-002", requester: "Ana Souza", material: "Areia Lavada Fina m³", qty: 15, stockSnapshot: 5, date: "2026-06-29", status: "Rejeitada", obs: "Quantidade solicitada excede estoque atual" }
  ],
  payments: [
    { id: "PG-001", poId: "OC-001", supplier: "Votorantim Cimentos S.A.", method: "Transferência Bancária", amount: 3500.00, date: "2026-06-25", receiptIssued: true }
  ],
  users: [
    { name: "Guilherme Domingos", login: "guilherme.ceo", role: "Administrador", status: "Ativo" },
    { name: "Evandro Grichok", login: "evandro.front", role: "Funcionário", status: "Ativo" },
    { name: "Carlos Lima", login: "carlos.back", role: "Contabilidade", status: "Ativo" },
    { name: "Luis Felipe", login: "luis.back", role: "Logística", status: "Ativo" }
  ],
  auditLog: [
    { timestamp: "2026-06-25 09:30", operation: "Lote L-CIM-982 Registrado", module: "Estoque", user: "Luis Felipe", status: "Sucesso" },
    { timestamp: "2026-06-25 10:15", operation: "Pagamento de Fatura OC-001", module: "Financeiro", user: "Carlos Lima", status: "Efetuado via Transferência" },
    { timestamp: "2026-06-28 14:00", operation: "Solicitação SOL-001 Atendida", module: "Solicitações", user: "Carlos Silva", status: "Aprovada" },
    { timestamp: "2026-06-29 16:30", operation: "Solicitação SOL-002 Rejeitada", module: "Solicitações", user: "Ana Souza", status: "Recusada" },
    { timestamp: "2026-06-30 08:00", operation: "Aviso de Estoque Baixo: Areia Fina", module: "Compras", user: "Sistema", status: "OC-004 Gerada Automaticamente" }
  ]
};

let activeTab = "dashboard";
let charts = {};

// --- INIT APP ---
document.addEventListener("DOMContentLoaded", () => {
  populateMaterialDropdowns();
  populatePODropdowns();
  renderAllTables();
  drawCharts();
  updateBadgeCounts();

  document.getElementById("pay-date").valueAsDate = new Date();
});

// --- CORE UTILITIES ---

function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  toast.innerHTML = `
    <span>[${type.toUpperCase()}] ${message}</span>
  `;
  container.appendChild(toast);
  
  setTimeout(() => toast.style.opacity = "1", 10);
  
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 350);
  }, 4000);
}

function openModal(modalId) {
  document.getElementById(modalId).classList.add("active");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active");
}

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

// Log actions in the main auditing log
function logAudit(operation, moduleName, user, status) {
  const now = new Date();
  const timestamp = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  
  state.auditLog.unshift({ timestamp, operation, module: moduleName, user, status });
  renderAuditTable();
}

// --- NAVIGATION & TABS ---

function switchTab(tabId) {
  activeTab = tabId;
  
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.remove("active");
  });
  
  const clickedItem = Array.from(document.querySelectorAll(".nav-item")).find(item => {
    return item.getAttribute("onclick") === `switchTab('${tabId}')`;
  });
  if (clickedItem) clickedItem.classList.add("active");
  
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.remove("active");
  });
  document.getElementById(`panel-${tabId}`).classList.add("active");
  
  const tabTitles = {
    dashboard: "Dashboard Geral",
    solicitacoes: "Solicitações de Materiais",
    estoque: "Controle de Estoque & Lotes",
    ordens: "Rastreamento de Ordens de Compra",
    entregas: "Gestão de Entregas & Devoluções",
    pagamentos: "Financeiro & Pagamentos",
    cadastros: "Gerenciar Fornecedores e Materiais",
    relatorios: "Relatórios & Previsão de Consumo",
    usuarios: "Configurações de Usuários"
  };
  document.getElementById("current-tab-title").innerText = tabTitles[tabId];
  
  if (tabId === "relatorios") {
    setTimeout(drawCharts, 50);
  }
}

function switchEstoqueSubTab(subTab) {
  const tabs = ['list', 'entry', 'adjust'];
  tabs.forEach(t => {
    const panel = document.getElementById(`sub-panel-stock-${t}`);
    if (panel) panel.style.display = t === subTab ? 'block' : 'none';
    
    const btn = document.getElementById(`btn-tab-${t}-stock`);
    if (btn) btn.className = t === subTab ? "btn btn-primary" : "btn";
  });
}

function switchEntregasSubTab(subTab) {
  const tabs = ['status', 'rejected'];
  tabs.forEach(t => {
    const panel = document.getElementById(`sub-panel-delivery-${t}`);
    if (panel) panel.style.display = t === subTab ? 'block' : 'none';
  });
  
  const btnTimeline = document.getElementById('btn-tab-timeline-delivery');
  const btnRejected = document.getElementById('btn-tab-rejected-delivery');
  if (btnTimeline && btnRejected) {
    btnTimeline.className = subTab === 'status' ? "btn btn-primary" : "btn";
    btnRejected.className = subTab === 'rejected' ? "btn btn-primary" : "btn";
  }
}

function switchPagamentosSubTab(subTab) {
  const tabs = ['pay', 'report'];
  tabs.forEach(t => {
    const panel = document.getElementById(`sub-panel-pay-${t}`);
    if (panel) panel.style.display = t === subTab ? 'block' : 'none';
  });
  
  const btnForm = document.getElementById('btn-tab-pay-form');
  const btnReport = document.getElementById('btn-tab-pay-report');
  if (btnForm && btnReport) {
    btnForm.className = subTab === 'pay' ? "btn btn-primary" : "btn";
    btnReport.className = subTab === 'report' ? "btn btn-primary" : "btn";
  }
}

function switchCadastrosSubTab(subTab) {
  const tabs = ['supplier', 'product'];
  tabs.forEach(t => {
    const panel = document.getElementById(`sub-panel-${t}-reg`);
    if (panel) panel.style.display = t === subTab ? 'block' : 'none';
    
    const btn = document.getElementById(`btn-tab-${t}-reg`);
    if (btn) btn.className = t === subTab ? "btn btn-primary" : "btn";
  });
}

// --- POPULATE SELECT WIDGETS ---

function populateMaterialDropdowns() {
  const dropdown = document.getElementById("sol-material");
  const adjustDropdown = document.getElementById("adjust-product");
  
  if (dropdown) {
    dropdown.innerHTML = '<option value="" disabled selected>Selecione um material...</option>';
    state.products.forEach(p => {
      dropdown.innerHTML += `<option value="${p.id}">${p.name} (Lote: ${p.batch})</option>`;
    });
  }
  
  if (adjustDropdown) {
    adjustDropdown.innerHTML = '<option value="" disabled selected>Selecione o produto...</option>';
    state.products.forEach(p => {
      adjustDropdown.innerHTML += `<option value="${p.id}">${p.name}</option>`;
    });
  }
}

function populatePODropdowns() {
  const entryPO = document.getElementById("entry-po");
  const rejPO = document.getElementById("rej-po");
  const payPO = document.getElementById("pay-po");
  
  if (entryPO) {
    entryPO.innerHTML = '<option value="" disabled selected>Vincular a uma OC...</option>';
    state.pos.filter(po => po.status === "Pendente" || po.status === "Gerada").forEach(po => {
      entryPO.innerHTML += `<option value="${po.id}">${po.id} - ${po.supplier} (${po.material})</option>`;
    });
  }
  
  if (rejPO) {
    rejPO.innerHTML = '<option value="" disabled selected>Selecione a OC...</option>';
    state.pos.filter(po => po.status !== "Encerrada").forEach(po => {
      rejPO.innerHTML += `<option value="${po.id}">${po.id} - ${po.supplier}</option>`;
    });
  }

  if (payPO) {
    payPO.innerHTML = '<option value="" disabled selected>Selecione a Ordem a liquidar...</option>';
    const paidPOIds = state.payments.map(p => p.poId);
    state.pos.filter(po => !paidPOIds.includes(po.id)).forEach(po => {
      payPO.innerHTML += `<option value="${po.id}">${po.id} - ${po.supplier} (${formatCurrency(po.total)})</option>`;
    });
  }
}

// Simulated automated task scheduling
function generateWeeklyForecastsAndReports() {
  showToast("Compilando previsões de consumo de materiais...", "info");
  
  setTimeout(() => {
    showToast("Previsão de consumo gerada.", "success");
    showToast("Relatório de estoque para a contabilidade compilado.", "success");
    
    logAudit(
      "Relatório Semanal Emitido",
      "Relatórios",
      "Sistema",
      "Gerado com Sucesso"
    );
  }, 1000);
}

// --- RENDER TABLES ---

function renderAllTables() {
  renderAuditTable();
  renderProductsTable();
  renderRequestsTable();
  renderPOTables();
  renderDeliveryStatusTable();
  renderRejectedDeliveriesTable();
  renderPaymentsTable();
  renderSuppliersTable();
  renderUsersTable();
  renderAccountingTable();
}

function renderAuditTable() {
  const body = document.getElementById("audit-log-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.auditLog.forEach(log => {
    let statusClass = "success";
    if (log.status.includes("Recusada") || log.status.includes("Bloqueada")) statusClass = "danger";
    if (log.status.includes("Automaticamente") || log.status.includes("Pendente")) statusClass = "warning";
    
    body.innerHTML += `
      <tr>
        <td>${log.timestamp}</td>
        <td style="font-weight:600;">${log.operation}</td>
        <td>${log.module}</td>
        <td>${log.user}</td>
        <td><span class="status-badge ${statusClass}">${log.status}</span></td>
      </tr>
    `;
  });
}

function renderProductsTable() {
  const body = document.getElementById("products-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.products.forEach(p => {
    const isCritical = p.qty < p.min;
    const statusText = isCritical ? "ESTOQUE BAIXO" : "OK";
    const statusClass = isCritical ? "status-badge danger" : "status-badge success";
    
    body.innerHTML += `
      <tr>
        <td><strong>${p.id}</strong></td>
        <td>${p.name}</td>
        <td><code>${p.batch}</code></td>
        <td><span style="font-weight:700; color:${isCritical ? 'var(--color-danger)' : 'inherit'};">${p.qty}</span></td>
        <td>${p.min}</td>
        <td><span class="${statusClass}">${statusText}</span></td>
        <td>${p.lastEntry}</td>
      </tr>
    `;
  });
}

function renderRequestsTable() {
  const body = document.getElementById("solicitacoes-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.requests.forEach(r => {
    const statusClass = r.status === "Atendida" ? "status-badge success" : "status-badge danger";
    body.innerHTML += `
      <tr>
        <td><strong>${r.id}</strong></td>
        <td>${r.requester}</td>
        <td>${r.material}</td>
        <td><strong>${r.qty}</strong></td>
        <td>${r.stockSnapshot}</td>
        <td>${r.date}</td>
        <td><span class="${statusClass}">${r.status}</span></td>
        <td style="font-size:0.75rem; color:var(--text-muted);">${r.obs}</td>
      </tr>
    `;
  });
}

function renderPOTables(filterText = "") {
  const body = document.getElementById("po-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  
  const filtered = state.pos.filter(po => {
    if (!filterText) return true;
    const query = filterText.toLowerCase();
    return po.id.toLowerCase().includes(query) || 
           po.supplier.toLowerCase().includes(query) || 
           po.material.toLowerCase().includes(query) || 
           po.status.toLowerCase().includes(query);
  });
  
  filtered.forEach(po => {
    let statusClass = "info";
    if (po.status === "Encerrada") statusClass = "success";
    if (po.status === "Pendente") statusClass = "warning";
    if (po.status === "Gerada") statusClass = "danger";
    
    body.innerHTML += `
      <tr>
        <td><strong>${po.id}</strong></td>
        <td>${po.supplier}</td>
        <td>${po.material}</td>
        <td>${po.qty}</td>
        <td><strong>${formatCurrency(po.total)}</strong></td>
        <td>${po.date}</td>
        <td><span class="status-badge ${statusClass}">${po.status}</span></td>
        <td>
          <button class="btn" style="padding: 2px 6px; font-size: 0.75rem;" onclick="viewPOTimeline('${po.id}')">
            Rota
          </button>
        </td>
      </tr>
    `;
  });
}

function renderDeliveryStatusTable() {
  const body = document.getElementById("delivery-status-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.pos.forEach(po => {
    let delClass = "info";
    if (po.deliveryStatus === "Entregue") delClass = "success";
    if (po.deliveryStatus === "Não Iniciada") delClass = "danger";
    
    body.innerHTML += `
      <tr>
        <td><strong>${po.id}</strong></td>
        <td>${po.supplier}</td>
        <td>${po.material}</td>
        <td>${po.qty}</td>
        <td><span class="status-badge ${delClass}">${po.deliveryStatus}</span></td>
        <td>
          <button class="btn" style="padding: 2px 6px; font-size: 0.75rem;" onclick="viewPOTimeline('${po.id}')">
            Ver Rota
          </button>
        </td>
      </tr>
    `;
  });
}

function renderRejectedDeliveriesTable() {
  const body = document.getElementById("rejected-deliveries-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.rejectedDeliveries.forEach(rej => {
    body.innerHTML += `
      <tr>
        <td><strong>${rej.id}</strong></td>
        <td><strong>${rej.poId}</strong></td>
        <td>${rej.supplier}</td>
        <td>${rej.date}</td>
        <td>${rej.responsible}</td>
        <td style="font-size:0.75rem; color:var(--text-muted);">${rej.reason}</td>
        <td><span class="status-badge danger">${rej.status}</span></td>
      </tr>
    `;
  });
}

function renderPaymentsTable() {
  const body = document.getElementById("payments-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.payments.forEach(pay => {
    body.innerHTML += `
      <tr>
        <td><strong>${pay.id}</strong></td>
        <td><strong>${pay.poId}</strong></td>
        <td>${pay.supplier}</td>
        <td>${pay.method}</td>
        <td><strong>${formatCurrency(pay.amount)}</strong></td>
        <td>${pay.date}</td>
        <td>
          <button class="btn btn-primary" style="padding: 2px 6px; font-size: 0.75rem;" onclick="showReceipt('${pay.id}')">
            Comprovante
          </button>
        </td>
      </tr>
    `;
  });
}

function renderSuppliersTable() {
  const body = document.getElementById("suppliers-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.suppliers.forEach(s => {
    body.innerHTML += `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td>${s.cnpj}</td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
        <td><span class="status-badge success">${s.homologado}</span></td>
      </tr>
    `;
  });
}

function renderUsersTable() {
  const body = document.getElementById("users-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.users.forEach(u => {
    body.innerHTML += `
      <tr>
        <td><strong>${u.name}</strong></td>
        <td><code>${u.login}</code></td>
        <td>${u.role}</td>
        <td><span class="status-badge success">${u.status}</span></td>
        <td>
          <button class="btn" style="padding: 2px 6px; font-size: 0.75rem;" onclick="showToast('Configurações salvas.', 'success')">Editar</button>
        </td>
      </tr>
    `;
  });
}

function renderAccountingTable() {
  const body = document.getElementById("accounting-stock-table-body");
  if (!body) return;
  
  body.innerHTML = "";
  state.products.forEach(p => {
    const costMap = {
      "PROD-001": 35.00,
      "PROD-002": 1200.00,
      "PROD-003": 80.00,
      "PROD-004": 25.00,
      "PROD-005": 45.00
    };
    
    const cost = costMap[p.id] || 50.00;
    const totalVal = p.qty * cost;
    
    body.innerHTML += `
      <tr>
        <td><strong>${p.id}</strong></td>
        <td>${p.name}</td>
        <td>${p.qty}</td>
        <td>${formatCurrency(cost)}</td>
        <td><strong>${formatCurrency(totalVal)}</strong></td>
        <td><span class="status-badge success">Auditado</span></td>
      </tr>
    `;
  });
}

// --- ACTIONS & SUBMISSIONS ---

// Solicitar materiais (RF01)
function handleRequestMaterial(event) {
  event.preventDefault();
  
  const requester = document.getElementById("sol-requester").value;
  const pId = document.getElementById("sol-material").value;
  const qty = parseInt(document.getElementById("sol-quantity").value);
  
  const product = state.products.find(p => p.id === pId);
  if (!product) return;
  
  const requestCount = state.requests.length + 1;
  const newReqId = `SOL-${String(requestCount).padStart(3, '0')}`;
  const nowStr = new Date().toISOString().split('T')[0];
  
  if (qty > product.qty) {
    // Rejeitada
    state.requests.unshift({
      id: newReqId,
      requester,
      material: product.name,
      qty,
      stockSnapshot: product.qty,
      date: nowStr,
      status: "Rejeitada",
      obs: `Estoque insuficiente (${product.qty} disponíveis).`
    });
    
    showToast(`Solicitação ${newReqId} Rejeitada! Saldo insuficiente.`, "error");
    
    logAudit(
      `Solicitação ${newReqId} Rejeitada`,
      "Solicitações",
      requester,
      "Saldo Insuficiente"
    );
  } else {
    // Atendida
    product.qty -= qty;
    
    state.requests.unshift({
      id: newReqId,
      requester,
      material: product.name,
      qty,
      stockSnapshot: product.qty + qty,
      date: nowStr,
      status: "Atendida",
      obs: `Estoque suficiente (${product.qty + qty} -> ${product.qty}).`
    });
    
    showToast(`Solicitação ${newReqId} de ${product.name} Aprovada!`, "success");
    
    logAudit(
      `Solicitação ${newReqId} Aprovada`,
      "Solicitações",
      requester,
      "Sucesso"
    );
    
    checkLowStock(product);
  }
  
  document.getElementById("sol-quantity").value = "";
  updateStockPreview();
  
  renderAllTables();
  drawCharts();
  updateBadgeCounts();
}

function updateStockPreview() {
  const pId = document.getElementById("sol-material").value;
  const preview = document.getElementById("stock-preview");
  if (!preview) return;
  
  if (!pId) {
    preview.innerText = "Estoque disponível: Selecione um item";
    return;
  }
  
  const product = state.products.find(p => p.id === pId);
  if (product) {
    preview.innerHTML = `Estoque Atual: <strong style="color:${product.qty < product.min ? 'var(--color-danger)' : 'inherit'}">${product.qty} unidades</strong>`;
  }
}

// Generate Purchase Order when stock is low (RF04)
function checkLowStock(product) {
  if (product.qty < product.min) {
    const activePO = state.pos.find(po => po.material === product.name && (po.status === "Gerada" || po.status === "Pendente"));
    if (activePO) return;
    
    const nextPOCount = state.pos.length + 1;
    const nextPOId = `OC-${String(nextPOCount).padStart(3, '0')}`;
    const nowStr = new Date().toISOString().split('T')[0];
    
    let supplier = "Votorantim Cimentos S.A.";
    let costPerUnit = 35.00;
    if (product.name.includes("Tijolo")) {
      supplier = "Cerâmica Madalena Ltda.";
      costPerUnit = 1200.00;
    } else if (product.name.includes("Vergalhão")) {
      supplier = "Gerdau Aços do Brasil";
      costPerUnit = 45.00;
    } else if (product.name.includes("Areia")) {
      supplier = "Votorantim Cimentos S.A.";
      costPerUnit = 80.00;
    }
    
    const orderQty = product.min * 2;
    const totalCost = orderQty * costPerUnit;
    
    const newPO = {
      id: nextPOId,
      supplier,
      material: product.name,
      qty: orderQty,
      total: totalCost,
      date: nowStr,
      status: "Gerada",
      deliveryStatus: "Não Iniciada"
    };
    
    state.pos.unshift(newPO);
    
    showToast(`Estoque baixo para ${product.name}! Ordem de compra ${nextPOId} gerada automaticamente.`, "warning");
    
    logAudit(
      `Ordem de Compra ${nextPOId} Auto-gerada`,
      "Compras",
      "Sistema",
      "Pendente Envio"
    );
    
    populatePODropdowns();
  }
}

// Register material entry (RF07 & RF03)
function handleStockEntry(event) {
  event.preventDefault();
  
  const poId = document.getElementById("entry-po").value;
  const batchCode = document.getElementById("entry-batch").value;
  const qty = parseInt(document.getElementById("entry-qty").value);
  const checker = document.getElementById("entry-checker").value;
  const conformity = document.getElementById("entry-check-conformity").checked;
  
  const po = state.pos.find(p => p.id === poId);
  if (!po) return;
  
  const product = state.products.find(p => p.name === po.material);
  if (!product) return;
  
  const nowStr = new Date().toISOString().split('T')[0];

  if (!conformity) {
    const nextRejCount = state.rejectedDeliveries.length + 1;
    const nextRejId = `REJ-${String(nextRejCount).padStart(3, '0')}`;
    
    state.rejectedDeliveries.unshift({
      id: nextRejId,
      poId: po.id,
      supplier: po.supplier,
      date: nowStr,
      responsible: checker,
      reason: `Rejeitado na conferência física. Motivo: Carga fora das especificações ou avariada.`,
      status: "Registrado"
    });
    
    po.status = "Pendente";
    po.deliveryStatus = "Não Iniciada";
    
    showToast(`Carga da ${po.id} rejeitada! Registro de devolução efetuado.`, "error");
    
    logAudit(
      `Carga de Fornecedor Rejeitada`,
      "Entregas",
      checker,
      "Devolvida ao Fornecedor"
    );
  } else {
    product.qty += qty;
    product.batch = batchCode;
    product.lastEntry = nowStr;
    
    po.status = "Encerrada";
    po.deliveryStatus = "Entregue";
    
    showToast(`Entrada de ${qty} itens efetuada. Lote ${batchCode} vinculado.`, "success");
    
    logAudit(
      `Entrada de Insumos: ${product.name}`,
      "Estoque",
      checker,
      `Concluída (Lote: ${batchCode})`
    );
  }
  
  document.getElementById("entry-form").reset();
  renderAllTables();
  populatePODropdowns();
  updateBadgeCounts();
  switchEstoqueSubTab('list');
}

function onEntryPOChange() {
  const poId = document.getElementById("entry-po").value;
  const po = state.pos.find(p => p.id === poId);
  if (po) {
    document.getElementById("entry-qty").value = po.qty;
  }
}

// Manual inventory adjustment (RF16)
function handleManualAdjustment(event) {
  event.preventDefault();
  
  const pId = document.getElementById("adjust-product").value;
  const type = document.getElementById("adjust-type").value;
  const qty = parseInt(document.getElementById("adjust-qty").value);
  const responsible = document.getElementById("adjust-responsible").value;
  const justification = document.getElementById("adjust-justification").value;
  
  const product = state.products.find(p => p.id === pId);
  if (!product) return;
  
  const oldQty = product.qty;
  
  if (type === "adicionar") {
    product.qty += qty;
  } else {
    if (qty > product.qty) {
      showToast("Operação cancelada: estoque ficaria negativo.", "error");
      return;
    }
    product.qty -= qty;
  }
  
  showToast("Ajuste manual de inventário realizado.", "success");
  
  logAudit(
    `Ajuste de Estoque (${product.name}: ${oldQty} -> ${product.qty})`,
    "Estoque",
    responsible,
    `Justificativa: ${justification}`
  );
  
  document.getElementById("adjust-form").reset();
  checkLowStock(product);
  renderAllTables();
  updateBadgeCounts();
  switchEstoqueSubTab('list');
}

// Search Purchase Order filter (RF15)
function handlePOSearch() {
  const val = document.getElementById("po-search-input").value;
  renderPOTables(val);
}

function resetPOSearch() {
  document.getElementById("po-search-input").value = "";
  renderPOTables();
}

// Reject Delivery (RF05)
function handleRejectDelivery(event) {
  event.preventDefault();
  
  const poId = document.getElementById("rej-po").value;
  const responsible = document.getElementById("rej-responsible").value;
  const reason = document.getElementById("rej-reason").value;
  
  const po = state.pos.find(p => p.id === poId);
  if (!po) return;
  
  const nextRejCount = state.rejectedDeliveries.length + 1;
  const nextRejId = `REJ-${String(nextRejCount).padStart(3, '0')}`;
  const nowStr = new Date().toISOString().split('T')[0];
  
  state.rejectedDeliveries.unshift({
    id: nextRejId,
    poId: po.id,
    supplier: po.supplier,
    date: nowStr,
    responsible,
    reason,
    status: "Registrado"
  });
  
  po.deliveryStatus = "Não Iniciada";
  po.status = "Pendente";
  
  showToast(`Devolução ${nextRejId} cadastrada com sucesso.`, "success");
  
  logAudit(
    `Devolução Registrada para ${po.id}`,
    "Entregas",
    responsible,
    "Sucesso"
  );
  
  document.getElementById("reject-delivery-form").reset();
  renderAllTables();
  updateBadgeCounts();
  switchEntregasSubTab('status');
}

// View tracking delivery timeline (RF08)
function viewPOTimeline(poId) {
  const po = state.pos.find(p => p.id === poId);
  if (!po) return;
  
  const target = document.getElementById("delivery-timeline-panel");
  if (!target) return;
  
  let status1 = "timeline-item active";
  let status2 = "timeline-item";
  let status3 = "timeline-item";
  let status4 = "timeline-item";
  
  if (po.deliveryStatus === "Em Trânsito") {
    status2 = "timeline-item active";
  } else if (po.deliveryStatus === "Na Alfândega") {
    status2 = "timeline-item active";
    status3 = "timeline-item active";
  } else if (po.deliveryStatus === "Entregue") {
    status2 = "timeline-item active";
    status3 = "timeline-item active";
    status4 = "timeline-item active";
  }
  
  target.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom: 1px solid var(--border-color); padding-bottom:6px;">
      <h3 style="font-family:var(--font-mono); font-size:0.9rem; font-weight:bold; color:var(--text-light);">Código: ${po.id}</h3>
      <span class="status-badge info">${po.deliveryStatus}</span>
    </div>
    <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:15px; font-family:var(--font-mono);">
      <div>Fornecedor: ${po.supplier}</div>
      <div>Material: ${po.material} (Qtd: ${po.qty})</div>
    </div>
    
    <div class="timeline">
      <div class="${status1}">
        <div class="timeline-content">
          <div class="timeline-title">Ordem de Compra Emitida</div>
          <div class="timeline-desc">OC registrada no sistema.</div>
        </div>
      </div>
      <div class="${status2}">
        <div class="timeline-content">
          <div class="timeline-title">Em Transporte</div>
          <div class="timeline-desc">Despachado do fornecedor.</div>
        </div>
      </div>
      <div class="${status3}">
        <div class="timeline-content">
          <div class="timeline-title">Conferência Física</div>
          <div class="timeline-desc">Sob conferência no local.</div>
        </div>
      </div>
      <div class="${status4}">
        <div class="timeline-content">
          <div class="timeline-title">Entregue no Estoque</div>
          <div class="timeline-desc">Lote registrado e saldo atualizado.</div>
        </div>
      </div>
    </div>
  `;
  
  const modalTarget = document.getElementById("modal-timeline-target");
  if (modalTarget) {
    modalTarget.innerHTML = target.innerHTML;
    openModal("delivery-modal");
  }
}

// Select payment method and PO to pay (RF12)
function onPaymentPOChange() {
  const poId = document.getElementById("pay-po").value;
  const po = state.pos.find(p => p.id === poId);
  if (po) {
    document.getElementById("pay-amount").value = formatCurrency(po.total);
  }
}

function handleRegisterPayment(event) {
  event.preventDefault();
  
  const poId = document.getElementById("pay-po").value;
  const method = document.getElementById("pay-method").value;
  const payDate = document.getElementById("pay-date").value;
  
  const po = state.pos.find(p => p.id === poId);
  if (!po) return;
  
  const nextPayCount = state.payments.length + 1;
  const newPayId = `PG-${String(nextPayCount).padStart(3, '0')}`;
  
  state.payments.unshift({
    id: newPayId,
    poId: po.id,
    supplier: po.supplier,
    method,
    amount: po.total,
    date: payDate,
    receiptIssued: true
  });
  
  showToast(`Transação ${newPayId} liquidada com sucesso via ${method}.`, "success");
  
  logAudit(
    `Pagamento Liquidado: ${newPayId} (${po.id})`,
    "Financeiro",
    "Financeiro",
    `Pago via ${method}`
  );
  
  document.getElementById("payment-form").reset();
  document.getElementById("pay-amount").value = "";
  
  renderAllTables();
  populatePODropdowns();
  updateBadgeCounts();
  switchPagamentosSubTab('report');
}

// Show printable payment receipt modal (RF13)
function showReceipt(payId) {
  const pay = state.payments.find(p => p.id === payId);
  if (!pay) return;
  
  document.getElementById("rec-id").innerText = pay.id;
  document.getElementById("rec-po").innerText = pay.poId;
  document.getElementById("rec-supplier").innerText = pay.supplier;
  document.getElementById("rec-datetime").innerText = `${pay.date} às 11:45`;
  document.getElementById("rec-method").innerText = pay.method;
  document.getElementById("rec-value").innerText = formatCurrency(pay.amount);
  
  openModal("receipt-modal");
}

function exportPaymentReport() {
  showToast("Exportando relatório...", "info");
  setTimeout(() => {
    showToast("Relatório de pagamentos exportado.", "success");
  }, 1000);
}

function exportAccountingStockReport() {
  showToast("Processando relatório contábil...", "info");
  setTimeout(() => {
    showToast("Relatório de estoque contábil exportado.", "success");
  }, 1000);
}

// Register Suppliers (RF10)
function handleRegisterSupplier(event) {
  event.preventDefault();
  
  const name = document.getElementById("supp-name").value;
  const cnpj = document.getElementById("supp-cnpj").value;
  const email = document.getElementById("supp-email").value;
  const phone = document.getElementById("supp-phone").value;
  
  state.suppliers.push({
    name, cnpj, email, phone, homologado: "Sim"
  });
  
  showToast(`Fornecedor ${name} cadastrado.`, "success");
  
  logAudit(
    `Fornecedor Cadastrado: ${name}`,
    "Cadastros",
    "Administrativo",
    "Cadastro Ativo"
  );
  
  document.getElementById("supplier-form").reset();
  renderAllTables();
  populatePODropdowns();
}

// Register Materials (RF11)
function handleRegisterProduct(event) {
  event.preventDefault();
  
  const name = document.getElementById("prod-name").value;
  const category = document.getElementById("prod-category").value;
  const minStock = parseInt(document.getElementById("prod-min").value);
  const initQty = parseInt(document.getElementById("prod-initial-qty").value);
  
  const nextIdCount = state.products.length + 1;
  const nextId = `PROD-${String(nextIdCount).padStart(3, '0')}`;
  const defaultBatch = `L-NEW-${Math.floor(Math.random() * 900) + 100}`;
  const nowStr = new Date().toISOString().split('T')[0];
  
  const newProduct = {
    id: nextId,
    name,
    category,
    batch: defaultBatch,
    qty: initQty,
    min: minStock,
    lastEntry: nowStr
  };
  
  state.products.push(newProduct);
  
  showToast(`Material ${name} adicionado ao catálogo.`, "success");
  
  logAudit(
    `Material Cadastrado: ${name}`,
    "Cadastros",
    "Estoque",
    "Sucesso"
  );
  
  document.getElementById("product-form").reset();
  renderAllTables();
  populateMaterialDropdowns();
  updateBadgeCounts();
  switchEstoqueSubTab('list');
}

// User Management (RF20)
function handleRegisterUser(event) {
  event.preventDefault();
  
  const name = document.getElementById("user-name").value;
  const login = document.getElementById("user-login").value;
  const role = document.getElementById("user-role").value;
  
  state.users.push({
    name, login, role, status: "Ativo"
  });
  
  showToast(`Usuário ${name} cadastrado como ${role}.`, "success");
  
  logAudit(
    `Usuário Criado: ${login}`,
    "Usuários",
    "Administrador",
    "Ativo"
  );
  
  document.getElementById("user-form").reset();
  renderAllTables();
}

// --- STATS BADGE SYNCING ---

function updateBadgeCounts() {
  document.getElementById("kpi-products").innerText = state.products.length;
  
  const critical = state.products.filter(p => p.qty < p.min).length;
  document.getElementById("kpi-low-stock").innerText = critical;
  const criticalKpi = document.getElementById("kpi-low-stock");
  if (critical > 0) {
    criticalKpi.style.color = "var(--color-danger)";
    criticalKpi.style.fontWeight = "bold";
  } else {
    criticalKpi.style.color = "inherit";
  }
  
  document.getElementById("kpi-pos").innerText = state.pos.filter(po => po.status !== "Encerrada").length;
  document.getElementById("kpi-rejected").innerText = state.rejectedDeliveries.length;
  
  const bellBadge = document.getElementById("notif-badge");
  if (critical > 0) {
    bellBadge.style.display = "inline-block";
  } else {
    bellBadge.style.display = "none";
  }
}

function showNotificationPanel() {
  const critical = state.products.filter(p => p.qty < p.min);
  if (critical.length === 0) {
    showToast("Sem alertas de estoque no momento.", "info");
    return;
  }
  
  critical.forEach(p => {
    showToast(`AVISO: Estoque baixo para ${p.name} (${p.qty}/${p.min}).`, "warning");
  });
}

// --- DRAW CHARTS (Chart.js API) ---

function drawCharts() {
  if (charts.requests) charts.requests.destroy();
  if (charts.forecast) charts.forecast.destroy();
  
  // Chart 1: Requests Atendidas vs Rejeitadas (RF17)
  const reqCtx = document.getElementById("chart-requests");
  if (reqCtx) {
    const approved = state.requests.filter(r => r.status === "Atendida").length;
    const rejected = state.requests.filter(r => r.status === "Rejeitada").length;
    
    charts.requests = new Chart(reqCtx, {
      type: 'doughnut',
      data: {
        labels: ['Atendidas', 'Rejeitadas'],
        datasets: [{
          data: [approved, rejected],
          backgroundColor: ['#0ca678', '#e03131'],
          borderWidth: 1,
          borderColor: '#1c1c1c'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#e0e0e0', font: { family: 'ui-monospace, monospace' } }
          }
        }
      }
    });
  }
  
  // Chart 2: Previsão de Consumo Próximos 7 Dias (RF19)
  const forecastCtx = document.getElementById("chart-forecast");
  if (forecastCtx) {
    const labels = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(now.getDate() + i);
      labels.push(`${d.getDate()}/${d.getMonth()+1}`);
    }
    
    const dataset = [22, 18, 30, 24, 15, 27, 20];
    
    charts.forecast = new Chart(forecastCtx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Insumos / Dia',
          data: dataset,
          borderColor: '#268bd2',
          backgroundColor: 'rgba(38, 139, 210, 0.05)',
          tension: 0.1,
          fill: true,
          borderWidth: 1.5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { color: '#333333' }, ticks: { color: '#e0e0e0', font: { family: 'ui-monospace, monospace' } } },
          y: { grid: { color: '#333333' }, ticks: { color: '#e0e0e0', font: { family: 'ui-monospace, monospace' } } }
        },
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }
}

// --- EVALUATION HELPER OVERLAY FUNCTIONS ---

function toggleRFList() {
  document.getElementById("rf-list-modal").classList.toggle("active");
}

function triggerRF(rfId) {
  const mapping = {
    "RF01": { tab: "solicitacoes", highlightId: "card-solicitacoes-form", msg: "Simule uma Solicitação. Preencha o solicitante, escolha o item e digite a quantidade." },
    "RF02": { tab: "estoque", subtab: "list", highlightId: "sub-panel-stock-list", msg: "Controle de estoque. Mostra os saldos e destaca críticos em vermelho." },
    "RF03": { tab: "estoque", subtab: "entry", highlightId: "sub-panel-stock-entry", msg: "Exige registrar o lote no formulário de recebimento físico." },
    "RF04": { tab: "ordens", highlightId: "card-ordens-list", msg: "Gera OC automática se o estoque baixar do limite. Faça uma solicitação maior que o estoque para testar." },
    "RF05": { tab: "entregas", subtab: "rejected", highlightId: "sub-panel-delivery-rejected", msg: "Histórico e registro de devoluções de cargas fornecedoras." },
    "RF06": { tab: "ordens", highlightId: "card-ordens-list", msg: "Tabela com status das ordens de compra emitidas." },
    "RF07": { tab: "estoque", subtab: "entry", highlightId: "sub-panel-stock-entry", msg: "Entrada de materiais associado a uma ordem de compra." },
    "RF08": { tab: "entregas", subtab: "status", highlightId: "sub-panel-delivery-status", msg: "Status de entrega e timeline de rastreamento." },
    "RF09": { tab: "relatorios", highlightId: "panel-relatorios", msg: "Relatórios de estoque valorizados para a contabilidade." },
    "RF10": { tab: "cadastros", subtab: "supplier", highlightId: "sub-panel-supplier-reg", msg: "Adicionar e listar fornecedores cadastrados." },
    "RF11": { tab: "cadastros", subtab: "product", highlightId: "sub-panel-product-reg", msg: "Adicionar novos produtos no catálogo de materiais." },
    "RF12": { tab: "pagamentos", subtab: "pay", highlightId: "sub-panel-pay-form", msg: "Liquidar faturas associando a forma de pagamento utilizada." },
    "RF13": { tab: "pagamentos", subtab: "report", highlightId: "sub-panel-pay-report", msg: "Clique em 'Comprovante' na tabela para ver o recibo impresso." },
    "RF14": { tab: "pagamentos", subtab: "report", highlightId: "sub-panel-pay-report", msg: "Planilha de consolidação de quitações a fornecedores." },
    "RF15": { tab: "ordens", highlightId: "po-search-container", msg: "Use a barra de busca rápida para filtrar ordens de compra." },
    "RF16": { tab: "estoque", subtab: "adjust", highlightId: "sub-panel-stock-adjust", msg: "Ajuste de saldo com justificativa e responsável obrigatórios." },
    "RF17": { tab: "relatorios", highlightId: "panel-relatorios", msg: "Proporção gráfica de solicitações atendidas vs rejeitadas." },
    "RF18": { tab: "dashboard", highlightId: "panel-dashboard", msg: "Histórico geral de auditoria e movimentações de inventário." },
    "RF19": { tab: "relatorios", highlightId: "panel-relatorios", msg: "Previsões dinâmicas de consumo de insumos para 7 dias." },
    "RF20": { tab: "usuarios", highlightId: "panel-usuarios", msg: "Gerenciamento e logins de operadores do sistema." }
  };
  
  const setup = mapping[rfId];
  if (!setup) return;
  
  toggleRFList();
  
  switchTab(setup.tab);
  
  if (setup.subtab) {
    if (setup.tab === "estoque") switchEstoqueSubTab(setup.subtab);
    if (setup.tab === "entregas") switchEntregasSubTab(setup.subtab);
    if (setup.tab === "pagamentos") switchPagamentosSubTab(setup.subtab);
    if (setup.tab === "cadastros") switchCadastrosSubTab(setup.subtab);
  }
  
  const element = document.getElementById(setup.highlightId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    element.style.transition = "outline 0.15s ease";
    element.style.outline = "2px solid var(--color-primary)";
    element.style.outlineOffset = "2px";
    
    setTimeout(() => {
      element.style.outline = "none";
    }, 4500);
  }
  
  showToast(`${rfId}: ${setup.msg}`, "info");
}

// --- KEYBOARD ACCESSIBILITY (Esc key to close modals) ---
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" || event.key === "Esc") {
    // Close RF list modal
    const rfModal = document.getElementById("rf-list-modal");
    if (rfModal && rfModal.classList.contains("active")) {
      rfModal.classList.remove("active");
      showToast("Navegador RFS ocultado.", "info");
    }
    
    // Close payment receipt modal
    const receiptModal = document.getElementById("receipt-modal");
    if (receiptModal && receiptModal.classList.contains("active")) {
      receiptModal.classList.remove("active");
    }
    
    // Close delivery timeline modal
    const deliveryModal = document.getElementById("delivery-modal");
    if (deliveryModal && deliveryModal.classList.contains("active")) {
      deliveryModal.classList.remove("active");
    }
  }
});

