/* =============================================
   SHREE SHEETAL GROUP – SMART ERP SYSTEM
   script.js – Complete Logic
   ============================================= */

// ============ DATA INIT ============
const DEFAULT_DATA = {
  users: [
    { id: 'u1', username: 'admin', password: 'admin123', name: 'Rajesh Sharma', role: 'manager', email: 'admin@ssg.com', phone: '9876543210', active: true,
      permissions: ['view_enquiry','add_enquiry','edit_enquiry','delete_enquiry','crm_reports','view_stock','add_material','inward_entry','outward_entry','approve_transactions','stock_reports','user_management','approval_delegation','backup_restore','activity_logs'] },
    { id: 'u2', username: 'crm1', password: 'crm123', name: 'Priya Verma', role: 'staff', email: 'crm1@ssg.com', phone: '9876543211', active: true,
      permissions: ['view_enquiry','add_enquiry','edit_enquiry','crm_reports'] },
    { id: 'u3', username: 'stock1', password: 'stock123', name: 'Amit Patel', role: 'staff', email: 'stock1@ssg.com', phone: '9876543212', active: true,
      permissions: ['view_stock','add_material','inward_entry','outward_entry','stock_reports'] },
    { id: 'u4', username: 'viewer1', password: 'view123', name: 'Sunita Gupta', role: 'viewer', email: 'viewer@ssg.com', phone: '9876543213', active: true,
      permissions: ['view_enquiry','view_stock'] }
  ],
  roles: [
    { id: 'manager', name: 'Manager', description: 'Super Admin – full access' },
    { id: 'staff', name: 'Staff', description: 'Regular staff with assigned permissions' },
    { id: 'viewer', name: 'Viewer', description: 'Read-only access' }
  ],
  enquiries: [
    { id: 'e1', date: '2025-01-10', name: 'Deepak Joshi', phone: '9898989898', email: 'deepak@email.com', source: 'Website', project: 'Sheetal Heights', unit: '2BHK', budget: '45-50L', stage: 'Site Visit Done', score: 'hot', assignedTo: 'u2', nextFollowUp: todayStr(1), notes: 'Very interested, wants ground floor', location: 'Bhopal', siteVisitDone: true, siteVisitDate: '2025-01-15', callHistory: [{date:'2025-01-10',note:'Initial call, interested',type:'call'},{date:'2025-01-12',note:'Sent brochure on WhatsApp',type:'whatsapp'}], converted: false, createdBy: 'u1', createdAt: '2025-01-10T10:00:00' },
    { id: 'e2', date: '2025-01-12', name: 'Kavita Singh', phone: '9797979797', email: 'kavita@email.com', source: 'Reference', project: 'Sheetal Park', unit: '3BHK', budget: '70-80L', stage: 'Negotiation', score: 'hot', assignedTo: 'u2', nextFollowUp: todayStr(0), notes: 'Final stage, needs approval from husband', location: 'Bhopal', siteVisitDone: true, siteVisitDate: '2025-01-14', callHistory: [], converted: false, createdBy: 'u2', createdAt: '2025-01-12T11:00:00' },
    { id: 'e3', date: '2025-01-08', name: 'Rahul Tiwari', phone: '9696969696', email: '', source: 'Walk-in', project: 'Sheetal Heights', unit: '1BHK', budget: '25-30L', stage: 'Enquiry', score: 'cold', assignedTo: 'u2', nextFollowUp: todayStr(-2), notes: 'Just exploring options', location: 'Indore', siteVisitDone: false, siteVisitDate: '', callHistory: [], converted: false, createdBy: 'u2', createdAt: '2025-01-08T09:00:00' }
  ],
  projects: [
    { id: 'p1', name: 'Sheetal Heights', location: 'Bhopal', units: '2BHK,3BHK', status: 'ongoing' },
    { id: 'p2', name: 'Sheetal Park', location: 'Bhopal', units: '1BHK,2BHK,3BHK', status: 'ongoing' },
    { id: 'p3', name: 'Sheetal Residency', location: 'Indore', units: '2BHK', status: 'upcoming' }
  ],
  sites: [
    { id: 's1', name: 'Sheetal Heights Site', location: 'Bhopal', houses: 120 },
    { id: 's2', name: 'Sheetal Park Site', location: 'Bhopal', houses: 80 }
  ],
  materials: [
    { id: 'm1', name: 'Cement (50kg Bag)', unit: 'Bags', minStock: 100, category: 'Civil' },
    { id: 'm2', name: 'Steel TMT Bar (12mm)', unit: 'KG', minStock: 500, category: 'Civil' },
    { id: 'm3', name: 'Red Brick', unit: 'Nos', minStock: 1000, category: 'Civil' },
    { id: 'm4', name: 'Sand (Cubic Ft)', unit: 'CFT', minStock: 200, category: 'Civil' },
    { id: 'm5', name: 'Paint (Interior)', unit: 'Ltr', minStock: 50, category: 'Finishing' },
    { id: 'm6', name: 'Tiles (600x600)', unit: 'Sqft', minStock: 200, category: 'Finishing' }
  ],
  stock: [
    { materialId: 'm1', siteId: 's1', qty: 350 },
    { materialId: 'm2', siteId: 's1', qty: 1200 },
    { materialId: 'm3', siteId: 's1', qty: 5000 },
    { materialId: 'm4', siteId: 's1', qty: 600 },
    { materialId: 'm5', siteId: 's1', qty: 80 },
    { materialId: 'm6', siteId: 's1', qty: 450 },
    { materialId: 'm1', siteId: 's2', qty: 80 },
    { materialId: 'm2', siteId: 's2', qty: 300 },
    { materialId: 'm3', siteId: 's2', qty: 2000 }
  ],
  transactions: [
    { id: 't1', type: 'inward', materialId: 'm1', siteId: 's1', qty: 100, date: '2025-01-10', vendor: 'Ramesh Cement Store', rate: 380, houseNo: '', stage: '', contractorId: '', notes: 'Regular supply', status: 'approved', createdBy: 'u3', approvedBy: 'u1', createdAt: '2025-01-10T09:00:00' },
    { id: 't2', type: 'outward', materialId: 'm1', siteId: 's1', qty: 20, date: '2025-01-12', vendor: '', rate: 0, houseNo: 'H-12', stage: 'Foundation', contractorId: 'c1', notes: '', status: 'approved', createdBy: 'u3', approvedBy: 'u1', createdAt: '2025-01-12T10:00:00' },
    { id: 't3', type: 'inward', materialId: 'm2', siteId: 's1', qty: 500, date: '2025-01-13', vendor: 'Steel Plus Co.', rate: 72, houseNo: '', stage: '', contractorId: '', notes: '', status: 'pending', createdBy: 'u3', approvedBy: '', createdAt: '2025-01-13T11:00:00' }
  ],
  contractors: [
    { id: 'c1', name: 'Suresh Construction', phone: '9111111111', specialty: 'Civil', siteId: 's1' },
    { id: 'c2', name: 'Mohan Plumbing', phone: '9222222222', specialty: 'Plumbing', siteId: 's1' },
    { id: 'c3', name: 'Ramesh Electrical', phone: '9333333333', specialty: 'Electrical', siteId: 's2' }
  ],
  vendors: [
    { id: 'v1', name: 'Ramesh Cement Store', phone: '9444444444', materials: 'Cement, Sand' },
    { id: 'v2', name: 'Steel Plus Co.', phone: '9555555555', materials: 'Steel, Rods' },
    { id: 'v3', name: 'Color World', phone: '9666666666', materials: 'Paint, Waterproofing' }
  ],
  approvalDelegations: [],
  logs: [
    { id: 'l1', action: 'User Login', module: 'Auth', detail: 'admin logged in', userId: 'u1', timestamp: new Date().toISOString() }
  ]
};

function todayStr(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
}

// ============ STORAGE ============
function getData(key) {
  try { return JSON.parse(localStorage.getItem('ssg_' + key)) || null; } catch { return null; }
}
function setData(key, val) {
  localStorage.setItem('ssg_' + key, JSON.stringify(val));
}
function initData() {
  const keys = ['users','roles','enquiries','projects','sites','materials','stock','transactions','contractors','vendors','approvalDelegations','logs'];
  keys.forEach(k => {
    if (!getData(k)) setData(k, DEFAULT_DATA[k] || []);
  });
}

// ============ GETTERS ============
const DB = {
  get: (k) => getData(k) || [],
  set: (k, v) => setData(k, v),
  push: (k, item) => { const arr = DB.get(k); arr.push(item); DB.set(k, arr); },
  update: (k, id, data) => {
    const arr = DB.get(k);
    const idx = arr.findIndex(x => x.id === id);
    if (idx >= 0) { arr[idx] = { ...arr[idx], ...data }; DB.set(k, arr); return true; }
    return false;
  },
  remove: (k, id) => { const arr = DB.get(k).filter(x => x.id !== id); DB.set(k, arr); },
  find: (k, id) => DB.get(k).find(x => x.id === id),
  nextId: (k, prefix) => {
    const arr = DB.get(k);
    const nums = arr.map(x => parseInt(x.id.replace(prefix,''))).filter(n => !isNaN(n));
    return prefix + (nums.length ? Math.max(...nums) + 1 : 1);
  }
};

// ============ AUTH ============
let currentUser = null;

function doLogin() {
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value.trim();
  const users = DB.get('users');
  const user = users.find(x => x.username === u && x.password === p && x.active);
  if (!user) {
    document.getElementById('loginError').textContent = '❌ Invalid username or password';
    return;
  }
  currentUser = user;
  sessionStorage.setItem('ssg_session', user.id);
  addLog('User Login', 'Auth', `${user.name} logged in`, user.id);
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  initApp();
}

function doLogout() {
  showConfirm('Logout', 'Are you sure you want to logout?', () => {
    sessionStorage.removeItem('ssg_session');
    currentUser = null;
    document.getElementById('mainApp').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
    document.getElementById('loginError').textContent = '';
  });
}

function hasPerm(perm) {
  if (!currentUser) return false;
  if (currentUser.role === 'manager') return true;
  return (currentUser.permissions || []).includes(perm);
}

function checkPerm(perm) {
  if (!hasPerm(perm)) {
    showToast('Access Denied – You do not have permission for this action', 'error');
    return false;
  }
  return true;
}

// ============ LOGS ============
function addLog(action, module, detail, userId) {
  const log = {
    id: 'l' + Date.now(),
    action, module, detail,
    userId: userId || (currentUser ? currentUser.id : 'system'),
    timestamp: new Date().toISOString()
  };
  const logs = DB.get('logs');
  logs.unshift(log);
  if (logs.length > 500) logs.pop();
  DB.set('logs', logs);
}

// ============ APP INIT ============
function initApp() {
  buildSidebar();
  updateSidebarUser();
  updateNotifBadge();
  navigateTo('dashboard');
  document.getElementById('loginUser').addEventListener('keydown', e => { if(e.key==='Enter') doLogin(); });
  document.getElementById('loginPass').addEventListener('keydown', e => { if(e.key==='Enter') doLogin(); });
}

function updateSidebarUser() {
  if (!currentUser) return;
  document.getElementById('sidebarName').textContent = currentUser.name;
  document.getElementById('sidebarRole').textContent = currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
  document.getElementById('sidebarAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
}

// ============ SIDEBAR BUILD ============
const NAV_ITEMS = [
  { section: 'Main' },
  { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt', perm: null },
  { section: 'CRM' },
  { id: 'crm_enquiries', label: 'Enquiries', icon: 'fas fa-address-book', perm: 'view_enquiry' },
  { id: 'crm_calendar', label: 'Follow-up Calendar', icon: 'fas fa-calendar-alt', perm: 'view_enquiry' },
  { id: 'crm_tasks', label: 'Daily Tasks', icon: 'fas fa-tasks', perm: 'view_enquiry' },
  { id: 'crm_projects', label: 'Projects', icon: 'fas fa-project-diagram', perm: 'view_enquiry' },
  { id: 'crm_reports', label: 'CRM Reports', icon: 'fas fa-chart-bar', perm: 'crm_reports' },
  { section: 'Stock' },
  { id: 'stock_dashboard', label: 'Stock Dashboard', icon: 'fas fa-warehouse', perm: 'view_stock' },
  { id: 'stock_materials', label: 'Materials', icon: 'fas fa-cubes', perm: 'view_stock' },
  { id: 'stock_transactions', label: 'Transactions', icon: 'fas fa-exchange-alt', perm: 'view_stock' },
  { id: 'stock_approvals', label: 'Approvals', icon: 'fas fa-check-circle', perm: 'view_stock' },
  { id: 'stock_vendors', label: 'Vendors', icon: 'fas fa-truck', perm: 'view_stock' },
  { id: 'stock_contractors', label: 'Contractors', icon: 'fas fa-hard-hat', perm: 'view_stock' },
  { id: 'stock_ledger', label: 'Ledger / Reports', icon: 'fas fa-book', perm: 'stock_reports' },
  { section: 'Admin' },
  { id: 'admin_users', label: 'User Management', icon: 'fas fa-users-cog', perm: 'user_management' },
  { id: 'admin_roles', label: 'Roles & Permissions', icon: 'fas fa-shield-alt', perm: 'user_management' },
  { id: 'admin_delegation', label: 'Approval Delegation', icon: 'fas fa-user-check', perm: 'approval_delegation' },
  { id: 'admin_logs', label: 'Activity Logs', icon: 'fas fa-history', perm: 'activity_logs' },
  { id: 'admin_backup', label: 'Backup & Restore', icon: 'fas fa-database', perm: 'backup_restore' }
];

function buildSidebar() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = '';
  NAV_ITEMS.forEach(item => {
    if (item.section) {
      const div = document.createElement('div');
      div.className = 'nav-section-title';
      div.textContent = item.section;
      nav.appendChild(div);
      return;
    }
    if (item.perm && !hasPerm(item.perm)) return;
    const btn = document.createElement('button');
    btn.className = 'nav-item';
    btn.dataset.page = item.id;
    btn.innerHTML = `<i class="${item.icon}"></i><span>${item.label}</span>`;
    btn.onclick = () => navigateTo(item.id);
    nav.appendChild(btn);
  });
}

function navigateTo(pageId) {
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const activeBtn = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  const pageNames = { dashboard:'Dashboard', crm_enquiries:'Enquiries', crm_calendar:'Follow-up Calendar', crm_tasks:'Daily Tasks', crm_projects:'Projects', crm_reports:'CRM Reports', stock_dashboard:'Stock Dashboard', stock_materials:'Materials', stock_transactions:'Transactions', stock_approvals:'Approvals', stock_vendors:'Vendors', stock_contractors:'Contractors', stock_ledger:'Ledger & Reports', admin_users:'User Management', admin_roles:'Roles & Permissions', admin_delegation:'Approval Delegation', admin_logs:'Activity Logs', admin_backup:'Backup & Restore' };
  document.getElementById('topbarTitle').textContent = pageNames[pageId] || 'Dashboard';
  const pc = document.getElementById('pageContent');
  pc.innerHTML = '';
  const pages = { dashboard: renderDashboard, crm_enquiries: renderEnquiries, crm_calendar: renderCalendar, crm_tasks: renderTasks, crm_projects: renderProjects, crm_reports: renderCRMReports, stock_dashboard: renderStockDashboard, stock_materials: renderMaterials, stock_transactions: renderTransactions, stock_approvals: renderApprovals, stock_vendors: renderVendors, stock_contractors: renderContractors, stock_ledger: renderLedger, admin_users: renderUsers, admin_roles: renderRoles, admin_delegation: renderDelegation, admin_logs: renderLogs, admin_backup: renderBackup };
  if (pages[pageId]) pages[pageId]();
  else pc.innerHTML = '<div class="empty-state"><i class="fas fa-hard-hat"></i><p>Coming soon</p></div>';
  // Mobile: close sidebar
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('mobile-open');
  }
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  if (window.innerWidth <= 768) {
    sb.classList.toggle('mobile-open');
  } else {
    sb.classList.toggle('collapsed');
  }
}

// ============ DASHBOARD ============
function renderDashboard() {
  const enquiries = DB.get('enquiries');
  const transactions = DB.get('transactions');
  const stock = DB.get('stock');
  const materials = DB.get('materials');
  const today = todayStr();

  const totalEnquiries = enquiries.length;
  const hot = enquiries.filter(e => e.score === 'hot').length;
  const todayFollowups = enquiries.filter(e => e.nextFollowUp === today && !e.converted).length;
  const overdue = enquiries.filter(e => e.nextFollowUp && e.nextFollowUp < today && !e.converted).length;
  const converted = enquiries.filter(e => e.converted).length;
  const pending = transactions.filter(t => t.status === 'pending').length;

  // low stock
  let lowStockCount = 0;
  materials.forEach(mat => {
    const siteStocks = stock.filter(s => s.materialId === mat.id);
    const total = siteStocks.reduce((a, b) => a + (b.qty || 0), 0);
    if (total <= mat.minStock) lowStockCount++;
  });

  const html = `
  <div class="stat-grid">
    <div class="stat-card orange">
      <div class="stat-icon"><i class="fas fa-address-book"></i></div>
      <div><div class="stat-value">${totalEnquiries}</div><div class="stat-label">Total Enquiries</div></div>
    </div>
    <div class="stat-card red">
      <div class="stat-icon"><i class="fas fa-fire"></i></div>
      <div><div class="stat-value">${hot}</div><div class="stat-label">Hot Leads</div></div>
    </div>
    <div class="stat-card yellow">
      <div class="stat-icon"><i class="fas fa-bell"></i></div>
      <div><div class="stat-value">${todayFollowups}</div><div class="stat-label">Today's Follow-ups</div></div>
    </div>
    <div class="stat-card red">
      <div class="stat-icon"><i class="fas fa-clock"></i></div>
      <div><div class="stat-value">${overdue}</div><div class="stat-label">Overdue Follow-ups</div></div>
    </div>
    <div class="stat-card green">
      <div class="stat-icon"><i class="fas fa-check-circle"></i></div>
      <div><div class="stat-value">${converted}</div><div class="stat-label">Conversions</div></div>
    </div>
    <div class="stat-card yellow">
      <div class="stat-icon"><i class="fas fa-hourglass-half"></i></div>
      <div><div class="stat-value">${pending}</div><div class="stat-label">Pending Approvals</div></div>
    </div>
    <div class="stat-card red">
      <div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div>
      <div><div class="stat-value">${lowStockCount}</div><div class="stat-label">Low Stock Alerts</div></div>
    </div>
    <div class="stat-card blue">
      <div class="stat-icon"><i class="fas fa-users"></i></div>
      <div><div class="stat-value">${DB.get('users').filter(u=>u.active).length}</div><div class="stat-label">Active Users</div></div>
    </div>
  </div>

  <div class="dash-grid">
    <div class="card">
      <div class="card-header"><div class="card-title"><i class="fas fa-fire"></i> Overdue Follow-ups</div></div>
      ${renderOverdueFollowups(enquiries, today)}
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title"><i class="fas fa-warehouse"></i> Low Stock Alert</div></div>
      ${renderLowStockWidget(materials, stock)}
    </div>
  </div>

  <div class="dash-grid">
    <div class="card">
      <div class="card-header"><div class="card-title"><i class="fas fa-chart-pie"></i> Lead Score Distribution</div></div>
      ${renderLeadChart(enquiries)}
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title"><i class="fas fa-hourglass-half"></i> Pending Approvals</div></div>
      ${renderPendingWidget(transactions)}
    </div>
  </div>`;
  document.getElementById('pageContent').innerHTML = html;
  updateNotifBadge();
}

function renderOverdueFollowups(enquiries, today) {
  const items = enquiries.filter(e => e.nextFollowUp && e.nextFollowUp < today && !e.converted).slice(0,5);
  if (!items.length) return '<div class="empty-state"><i class="fas fa-check"></i><p>No overdue follow-ups</p></div>';
  return items.map(e => `
    <div class="info-box" style="cursor:pointer" onclick="navigateTo('crm_enquiries')">
      <div>
        <div style="font-weight:600;font-size:0.9rem">${e.name}</div>
        <div style="font-size:0.78rem;color:var(--text3)">${e.project} | ${e.phone}</div>
      </div>
      <div style="text-align:right">
        <span class="badge badge-hot">${e.score.toUpperCase()}</span>
        <div style="font-size:0.75rem;color:var(--danger);margin-top:3px">${e.nextFollowUp}</div>
      </div>
    </div>`).join('');
}

function renderLowStockWidget(materials, stock) {
  const low = [];
  materials.forEach(mat => {
    const total = stock.filter(s => s.materialId === mat.id).reduce((a,b) => a+(b.qty||0), 0);
    if (total <= mat.minStock) low.push({ mat, total });
  });
  if (!low.length) return '<div class="empty-state"><i class="fas fa-check"></i><p>All stock levels normal</p></div>';
  return low.slice(0,5).map(({mat, total}) => `
    <div class="info-box">
      <div><div style="font-weight:600;font-size:0.88rem">${mat.name}</div>
      <div style="font-size:0.75rem;color:var(--text3)">Min: ${mat.minStock} ${mat.unit}</div></div>
      <span class="badge badge-low"><i class="fas fa-exclamation"></i> ${total} ${mat.unit}</span>
    </div>`).join('');
}

function renderLeadChart(enquiries) {
  const hot = enquiries.filter(e=>e.score==='hot').length;
  const warm = enquiries.filter(e=>e.score==='warm').length;
  const cold = enquiries.filter(e=>e.score==='cold').length;
  const total = enquiries.length || 1;
  return `
    <div style="margin-top:0.5rem">
      <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span class="lead-hot">🔥 Hot</span><strong>${hot}</strong></div>
      <div class="progress-bar" style="margin-bottom:1rem"><div class="progress-fill red" style="width:${(hot/total*100).toFixed(1)}%"></div></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span class="lead-warm">🌡️ Warm</span><strong>${warm}</strong></div>
      <div class="progress-bar" style="margin-bottom:1rem"><div class="progress-fill orange" style="width:${(warm/total*100).toFixed(1)}%"></div></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span class="lead-cold">❄️ Cold</span><strong>${cold}</strong></div>
      <div class="progress-bar"><div class="progress-fill blue" style="width:${(cold/total*100).toFixed(1)}%"></div></div>
    </div>`;
}

function renderPendingWidget(transactions) {
  const items = transactions.filter(t=>t.status==='pending').slice(0,5);
  if (!items.length) return '<div class="empty-state"><i class="fas fa-check"></i><p>No pending approvals</p></div>';
  return items.map(t => {
    const mat = DB.find('materials', t.materialId);
    const site = DB.find('sites', t.siteId);
    return `<div class="info-box" style="cursor:pointer" onclick="navigateTo('stock_approvals')">
      <div><div style="font-weight:600;font-size:0.88rem">${mat ? mat.name : 'N/A'}</div>
      <div style="font-size:0.75rem;color:var(--text3)">${site ? site.name : ''} | ${t.type.toUpperCase()}</div></div>
      <span class="badge badge-pending">Pending</span>
    </div>`;
  }).join('');
}

// ============ NOTIFICATIONS ============
function getNotifications() {
  const notifs = [];
  const enquiries = DB.get('enquiries');
  const today = todayStr();
  enquiries.filter(e => e.nextFollowUp && e.nextFollowUp < today && !e.converted).forEach(e => {
    notifs.push({ type:'danger', title:'Overdue Follow-up', msg:`${e.name} – ${e.project}`, time: e.nextFollowUp });
  });
  enquiries.filter(e => e.nextFollowUp === today && !e.converted).forEach(e => {
    notifs.push({ type:'warning', title:"Today's Follow-up", msg:`${e.name} – ${e.phone}`, time: 'Today' });
  });
  const transactions = DB.get('transactions');
  transactions.filter(t => t.status === 'pending').forEach(t => {
    const mat = DB.find('materials', t.materialId);
    notifs.push({ type:'warning', title:'Pending Approval', msg:`${mat ? mat.name : ''} – ${t.type}`, time: t.date });
  });
  const stock = DB.get('stock');
  const materials = DB.get('materials');
  materials.forEach(mat => {
    const total = stock.filter(s => s.materialId === mat.id).reduce((a,b)=>a+(b.qty||0),0);
    if (total <= mat.minStock) notifs.push({ type:'danger', title:'Low Stock', msg:`${mat.name}: ${total} ${mat.unit}`, time: 'Now' });
  });
  return notifs;
}

function updateNotifBadge() {
  const notifs = getNotifications();
  const badge = document.getElementById('notifBadge');
  badge.textContent = notifs.length;
  badge.style.display = notifs.length ? 'flex' : 'none';
}

function showNotifications() {
  const panel = document.getElementById('notifPanel');
  panel.classList.toggle('hidden');
  const list = document.getElementById('notifList');
  const notifs = getNotifications();
  if (!notifs.length) { list.innerHTML = '<div style="padding:1rem;text-align:center;color:var(--text3);font-size:0.85rem">No new notifications</div>'; return; }
  list.innerHTML = notifs.map(n => `<div class="notif-item ${n.type}"><div class="notif-title">${n.title}</div><div class="notif-msg">${n.msg}</div><div class="notif-time">${n.time}</div></div>`).join('');
}

// ============ CRM ENQUIRIES ============
function renderEnquiries() {
  if (!checkPerm('view_enquiry')) { document.getElementById('pageContent').innerHTML = '<div class="empty-state"><i class="fas fa-lock"></i><p>Access Denied</p></div>'; return; }
  const users = DB.get('users');
  const projects = DB.get('projects');
  document.getElementById('pageContent').innerHTML = `
  <div class="page-header">
    <div class="page-title"><i class="fas fa-address-book"></i> Enquiry Management</div>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
      ${hasPerm('add_enquiry') ? '<button class="btn btn-primary" onclick="openEnquiryForm()"><i class="fas fa-plus"></i> New Enquiry</button>' : ''}
      <button class="btn btn-secondary" onclick="exportEnquiriesCSV()"><i class="fas fa-file-csv"></i> Export CSV</button>
    </div>
  </div>
  <div class="card" style="margin-bottom:1.2rem">
    <div class="filters-bar">
      <div class="form-group search-box" style="flex:2;min-width:200px">
        <label>Search</label>
        <i class="fas fa-search"></i>
        <input type="text" id="enqSearch" placeholder="Name, phone, project..." oninput="filterEnquiries()">
      </div>
      <div class="form-group">
        <label>Lead Score</label>
        <select id="enqScore" onchange="filterEnquiries()">
          <option value="">All</option><option>hot</option><option>warm</option><option>cold</option>
        </select>
      </div>
      <div class="form-group">
        <label>Stage</label>
        <select id="enqStage" onchange="filterEnquiries()">
          <option value="">All</option>
          <option>Enquiry</option><option>Site Visit Scheduled</option><option>Site Visit Done</option><option>Negotiation</option><option>Booking Done</option>
        </select>
      </div>
      <div class="form-group">
        <label>Project</label>
        <select id="enqProject" onchange="filterEnquiries()">
          <option value="">All</option>
          ${projects.map(p=>`<option>${p.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Assigned To</label>
        <select id="enqAssigned" onchange="filterEnquiries()">
          <option value="">All</option>
          ${users.map(u=>`<option value="${u.id}">${u.name}</option>`).join('')}
        </select>
      </div>
    </div>
  </div>
  <div class="card">
    <div class="table-container" id="enquiryTable">
      Loading...
    </div>
  </div>`;
  renderEnquiryTable(DB.get('enquiries'));
}

function filterEnquiries() {
  const search = document.getElementById('enqSearch')?.value.toLowerCase() || '';
  const score = document.getElementById('enqScore')?.value || '';
  const stage = document.getElementById('enqStage')?.value || '';
  const project = document.getElementById('enqProject')?.value || '';
  const assigned = document.getElementById('enqAssigned')?.value || '';
  let data = DB.get('enquiries');
  if (search) data = data.filter(e => e.name.toLowerCase().includes(search) || e.phone.includes(search) || (e.project||'').toLowerCase().includes(search) || (e.email||'').toLowerCase().includes(search));
  if (score) data = data.filter(e => e.score === score);
  if (stage) data = data.filter(e => e.stage === stage);
  if (project) data = data.filter(e => e.project === project);
  if (assigned) data = data.filter(e => e.assignedTo === assigned);
  renderEnquiryTable(data);
}

function renderEnquiryTable(data) {
  const users = DB.get('users');
  const today = todayStr();
  const container = document.getElementById('enquiryTable');
  if (!container) return;
  if (!data.length) { container.innerHTML = '<div class="empty-state"><i class="fas fa-address-book"></i><p>No enquiries found</p></div>'; return; }
  container.innerHTML = `<table>
    <thead><tr>
      <th>#</th><th>Date</th><th>Name</th><th>Phone</th><th>Project</th><th>Unit</th><th>Score</th><th>Stage</th><th>Follow-up</th><th>Assigned</th><th>Actions</th>
    </tr></thead>
    <tbody>
    ${data.map((e,i) => {
      const overdue = e.nextFollowUp && e.nextFollowUp < today && !e.converted;
      const todayFu = e.nextFollowUp === today && !e.converted;
      const user = users.find(u=>u.id===e.assignedTo);
      return `<tr class="${overdue ? 'overdue' : ''}">
        <td>${i+1}</td>
        <td>${e.date}</td>
        <td><strong>${e.name}</strong>${e.converted ? ' <span class="badge badge-booked">Booked</span>' : ''}</td>
        <td>
          <a href="tel:${e.phone}" class="btn btn-sm btn-call" style="padding:3px 8px;font-size:0.75rem"><i class="fas fa-phone"></i></a>
          <a href="https://wa.me/91${e.phone}?text=Hello%20${encodeURIComponent(e.name)}%2C%20this%20is%20regarding%20${encodeURIComponent(e.project||'')}." target="_blank" class="btn btn-sm btn-whatsapp" style="padding:3px 8px;font-size:0.75rem"><i class="fab fa-whatsapp"></i></a>
          ${e.phone}
        </td>
        <td>${e.project || '-'}</td>
        <td>${e.unit || '-'}</td>
        <td><span class="badge badge-${e.score}">${e.score.toUpperCase()}</span></td>
        <td>${e.stage || '-'}</td>
        <td style="color:${overdue?'var(--danger)':todayFu?'var(--warning)':'inherit'}">${e.nextFollowUp||'-'}${overdue?' <i class="fas fa-exclamation-circle" style="color:var(--danger)"></i>':''}</td>
        <td>${user ? user.name : '-'}</td>
        <td>
          <div class="td-actions">
            <button class="btn-icon-sm" onclick="viewEnquiry('${e.id}')" title="View"><i class="fas fa-eye"></i></button>
            ${hasPerm('edit_enquiry') ? `<button class="btn-icon-sm" onclick="openEnquiryForm('${e.id}')" title="Edit"><i class="fas fa-edit"></i></button>` : ''}
            ${hasPerm('edit_enquiry') ? `<button class="btn-icon-sm" onclick="addFollowUp('${e.id}')" title="Add Follow-up"><i class="fas fa-phone-alt"></i></button>` : ''}
            ${hasPerm('delete_enquiry') ? `<button class="btn-icon-sm" style="color:var(--danger)" onclick="deleteEnquiry('${e.id}')" title="Delete"><i class="fas fa-trash"></i></button>` : ''}
          </div>
        </td>
      </tr>`;
    }).join('')}
    </tbody>
  </table>`;
}

function openEnquiryForm(id = null) {
  if (!checkPerm(id ? 'edit_enquiry' : 'add_enquiry')) return;
  const e = id ? DB.find('enquiries', id) : {};
  const users = DB.get('users');
  const projects = DB.get('projects');
  const sources = ['Website','Reference','Walk-in','Phone Call','Newspaper Ad','Hoarding','Social Media','Builder Meet','Other'];
  const stages = ['Enquiry','Site Visit Scheduled','Site Visit Done','Negotiation','Booking Done'];
  openModal(id ? 'Edit Enquiry' : 'New Enquiry', `
    <div class="form-grid form-grid-2">
      <div class="form-group"><label>Name <span class="required-star">*</span></label><input type="text" id="ef_name" value="${e.name||''}"></div>
      <div class="form-group"><label>Phone <span class="required-star">*</span></label><input type="tel" id="ef_phone" value="${e.phone||''}" maxlength="10"></div>
      <div class="form-group"><label>Email</label><input type="email" id="ef_email" value="${e.email||''}"></div>
      <div class="form-group"><label>Date</label><input type="date" id="ef_date" value="${e.date||todayStr()}"></div>
      <div class="form-group"><label>Source</label><select id="ef_source">${sources.map(s=>`<option ${e.source===s?'selected':''}>${s}</option>`).join('')}</select></div>
      <div class="form-group"><label>Project</label><select id="ef_project"><option value="">-- Select --</option>${projects.map(p=>`<option ${e.project===p.name?'selected':''}>${p.name}</option>`).join('')}</select></div>
      <div class="form-group"><label>Unit Type</label><input type="text" id="ef_unit" value="${e.unit||''}" placeholder="2BHK, 3BHK..."></div>
      <div class="form-group"><label>Budget</label><input type="text" id="ef_budget" value="${e.budget||''}" placeholder="e.g. 45-50L"></div>
      <div class="form-group"><label>Lead Score</label><select id="ef_score"><option ${e.score==='hot'?'selected':''} value="hot">🔥 Hot</option><option ${e.score==='warm'?'selected':''} value="warm">🌡️ Warm</option><option ${(!e.score||e.score==='cold')?'selected':''} value="cold">❄️ Cold</option></select></div>
      <div class="form-group"><label>Stage</label><select id="ef_stage">${stages.map(s=>`<option ${e.stage===s?'selected':''}>${s}</option>`).join('')}</select></div>
      <div class="form-group"><label>Assigned To</label><select id="ef_assigned"><option value="">-- Assign --</option>${users.map(u=>`<option value="${u.id}" ${e.assignedTo===u.id?'selected':''}>${u.name}</option>`).join('')}</select></div>
      <div class="form-group"><label>Location</label><input type="text" id="ef_location" value="${e.location||''}"></div>
      <div class="form-group"><label>Next Follow-up Date</label><input type="date" id="ef_followup" value="${e.nextFollowUp||''}"></div>
      <div class="form-group"><label>Site Visit Done?</label><select id="ef_sitevisit"><option value="false" ${!e.siteVisitDone?'selected':''}>No</option><option value="true" ${e.siteVisitDone?'selected':''}>Yes</option></select></div>
      <div class="form-group"><label>Site Visit Date</label><input type="date" id="ef_svdate" value="${e.siteVisitDate||''}"></div>
      <div class="form-group"><label>Booked / Converted?</label><select id="ef_converted"><option value="false" ${!e.converted?'selected':''}>No</option><option value="true" ${e.converted?'selected':''}>Yes – Booking Done</option></select></div>
      <div class="form-group form-col-full"><label>Notes / Remarks</label><textarea id="ef_notes">${e.notes||''}</textarea></div>
    </div>
  `, [
    { label: id ? 'Save Changes' : 'Add Enquiry', cls: 'btn-primary', action: () => saveEnquiry(id) },
    { label: 'Cancel', cls: 'btn-secondary', action: closeModal }
  ], 'modal-lg');
}

function saveEnquiry(id) {
  const name = document.getElementById('ef_name').value.trim();
  const phone = document.getElementById('ef_phone').value.trim();
  if (!name || !phone) { showToast('Name and Phone are required', 'error'); return; }
  if (!/^\d{10}$/.test(phone)) { showToast('Enter valid 10-digit mobile number', 'error'); return; }
  const data = {
    name, phone,
    email: document.getElementById('ef_email').value.trim(),
    date: document.getElementById('ef_date').value,
    source: document.getElementById('ef_source').value,
    project: document.getElementById('ef_project').value,
    unit: document.getElementById('ef_unit').value.trim(),
    budget: document.getElementById('ef_budget').value.trim(),
    score: document.getElementById('ef_score').value,
    stage: document.getElementById('ef_stage').value,
    assignedTo: document.getElementById('ef_assigned').value,
    location: document.getElementById('ef_location').value.trim(),
    nextFollowUp: document.getElementById('ef_followup').value,
    siteVisitDone: document.getElementById('ef_sitevisit').value === 'true',
    siteVisitDate: document.getElementById('ef_svdate').value,
    converted: document.getElementById('ef_converted').value === 'true',
    notes: document.getElementById('ef_notes').value.trim()
  };
  if (id) {
    DB.update('enquiries', id, data);
    addLog('Edit Enquiry', 'CRM', `Updated enquiry: ${name}`);
    showToast('Enquiry updated successfully', 'success');
  } else {
    const newE = { ...data, id: DB.nextId('enquiries','e'), callHistory: [], createdBy: currentUser.id, createdAt: new Date().toISOString() };
    DB.push('enquiries', newE);
    addLog('Add Enquiry', 'CRM', `New enquiry: ${name}`);
    showToast('Enquiry added successfully', 'success');
  }
  closeModal();
  renderEnquiries();
}

function deleteEnquiry(id) {
  if (!checkPerm('delete_enquiry')) return;
  const e = DB.find('enquiries', id);
  showConfirm('Delete Enquiry', `Delete enquiry for "${e.name}"? This cannot be undone.`, () => {
    DB.remove('enquiries', id);
    addLog('Delete Enquiry', 'CRM', `Deleted enquiry: ${e.name}`);
    showToast('Enquiry deleted', 'success');
    renderEnquiries();
  });
}

function viewEnquiry(id) {
  const e = DB.find('enquiries', id);
  if (!e) return;
  const user = DB.find('users', e.assignedTo);
  openModal(`Enquiry – ${e.name}`, `
    <div class="form-grid form-grid-2" style="margin-bottom:1rem">
      <div><label>Name</label><div class="info-box"><div class="info-val">${e.name}</div></div></div>
      <div><label>Phone</label><div class="info-box"><div class="info-val">${e.phone}</div></div></div>
      <div><label>Project</label><div class="info-box"><div class="info-val">${e.project||'-'}</div></div></div>
      <div><label>Score</label><div class="info-box"><span class="badge badge-${e.score}">${e.score.toUpperCase()}</span></div></div>
      <div><label>Stage</label><div class="info-box"><div class="info-val">${e.stage||'-'}</div></div></div>
      <div><label>Budget</label><div class="info-box"><div class="info-val">${e.budget||'-'}</div></div></div>
      <div><label>Next Follow-up</label><div class="info-box"><div class="info-val">${e.nextFollowUp||'-'}</div></div></div>
      <div><label>Assigned To</label><div class="info-box"><div class="info-val">${user?user.name:'-'}</div></div></div>
    </div>
    <div style="margin-bottom:0.75rem"><label>Notes</label><div class="info-box">${e.notes||'—'}</div></div>
    <div><label>Call / Follow-up History</label>
    ${e.callHistory && e.callHistory.length ? `<table><thead><tr><th>Date</th><th>Type</th><th>Note</th></tr></thead><tbody>${e.callHistory.map(h=>`<tr><td>${h.date}</td><td>${h.type}</td><td>${h.note}</td></tr>`).join('')}</tbody></table>` : '<div class="empty-state" style="padding:1rem"><p>No history yet</p></div>'}
    </div>
    <div style="margin-top:1rem;display:flex;gap:0.5rem;flex-wrap:wrap">
      <a href="tel:${e.phone}" class="btn btn-call"><i class="fas fa-phone"></i> Call</a>
      <a href="https://wa.me/91${e.phone}?text=Hello%20${encodeURIComponent(e.name)}%2C%20follow-up%20regarding%20${encodeURIComponent(e.project||'')}." target="_blank" class="btn btn-whatsapp"><i class="fab fa-whatsapp"></i> WhatsApp</a>
      ${e.location ? `<a href="https://maps.google.com/?q=${encodeURIComponent(e.location)}" target="_blank" class="btn btn-info"><i class="fas fa-map-marker-alt"></i> Maps</a>` : ''}
    </div>
  `, [{ label:'Close', cls:'btn-secondary', action: closeModal }], 'modal-lg');
}

function addFollowUp(id) {
  if (!checkPerm('edit_enquiry')) return;
  openModal('Add Follow-up / Call Log', `
    <div class="form-grid">
      <div class="form-group"><label>Type</label><select id="fu_type"><option>call</option><option>whatsapp</option><option>site_visit</option><option>meeting</option></select></div>
      <div class="form-group"><label>Date</label><input type="date" id="fu_date" value="${todayStr()}"></div>
      <div class="form-group"><label>Next Follow-up Date</label><input type="date" id="fu_next"></div>
      <div class="form-group"><label>Update Stage</label><select id="fu_stage"><option value="">No Change</option><option>Enquiry</option><option>Site Visit Scheduled</option><option>Site Visit Done</option><option>Negotiation</option><option>Booking Done</option></select></div>
      <div class="form-group form-col-full"><label>Note / Remark</label><textarea id="fu_note" placeholder="What happened in this interaction?"></textarea></div>
    </div>
  `, [
    { label:'Save Follow-up', cls:'btn-primary', action: () => {
      const e = DB.find('enquiries', id);
      const hist = e.callHistory || [];
      hist.push({ date: document.getElementById('fu_date').value, type: document.getElementById('fu_type').value, note: document.getElementById('fu_note').value });
      const upd = { callHistory: hist };
      const nextFu = document.getElementById('fu_next').value;
      if (nextFu) upd.nextFollowUp = nextFu;
      const stage = document.getElementById('fu_stage').value;
      if (stage) upd.stage = stage;
      DB.update('enquiries', id, upd);
      addLog('Follow-up Added', 'CRM', `Follow-up for ${e.name}`);
      showToast('Follow-up logged', 'success');
      closeModal();
      renderEnquiries();
    }},
    { label:'Cancel', cls:'btn-secondary', action: closeModal }
  ]);
}

function exportEnquiriesCSV() {
  const data = DB.get('enquiries');
  const headers = ['ID','Date','Name','Phone','Email','Source','Project','Unit','Budget','Score','Stage','Next Follow-up','Converted','Location','Notes'];
  const rows = data.map(e => [e.id, e.date, e.name, e.phone, e.email, e.source, e.project, e.unit, e.budget, e.score, e.stage, e.nextFollowUp, e.converted?'Yes':'No', e.location, e.notes]);
  downloadCSV([headers, ...rows], 'enquiries.csv');
  showToast('Enquiries exported to CSV', 'success');
}

// ============ CRM CALENDAR ============
function renderCalendar() {
  if (!checkPerm('view_enquiry')) return;
  const now = new Date();
  let calYear = now.getFullYear(), calMonth = now.getMonth();
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div class="page-title"><i class="fas fa-calendar-alt"></i> Follow-up Calendar</div>
    </div>
    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
        <button class="btn btn-secondary btn-sm" id="calPrev"><i class="fas fa-chevron-left"></i> Prev</button>
        <h3 id="calHeading" style="font-family:'Rajdhani',sans-serif"></h3>
        <button class="btn btn-secondary btn-sm" id="calNext">Next <i class="fas fa-chevron-right"></i></button>
      </div>
      <div id="calGrid"></div>
    </div>`;
  function draw() {
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    document.getElementById('calHeading').textContent = `${months[calMonth]} ${calYear}`;
    const first = new Date(calYear, calMonth, 1);
    const startDay = first.getDay();
    const daysInMonth = new Date(calYear, calMonth+1, 0).getDate();
    const enquiries = DB.get('enquiries');
    const today = todayStr();
    let html = `<div class="calendar-grid">`;
    ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(d => { html += `<div class="cal-day-header">${d}</div>`; });
    for (let i = 0; i < startDay; i++) html += `<div class="cal-day other-month"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const dayEnq = enquiries.filter(e => e.nextFollowUp === dateStr && !e.converted);
      const isToday = dateStr === today;
      html += `<div class="cal-day ${isToday?'today':''}">
        <div class="cal-day-num">${d}</div>
        ${dayEnq.map(e => `<div class="cal-event ${dateStr < today ? 'overdue' : ''}" title="${e.name}">${e.name}</div>`).join('')}
      </div>`;
    }
    html += '</div>';
    document.getElementById('calGrid').innerHTML = html;
  }
  draw();
  document.getElementById('calPrev').onclick = () => { calMonth--; if(calMonth<0){calMonth=11;calYear--;} draw(); };
  document.getElementById('calNext').onclick = () => { calMonth++; if(calMonth>11){calMonth=0;calYear++;} draw(); };
}

// ============ DAILY TASKS ============
function renderTasks() {
  if (!checkPerm('view_enquiry')) return;
  const today = todayStr();
  const enquiries = DB.get('enquiries');
  const myEnquiries = currentUser.role === 'manager' ? enquiries : enquiries.filter(e => e.assignedTo === currentUser.id);
  const todayTasks = myEnquiries.filter(e => e.nextFollowUp === today && !e.converted);
  const overdueTasks = myEnquiries.filter(e => e.nextFollowUp && e.nextFollowUp < today && !e.converted);
  const upcomingTasks = myEnquiries.filter(e => e.nextFollowUp && e.nextFollowUp > today && !e.converted);
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div class="page-title"><i class="fas fa-tasks"></i> Daily Task List</div><div style="color:var(--text3);font-size:0.85rem">${today}</div></div>
    ${overdueTasks.length ? `<div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> <strong>${overdueTasks.length} overdue follow-up(s)</strong> require immediate attention!</div>` : ''}
    <div class="dash-grid">
      <div class="card">
        <div class="card-header"><div class="card-title" style="color:var(--danger)"><i class="fas fa-clock"></i> Overdue (${overdueTasks.length})</div></div>
        ${renderTaskList(overdueTasks, true)}
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title" style="color:var(--warning)"><i class="fas fa-calendar-day"></i> Today (${todayTasks.length})</div></div>
        ${renderTaskList(todayTasks)}
      </div>
    </div>
    <div class="card" style="margin-top:1rem">
      <div class="card-header"><div class="card-title"><i class="fas fa-calendar-week"></i> Upcoming Follow-ups</div></div>
      ${renderTaskList(upcomingTasks)}
    </div>`;
}

function renderTaskList(list, isOverdue = false) {
  if (!list.length) return '<div class="empty-state" style="padding:1rem"><i class="fas fa-check-circle" style="color:var(--success);font-size:1.5rem"></i><p>Nothing here</p></div>';
  return list.map(e => `
    <div class="info-box" style="gap:0.75rem">
      <div style="flex:1">
        <div style="font-weight:700">${e.name}</div>
        <div style="font-size:0.78rem;color:var(--text2)">${e.project} | ${e.unit} | ${e.budget}</div>
        <div style="font-size:0.75rem;color:${isOverdue?'var(--danger)':'var(--warning)'}">Follow-up: ${e.nextFollowUp}</div>
      </div>
      <div style="display:flex;gap:4px;flex-wrap:wrap">
        <span class="badge badge-${e.score}">${e.score.toUpperCase()}</span>
        <a href="tel:${e.phone}" class="btn btn-sm btn-call"><i class="fas fa-phone"></i></a>
        <a href="https://wa.me/91${e.phone}" target="_blank" class="btn btn-sm btn-whatsapp"><i class="fab fa-whatsapp"></i></a>
        ${hasPerm('edit_enquiry') ? `<button class="btn btn-sm btn-primary" onclick="addFollowUp('${e.id}')"><i class="fas fa-plus"></i> Log</button>` : ''}
      </div>
    </div>`).join('');
}

// ============ PROJECTS ============
function renderProjects() {
  if (!checkPerm('view_enquiry')) return;
  const projects = DB.get('projects');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div class="page-title"><i class="fas fa-project-diagram"></i> Projects</div>
      ${hasPerm('user_management') ? '<button class="btn btn-primary" onclick="openProjectForm()"><i class="fas fa-plus"></i> Add Project</button>' : ''}
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem">
      ${projects.map(p => {
        const enqCount = DB.get('enquiries').filter(e=>e.project===p.name).length;
        return `<div class="card">
          <div class="card-header">
            <div class="card-title">${p.name}</div>
            <span class="badge badge-${p.status==='ongoing'?'booked':'cold'}">${p.status}</span>
          </div>
          <div class="info-box"><span class="info-label">Location</span><span class="info-val">${p.location}</span></div>
          <div class="info-box"><span class="info-label">Units</span><span class="info-val">${p.units}</span></div>
          <div class="info-box"><span class="info-label">Total Enquiries</span><span class="info-val">${enqCount}</span></div>
          ${hasPerm('user_management') ? `<div style="margin-top:0.75rem;display:flex;gap:0.5rem"><button class="btn btn-secondary btn-sm" onclick="openProjectForm('${p.id}')"><i class="fas fa-edit"></i> Edit</button><button class="btn btn-sm" style="background:rgba(255,71,87,0.12);color:var(--danger)" onclick="deleteProject('${p.id}')"><i class="fas fa-trash"></i></button></div>` : ''}
        </div>`;
      }).join('')}
    </div>`;
}

function openProjectForm(id=null) {
  const p = id ? DB.find('projects', id) : {};
  openModal(id?'Edit Project':'Add Project', `
    <div class="form-grid">
      <div class="form-group"><label>Project Name *</label><input type="text" id="pf_name" value="${p.name||''}"></div>
      <div class="form-group"><label>Location</label><input type="text" id="pf_loc" value="${p.location||''}"></div>
      <div class="form-group"><label>Unit Types (comma-separated)</label><input type="text" id="pf_units" value="${p.units||''}" placeholder="1BHK,2BHK,3BHK"></div>
      <div class="form-group"><label>Status</label><select id="pf_status"><option ${(!p.status||p.status==='ongoing')?'selected':''}>ongoing</option><option ${p.status==='upcoming'?'selected':''}>upcoming</option><option ${p.status==='completed'?'selected':''}>completed</option></select></div>
    </div>
  `, [
    { label: id?'Save':'Add', cls:'btn-primary', action:()=>{
      const name = document.getElementById('pf_name').value.trim();
      if(!name){showToast('Project name required','error');return;}
      const data = { name, location:document.getElementById('pf_loc').value.trim(), units:document.getElementById('pf_units').value.trim(), status:document.getElementById('pf_status').value };
      if(id) DB.update('projects',id,data); else DB.push('projects',{...data,id:DB.nextId('projects','p')});
      showToast(id?'Project updated':'Project added','success');
      closeModal(); renderProjects();
    }},
    { label:'Cancel', cls:'btn-secondary', action:closeModal }
  ]);
}

function deleteProject(id) {
  const p = DB.find('projects',id);
  showConfirm('Delete Project',`Delete "${p.name}"?`,()=>{ DB.remove('projects',id); showToast('Deleted','success'); renderProjects(); });
}

// ============ CRM REPORTS ============
function renderCRMReports() {
  if (!checkPerm('crm_reports')) { document.getElementById('pageContent').innerHTML = '<div class="empty-state"><i class="fas fa-lock"></i><p>Access Denied</p></div>'; return; }
  const enquiries = DB.get('enquiries');
  const users = DB.get('users');
  const projects = DB.get('projects');
  const sources = {};
  const stages = {};
  const perStaff = {};
  const perProject = {};
  enquiries.forEach(e => {
    sources[e.source] = (sources[e.source]||0)+1;
    stages[e.stage] = (stages[e.stage]||0)+1;
    perStaff[e.assignedTo] = (perStaff[e.assignedTo]||0)+1;
    perProject[e.project] = (perProject[e.project]||0)+1;
  });
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div class="page-title"><i class="fas fa-chart-bar"></i> CRM Reports</div><button class="btn btn-secondary" onclick="exportEnquiriesCSV()"><i class="fas fa-file-csv"></i> Export CSV</button></div>
    <div class="stat-grid">
      <div class="stat-card orange"><div class="stat-icon"><i class="fas fa-address-book"></i></div><div><div class="stat-value">${enquiries.length}</div><div class="stat-label">Total Enquiries</div></div></div>
      <div class="stat-card green"><div class="stat-icon"><i class="fas fa-check"></i></div><div><div class="stat-value">${enquiries.filter(e=>e.converted).length}</div><div class="stat-label">Converted</div></div></div>
      <div class="stat-card red"><div class="stat-icon"><i class="fas fa-fire"></i></div><div><div class="stat-value">${enquiries.filter(e=>e.score==='hot').length}</div><div class="stat-label">Hot Leads</div></div></div>
      <div class="stat-card yellow"><div class="stat-icon"><i class="fas fa-map-marker-alt"></i></div><div><div class="stat-value">${enquiries.filter(e=>e.siteVisitDone).length}</div><div class="stat-label">Site Visits</div></div></div>
    </div>
    <div class="dash-grid">
      <div class="card">
        <div class="card-header"><div class="card-title"><i class="fas fa-chart-pie"></i> Enquiries by Source</div></div>
        <table><thead><tr><th>Source</th><th>Count</th></tr></thead><tbody>
        ${Object.entries(sources).sort((a,b)=>b[1]-a[1]).map(([s,c])=>`<tr><td>${s}</td><td><strong>${c}</strong></td></tr>`).join('')}
        </tbody></table>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title"><i class="fas fa-funnel-dollar"></i> Conversion Funnel</div></div>
        ${Object.entries(stages).map(([s,c])=>`<div style="margin-bottom:0.75rem"><div style="display:flex;justify-content:space-between;margin-bottom:4px"><span>${s}</span><strong>${c}</strong></div><div class="progress-bar"><div class="progress-fill orange" style="width:${(c/enquiries.length*100).toFixed(1)}%"></div></div></div>`).join('')}
      </div>
    </div>
    <div class="dash-grid" style="margin-top:1rem">
      <div class="card">
        <div class="card-header"><div class="card-title"><i class="fas fa-user-tie"></i> Staff Performance</div></div>
        <table><thead><tr><th>Staff Name</th><th>Assigned Leads</th></tr></thead><tbody>
        ${Object.entries(perStaff).map(([uid,cnt])=>{ const u=users.find(x=>x.id===uid); return `<tr><td>${u?u.name:uid}</td><td><strong>${cnt}</strong></td></tr>`; }).join('')}
        </tbody></table>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title"><i class="fas fa-building"></i> Enquiries by Project</div></div>
        <table><thead><tr><th>Project</th><th>Count</th></tr></thead><tbody>
        ${Object.entries(perProject).sort((a,b)=>b[1]-a[1]).map(([p,c])=>`<tr><td>${p||'-'}</td><td><strong>${c}</strong></td></tr>`).join('')}
        </tbody></table>
      </div>
    </div>`;
}

// ============ STOCK DASHBOARD ============
function renderStockDashboard() {
  if (!checkPerm('view_stock')) { document.getElementById('pageContent').innerHTML = '<div class="empty-state"><i class="fas fa-lock"></i><p>Access Denied</p></div>'; return; }
  const stock = DB.get('stock');
  const materials = DB.get('materials');
  const transactions = DB.get('transactions');
  const sites = DB.get('sites');
  const today = todayStr();
  const todayTxn = transactions.filter(t=>t.date===today);
  const todayIn = todayTxn.filter(t=>t.type==='inward').reduce((a,t)=>a+t.qty,0);
  const todayOut = todayTxn.filter(t=>t.type==='outward').reduce((a,t)=>a+t.qty,0);
  const pending = transactions.filter(t=>t.status==='pending').length;
  let lowStockCount = 0;
  materials.forEach(mat => {
    const total = stock.filter(s=>s.materialId===mat.id).reduce((a,b)=>a+(b.qty||0),0);
    if(total <= mat.minStock) lowStockCount++;
  });
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header"><div class="page-title"><i class="fas fa-warehouse"></i> Stock Dashboard</div></div>
    <div class="stat-grid">
      <div class="stat-card blue"><div class="stat-icon"><i class="fas fa-cubes"></i></div><div><div class="stat-value">${materials.length}</div><div class="stat-label">Total Materials</div></div></div>
      <div class="stat-card red"><div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div><div><div class="stat-value">${lowStockCount}</div><div class="stat-label">Low Stock Alerts</div></div></div>
      <div class="stat-card green"><div class="stat-icon"><i class="fas fa-arrow-down"></i></div><div><div class="stat-value">${todayIn}</div><div class="stat-label">Today Inward Units</div></div></div>
      <div class="stat-card orange"><div class="stat-icon"><i class="fas fa-arrow-up"></i></div><div><div class="stat-value">${todayOut}</div><div class="stat-label">Today Outward Units</div></div></div>
      <div class="stat-card yellow"><div class="stat-icon"><i class="fas fa-hourglass-half"></i></div><div><div class="stat-value">${pending}</div><div class="stat-label">Pending Approvals</div></div></div>
      <div class="stat-card purple"><div class="stat-icon"><i class="fas fa-building"></i></div><div><div class="stat-value">${sites.length}</div><div class="stat-label">Active Sites</div></div></div>
    </div>
    <div class="card" style="margin-bottom:1.2rem">
      <div class="card-header"><div class="card-title"><i class="fas fa-table"></i> Current Stock Summary</div></div>
      <div class="table-container"><table><thead><tr><th>Material</th><th>Unit</th><th>Category</th><th>Total Stock</th><th>Min Stock</th><th>Status</th></tr></thead><tbody>
      ${materials.map(mat=>{
        const total=stock.filter(s=>s.materialId===mat.id).reduce((a,b)=>a+(b.qty||0),0);
        const isLow=total<=mat.minStock;
        return `<tr class="${isLow?'stock-low-row':''}"><td>${mat.name}</td><td>${mat.unit}</td><td>${mat.category}</td><td><strong>${total}</strong></td><td>${mat.minStock}</td><td><span class="badge ${isLow?'badge-low':'badge-ok'}">${isLow?'⚠ LOW':'✓ OK'}</span></td></tr>`;
      }).join('')}
      </tbody></table></div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title"><i class="fas fa-building"></i> Stock by Site</div></div>
      <div class="table-container"><table><thead><tr><th>Site</th><th>Material</th><th>Stock</th><th>Status</th></tr></thead><tbody>
      ${sites.flatMap(site=>materials.map(mat=>{
        const s=stock.find(x=>x.materialId===mat.id&&x.siteId===site.id);
        const qty=s?s.qty:0;
        const isLow=qty<=mat.minStock;
        return `<tr><td><span class="site-badge">${site.name}</span></td><td>${mat.name}</td><td>${qty} ${mat.unit}</td><td><span class="badge ${isLow?'badge-low':'badge-ok'}">${isLow?'LOW':'OK'}</span></td></tr>`;
      })).join('')}
      </tbody></table></div>
    </div>`;
}

// ============ MATERIALS ============
function renderMaterials() {
  if (!checkPerm('view_stock')) return;
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div class="page-title"><i class="fas fa-cubes"></i> Materials</div>
      ${hasPerm('add_material') ? '<button class="btn btn-primary" onclick="openMaterialForm()"><i class="fas fa-plus"></i> Add Material</button>' : ''}
    </div>
    <div class="card">
      <div class="table-container"><table><thead><tr><th>#</th><th>Name</th><th>Unit</th><th>Category</th><th>Min Stock</th><th>Actions</th></tr></thead><tbody>
      ${DB.get('materials').map((m,i)=>`<tr>
        <td>${i+1}</td><td><strong>${m.name}</strong></td><td>${m.unit}</td><td>${m.category}</td><td>${m.minStock} ${m.unit}</td>
        <td><div class="td-actions">
          ${hasPerm('add_material')?`<button class="btn-icon-sm" onclick="openMaterialForm('${m.id}')"><i class="fas fa-edit"></i></button>`:''}
          ${hasPerm('add_material')?`<button class="btn-icon-sm" style="color:var(--danger)" onclick="deleteMaterial('${m.id}')"><i class="fas fa-trash"></i></button>`:''}
        </div></td>
      </tr>`).join('')}
      </tbody></table></div>
    </div>`;
}

function openMaterialForm(id=null) {
  if(!checkPerm('add_material')) return;
  const m = id ? DB.find('materials',id) : {};
  openModal(id?'Edit Material':'Add Material',`
    <div class="form-grid form-grid-2">
      <div class="form-group form-col-full"><label>Material Name *</label><input type="text" id="mf_name" value="${m.name||''}"></div>
      <div class="form-group"><label>Unit *</label><input type="text" id="mf_unit" value="${m.unit||''}" placeholder="KG, Bags, Nos..."></div>
      <div class="form-group"><label>Category</label><select id="mf_cat"><option ${m.category==='Civil'?'selected':''}>Civil</option><option ${m.category==='Finishing'?'selected':''}>Finishing</option><option ${m.category==='Electrical'?'selected':''}>Electrical</option><option ${m.category==='Plumbing'?'selected':''}>Plumbing</option><option ${m.category==='Other'?'selected':''}>Other</option></select></div>
      <div class="form-group"><label>Minimum Stock Level</label><input type="number" id="mf_min" value="${m.minStock||0}" min="0"></div>
    </div>`,
  [{ label:id?'Save':'Add', cls:'btn-primary', action:()=>{
    const name=document.getElementById('mf_name').value.trim();
    const unit=document.getElementById('mf_unit').value.trim();
    if(!name||!unit){showToast('Name and Unit required','error');return;}
    const data={name,unit,category:document.getElementById('mf_cat').value,minStock:parseInt(document.getElementById('mf_min').value)||0};
    if(id) DB.update('materials',id,data); else {DB.push('materials',{...data,id:DB.nextId('materials','m')});}
    addLog(id?'Edit Material':'Add Material','Stock',`${name}`);
    showToast(id?'Updated':'Material added','success'); closeModal(); renderMaterials();
  }},{ label:'Cancel', cls:'btn-secondary', action:closeModal }]);
}

function deleteMaterial(id) {
  const m=DB.find('materials',id);
  showConfirm('Delete Material',`Delete "${m.name}"?`,()=>{DB.remove('materials',id);showToast('Deleted','success');renderMaterials();});
}

// ============ TRANSACTIONS ============
function renderTransactions() {
  if (!checkPerm('view_stock')) return;
  const sites = DB.get('sites');
  const materials = DB.get('materials');
  document.getElementById('pageContent').innerHTML = `
    <div class="page-header">
      <div class="page-title"><i class="fas fa-exchange-alt"></i> Stock Transactions</div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
        ${hasPerm('inward_entry') ? '<button class="btn btn-primary" onclick="openTxnForm(\'inward\')"><i class="fas fa-arrow-down"></i> Inward Entry</button>' : ''}
        ${hasPerm('outward_entry') ? '<button class="btn btn-warning" onclick="openTxnForm(\'outward\')"><i class="fas fa-arrow-up"></i> Outward Entry</button>' : ''}
        <button class="btn btn-secondary" onclick="exportTxnCSV()"><i class="fas fa-file-csv"></i> Export</button>
      </div>
    </div>
    <div class="card" style="margin-bottom:1rem">
      <div class="filters-bar">
        <div class="form-group search-box" style="flex:2"><label>Search</label><i class="fas fa-search"></i><input type="text" id="txnSearch" placeholder="Material, vendor..." oninput="filterTxn()"></div>
        <div class="form-group"><label>Type</label><select id="txnType" onchange="filterTxn()"><option value="">All</option><option>inward</option><option>outward</option></select></div>
        <div class="form-group"><label>Site</label><select id="txnSite" onchange="filterTxn()"><option value="">All Sites</option>${sites.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
        <div class="form-group"><label>Status</label><select id="txnStatus" onchange="filterTxn()"><option value="">All</option><option>pending</option><option>approved</option><option>rejected</option></select></div>
        <div class="form-group"><label>From Date</label><input type="date" id="txnFrom" onchange="filterTxn()"></div>
        <div class="form-group"><label>To Date</label><input type="date" id="txnTo" onchange="filterTxn()"></div>
      </div>
    </div>
    <div class="card"><div class="table-container" id="txnTable">Loading...</div></div>`;
  renderTxnTable(DB.get('transactions'));
}

function filterTxn() {
  const search=(document.getElementById('txnSearch')?.value||'').toLowerCase();
  const type=document.getElementById('txnType')?.value||'';
  const site=document.getElementById('txnSite')?.value||'';
  const status=document.getElementById('txnStatus')?.value||'';
  const from=document.getElementById('txnFrom')?.value||'';
  const to=document.getElementById('txnTo')?.value||'';
  let data=DB.get('transactions');
  if(type) data=data.filter(t=>t.type===type);
  if(site) data=data.filter(t=>t.siteId===site);
  if(status) data=data.filter(t=>t.status===status);
  if(from) data=data.filter(t=>t.date>=from);
  if(to) data=data.filter(t=>t.date<=to);
  if(search) {
    data=data.filter(t=>{
      const mat=DB.find('materials',t.materialId);
      return (mat&&mat.name.toLowerCase().includes(search))||((t.vendor||'').toLowerCase().includes(search));
    });
  }
  renderTxnTable(data);
}

function renderTxnTable(data) {
  const container=document.getElementById('txnTable');
  if(!container) return;
  if(!data.length){ container.innerHTML='<div class="empty-state"><i class="fas fa-exchange-alt"></i><p>No transactions found</p></div>'; return; }
  container.innerHTML=`<table><thead><tr><th>#</th><th>Date</th><th>Type</th><th>Material</th><th>Site</th><th>Qty</th><th>Vendor/House</th><th>Stage</th><th>Status</th><th>Actions</th></tr></thead><tbody>
  ${data.map((t,i)=>{
    const mat=DB.find('materials',t.materialId);
    const site=DB.find('sites',t.siteId);
    const contractor=t.contractorId?DB.find('contractors',t.contractorId):null;
    return `<tr>
      <td>${i+1}</td><td>${t.date}</td>
      <td><span class="badge badge-${t.type}">${t.type.toUpperCase()}</span></td>
      <td>${mat?mat.name:'?'}</td>
      <td><span class="site-badge">${site?site.name:'?'}</span></td>
      <td><strong>${t.qty}</strong> ${mat?mat.unit:''}</td>
      <td>${t.type==='inward'?(t.vendor||'-'):(t.houseNo||'-')}</td>
      <td>${t.stage||'-'}</td>
      <td><span class="badge badge-${t.status}">${t.status.toUpperCase()}</span></td>
      <td><div class="td-actions">
        <button class="btn-icon-sm" onclick="viewTxn('${t.id}')"><i class="fas fa-eye"></i></button>
        ${(t.status==='pending' && (hasPerm('approve_transactions')||isApprover()))? `<button class="btn btn-sm btn-success" onclick="approveTxn('${t.id}')"><i class="fas fa-check"></i></button><button class="btn btn-sm btn-danger" onclick="rejectTxn('${t.id}')"><i class="fas fa-times"></i></button>`:''}
      </div></td>
    </tr>`;
  }).join('')}
  </tbody></table>`;
}

function isApprover() {
  const delegations = DB.get('approvalDelegations');
  const today = todayStr();
  return delegations.some(d => d.userId === currentUser.id && (!d.startDate || d.startDate <= today) && (!d.endDate || d.endDate >= today));
}

function openTxnForm(type) {
  if(!checkPerm(type==='inward'?'inward_entry':'outward_entry')) return;
  const sites=DB.get('sites'), materials=DB.get('materials'), vendors=DB.get('vendors'), contractors=DB.get('contractors');
  const stockDB=DB.get('stock');
  openModal(`New ${type==='inward'?'Inward':'Outward'} Entry`,`
    <div class="alert alert-info"><i class="fas fa-info-circle"></i> Entry will require manager approval before stock is updated.</div>
    <div class="form-grid form-grid-2">
      <div class="form-group"><label>Date *</label><input type="date" id="tf_date" value="${todayStr()}"></div>
      <div class="form-group"><label>Site *</label><select id="tf_site" onchange="updateAvailStock()">${sites.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
      <div class="form-group form-col-full"><label>Material *</label><select id="tf_mat" onchange="updateAvailStock()">${materials.map(m=>`<option value="${m.id}">${m.name} (${m.unit})</option>`).join('')}</select></div>
      <div class="form-group form-col-full"><div id="availStock" class="alert alert-info" style="margin:0"><i class="fas fa-info-circle"></i> Available stock will show here</div></div>
      <div class="form-group"><label>Quantity *</label><input type="number" id="tf_qty" min="1" placeholder="Enter quantity"></div>
      ${type==='inward'?`
        <div class="form-group"><label>Vendor</label><select id="tf_vendor"><option value="">-- Select Vendor --</option>${vendors.map(v=>`<option>${v.name}</option>`).join('')}</select></div>
        <div class="form-group"><label>Rate per Unit (₹)</label><input type="number" id="tf_rate" min="0" value="0"></div>
      `:`
        <div class="form-group"><label>House No. *</label><input type="text" id="tf_house" placeholder="e.g. H-12"></div>
        <div class="form-group"><label>Construction Stage</label><select id="tf_stage"><option>Foundation</option><option>Plinth</option><option>Slab</option><option>Brickwork</option><option>Plaster</option><option>Flooring</option><option>Painting</option><option>Finishing</option></select></div>
        <div class="form-group"><label>Contractor</label><select id="tf_contractor"><option value="">-- Select --</option>${contractors.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
      `}
      <div class="form-group form-col-full"><label>Notes</label><textarea id="tf_notes"></textarea></div>
    </div>
  `,[
    { label:'Submit for Approval', cls:'btn-primary', action:()=>saveTxn(type) },
    { label:'Cancel', cls:'btn-secondary', action:closeModal }
  ],'modal-lg');
  setTimeout(()=>updateAvailStock(),100);
}

function updateAvailStock() {
  const matId=document.getElementById('tf_mat')?.value;
  const siteId=document.getElementById('tf_site')?.value;
  const el=document.getElementById('availStock');
  if(!el||!matId||!siteId) return;
  const stock=DB.get('stock');
  const mat=DB.find('materials',matId);
  const s=stock.find(x=>x.materialId===matId&&x.siteId===siteId);
  const qty=s?s.qty:0;
  el.innerHTML=`<i class="fas fa-boxes"></i> Available Stock: <strong>${qty} ${mat?mat.unit:''}</strong>`;
  el.className=`alert alert-${qty<=(mat?mat.minStock:0)?'danger':'info'}`;
}

function saveTxn(type) {
  const date=document.getElementById('tf_date').value;
  const siteId=document.getElementById('tf_site').value;
  const matId=document.getElementById('tf_mat').value;
  const qty=parseInt(document.getElementById('tf_qty').value);
  if(!date||!siteId||!matId||!qty||qty<=0){showToast('Fill all required fields','error');return;}
  if(type==='outward'){
    const stock=DB.get('stock');
    const s=stock.find(x=>x.materialId===matId&&x.siteId===siteId);
    const avail=s?s.qty:0;
    if(qty>avail){showToast(`❌ Insufficient stock! Available: ${avail}. Cannot issue ${qty}.`,'error');return;}
    const houseNo=document.getElementById('tf_house')?.value.trim();
    if(!houseNo){showToast('House No. is required for outward entry','error');return;}
  }
  const txn={
    id:DB.nextId('transactions','t'), type, materialId:matId, siteId, qty, date,
    vendor:type==='inward'?(document.getElementById('tf_vendor')?.value||''):'',
    rate:type==='inward'?parseFloat(document.getElementById('tf_rate')?.value||0):0,
    houseNo:type==='outward'?(document.getElementById('tf_house')?.value.trim()||''):'',
    stage:type==='outward'?(document.getElementById('tf_stage')?.value||''):'',
    contractorId:type==='outward'?(document.getElementById('tf_contractor')?.value||''):'',
    notes:document.getElementById('tf_notes').value.trim(),
    status:'pending', createdBy:currentUser.id, approvedBy:'', createdAt:new Date().toISOString()
  };
  DB.push('transactions',txn);
  addLog(`${type.toUpperCase()} Entry Created`,'Stock',`${DB.find('materials',matId)?.name} qty:${qty}`);
  showToast(`Entry submitted for approval`,'success');
  closeModal(); renderTransactions();
}

function approveTxn(id) {
  if(!hasPerm('approve_transactions')&&!isApprover()){showToast('No approval permission','error');return;}
  const txn=DB.find('transactions',id);
  if(txn.type==='outward'){
    const stock=DB.get('stock');
    const idx=stock.findIndex(s=>s.materialId===txn.materialId&&s.siteId===txn.siteId);
    if(idx>=0){
      if(stock[idx].qty<txn.qty){showToast('❌ Insufficient stock! Cannot approve outward.','error');return;}
      stock[idx].qty-=txn.qty;
    } else {showToast('❌ No stock record found','error');return;}
    DB.set('stock',stock);
  } else {
    const stock=DB.get('stock');
    const idx=stock.findIndex(s=>s.materialId===txn.materialId&&s.siteId===txn.siteId);
    if(idx>=0) stock[idx].qty+=txn.qty;
    else stock.push({materialId:txn.materialId,siteId:txn.siteId,qty:txn.qty});
    DB.set('stock',stock);
  }
  DB.update('transactions',id,{status:'approved',approvedBy:currentUser.id,approvedAt:new Date().toISOString()});
  addLog('Transaction Approved','Stock',`TXN ${id} approved by ${currentUser.name}`);
  showToast('Transaction approved & stock updated','success');
  renderTransactions();
}

function rejectTxn(id) {
  if(!hasPerm('approve_transactions')&&!isApprover()){showToast('No approval permission','error');return;}
  showConfirm('Reject Transaction','Reject this transaction?',()=>{
    DB.update('transactions',id,{status:'rejected',approvedBy:currentUser.id,approvedAt:new Date().toISOString()});
    addLog('Transaction Rejected','Stock',`TXN ${id} rejected by ${currentUser.name}`);
    showToast('Transaction rejected','success');
    renderTransactions();
  });
}

function viewTxn(id) {
  const t=DB.find('transactions',id);
  if(!t) return;
  const mat=DB.find('materials',t.materialId), site=DB.find('sites',t.siteId), user=DB.find('users',t.createdBy), approver=t.approvedBy?DB.find('users',t.approvedBy):null;
  openModal('Transaction Details',`
    <div class="form-grid form-grid-2">
      <div><label>Type</label><div class="info-box"><span class="badge badge-${t.type}">${t.type.toUpperCase()}</span></div></div>
      <div><label>Date</label><div class="info-box"><div class="info-val">${t.date}</div></div></div>
      <div><label>Material</label><div class="info-box"><div class="info-val">${mat?mat.name:'-'}</div></div></div>
      <div><label>Site</label><div class="info-box"><div class="info-val">${site?site.name:'-'}</div></div></div>
      <div><label>Quantity</label><div class="info-box"><div class="info-val">${t.qty} ${mat?mat.unit:''}</div></div></div>
      <div><label>Status</label><div class="info-box"><span class="badge badge-${t.status}">${t.status.toUpperCase()}</span></div></div>
      ${t.type==='inward'?`<div><label>Vendor</label><div class="info-box"><div class="info-val">${t.vendor||'-'}</div></div></div><div><label>Rate</label><div class="info-box"><div class="info-val">₹${t.rate||0}</div></div></div>`:''}
      ${t.type==='outward'?`<div><label>House No.</label><div class="info-box"><div class="info-val">${t.houseNo||'-'}</div></div></div><div><label>Stage</label><div class="info-box"><div class="info-val">${t.stage||'-'}</div></div></div>`:''}
      <div><label>Created By</label><div class="info-box"><div class="info-val">${user?user.name:'-'}</div></div></div>
      <div><label>Approved By</label><div class="info-box"><div class="info-val">${approver?approver.name:'-'}</div></div></div>
    </div>
    <div style="margin-top:0.75rem"><label>Notes</label><div class="info-box">${t.notes||'—'}</div></div>
  `,[{label:'Close',cls:'btn-secondary',action:closeModal}]);
}

function exportTxnCSV() {
  const data=DB.get('transactions');
  const headers=['ID','Date','Type','Material','Site','Qty','Vendor/House','Stage','Status','Created By'];
  const rows=data.map(t=>{
    const mat=DB.find('materials',t.materialId),site=DB.find('sites',t.siteId),user=DB.find('users',t.createdBy);
    return [t.id,t.date,t.type,mat?mat.name:'',site?site.name:'',t.qty,t.vendor||t.houseNo||'',t.stage||'',t.status,user?user.name:''];
  });
  downloadCSV([headers,...rows],'transactions.csv');
  showToast('Exported','success');
}

// ============ APPROVALS PAGE ============
function renderApprovals() {
  if(!checkPerm('view_stock')) return;
  const txns=DB.get('transactions').filter(t=>t.status==='pending');
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-check-circle"></i> Pending Approvals</div></div>
    ${!txns.length?'<div class="card"><div class="empty-state"><i class="fas fa-check-double"></i><p>No pending approvals</p></div></div>':
    `<div class="card"><div class="table-container"><table><thead><tr><th>#</th><th>Date</th><th>Type</th><th>Material</th><th>Site</th><th>Qty</th><th>By</th><th>Actions</th></tr></thead><tbody>
    ${txns.map((t,i)=>{
      const mat=DB.find('materials',t.materialId),site=DB.find('sites',t.siteId),user=DB.find('users',t.createdBy);
      return `<tr>
        <td>${i+1}</td><td>${t.date}</td>
        <td><span class="badge badge-${t.type}">${t.type.toUpperCase()}</span></td>
        <td>${mat?mat.name:'-'}</td><td>${site?site.name:'-'}</td><td>${t.qty} ${mat?mat.unit:''}</td>
        <td>${user?user.name:'-'}</td>
        <td><div class="td-actions">
          <button class="btn-icon-sm" onclick="viewTxn('${t.id}')"><i class="fas fa-eye"></i></button>
          ${(hasPerm('approve_transactions')||isApprover())?`<button class="btn btn-sm btn-success" onclick="approveTxn('${t.id}')"><i class="fas fa-check"></i> Approve</button><button class="btn btn-sm btn-danger" onclick="rejectTxn('${t.id}')"><i class="fas fa-times"></i> Reject</button>`:''}
        </div></td>
      </tr>`;
    }).join('')}
    </tbody></table></div></div>`}`;
}

// ============ VENDORS ============
function renderVendors() {
  if(!checkPerm('view_stock')) return;
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-truck"></i> Vendors</div>${hasPerm('add_material')?'<button class="btn btn-primary" onclick="openVendorForm()"><i class="fas fa-plus"></i> Add Vendor</button>':''}</div>
    <div class="card"><div class="table-container"><table><thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Materials</th><th>Actions</th></tr></thead><tbody>
    ${DB.get('vendors').map((v,i)=>`<tr><td>${i+1}</td><td><strong>${v.name}</strong></td><td><a href="tel:${v.phone}">${v.phone}</a></td><td>${v.materials||'-'}</td><td><div class="td-actions">${hasPerm('add_material')?`<button class="btn-icon-sm" onclick="openVendorForm('${v.id}')"><i class="fas fa-edit"></i></button><button class="btn-icon-sm" style="color:var(--danger)" onclick="deleteVendor('${v.id}')"><i class="fas fa-trash"></i></button>`:'</div>'}</div></td></tr>`).join('')}
    </tbody></table></div></div>`;
}

function openVendorForm(id=null) {
  const v=id?DB.find('vendors',id):{};
  openModal(id?'Edit Vendor':'Add Vendor',`<div class="form-grid"><div class="form-group"><label>Name *</label><input type="text" id="vf_name" value="${v.name||''}"></div><div class="form-group"><label>Phone</label><input type="tel" id="vf_phone" value="${v.phone||''}"></div><div class="form-group form-col-full"><label>Materials Supplied</label><input type="text" id="vf_mats" value="${v.materials||''}" placeholder="Cement, Sand..."></div></div>`,
  [{label:id?'Save':'Add',cls:'btn-primary',action:()=>{
    const name=document.getElementById('vf_name').value.trim();
    if(!name){showToast('Name required','error');return;}
    const data={name,phone:document.getElementById('vf_phone').value.trim(),materials:document.getElementById('vf_mats').value.trim()};
    if(id) DB.update('vendors',id,data); else DB.push('vendors',{...data,id:DB.nextId('vendors','v')});
    showToast(id?'Updated':'Added','success');closeModal();renderVendors();
  }},{label:'Cancel',cls:'btn-secondary',action:closeModal}]);
}
function deleteVendor(id){const v=DB.find('vendors',id);showConfirm('Delete',`Delete "${v.name}"?`,()=>{DB.remove('vendors',id);showToast('Deleted','success');renderVendors();});}

// ============ CONTRACTORS ============
function renderContractors() {
  if(!checkPerm('view_stock')) return;
  const sites=DB.get('sites');
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-hard-hat"></i> Contractors</div>${hasPerm('add_material')?'<button class="btn btn-primary" onclick="openContractorForm()"><i class="fas fa-plus"></i> Add Contractor</button>':''}</div>
    <div class="card"><div class="table-container"><table><thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Specialty</th><th>Site</th><th>Actions</th></tr></thead><tbody>
    ${DB.get('contractors').map((c,i)=>{const site=sites.find(s=>s.id===c.siteId);return `<tr><td>${i+1}</td><td><strong>${c.name}</strong></td><td><a href="tel:${c.phone}">${c.phone}</a></td><td>${c.specialty||'-'}</td><td>${site?site.name:'-'}</td><td><div class="td-actions">${hasPerm('add_material')?`<button class="btn-icon-sm" onclick="openContractorForm('${c.id}')"><i class="fas fa-edit"></i></button><button class="btn-icon-sm" style="color:var(--danger)" onclick="deleteContractor('${c.id}')"><i class="fas fa-trash"></i></button>`:'</div>'}</div></td></tr>`;}).join('')}
    </tbody></table></div></div>`;
}
function openContractorForm(id=null){const c=id?DB.find('contractors',id):{};const sites=DB.get('sites');openModal(id?'Edit Contractor':'Add Contractor',`<div class="form-grid form-grid-2"><div class="form-group"><label>Name *</label><input type="text" id="cf_name" value="${c.name||''}"></div><div class="form-group"><label>Phone</label><input type="tel" id="cf_phone" value="${c.phone||''}"></div><div class="form-group"><label>Specialty</label><input type="text" id="cf_spec" value="${c.specialty||''}" placeholder="Civil, Plumbing..."></div><div class="form-group"><label>Site</label><select id="cf_site"><option value="">-- Select --</option>${sites.map(s=>`<option value="${s.id}" ${c.siteId===s.id?'selected':''}>${s.name}</option>`).join('')}</select></div></div>`,[{label:id?'Save':'Add',cls:'btn-primary',action:()=>{const name=document.getElementById('cf_name').value.trim();if(!name){showToast('Name required','error');return;}const data={name,phone:document.getElementById('cf_phone').value.trim(),specialty:document.getElementById('cf_spec').value.trim(),siteId:document.getElementById('cf_site').value};if(id) DB.update('contractors',id,data);else DB.push('contractors',{...data,id:DB.nextId('contractors','c')});showToast(id?'Updated':'Added','success');closeModal();renderContractors();}},{label:'Cancel',cls:'btn-secondary',action:closeModal}]);}
function deleteContractor(id){const c=DB.find('contractors',id);showConfirm('Delete',`Delete "${c.name}"?`,()=>{DB.remove('contractors',id);showToast('Deleted','success');renderContractors();});}

// ============ LEDGER / REPORTS ============
function renderLedger() {
  if(!checkPerm('stock_reports')) return;
  const materials=DB.get('materials'),sites=DB.get('sites');
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-book"></i> Stock Ledger & Reports</div><button class="btn btn-secondary" onclick="exportStockReport()"><i class="fas fa-file-csv"></i> Export</button></div>
    <div class="card" style="margin-bottom:1rem">
      <div class="filters-bar">
        <div class="form-group"><label>Material</label><select id="led_mat" onchange="renderLedgerTable()"><option value="">All</option>${materials.map(m=>`<option value="${m.id}">${m.name}</option>`).join('')}</select></div>
        <div class="form-group"><label>Site</label><select id="led_site" onchange="renderLedgerTable()"><option value="">All</option>${sites.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
        <div class="form-group"><label>From</label><input type="date" id="led_from" onchange="renderLedgerTable()"></div>
        <div class="form-group"><label>To</label><input type="date" id="led_to" onchange="renderLedgerTable()"></div>
      </div>
    </div>
    <div id="ledgerContent"></div>`;
  renderLedgerTable();
}

function renderLedgerTable() {
  const matId=document.getElementById('led_mat')?.value||'';
  const siteId=document.getElementById('led_site')?.value||'';
  const from=document.getElementById('led_from')?.value||'';
  const to=document.getElementById('led_to')?.value||'';
  let txns=DB.get('transactions').filter(t=>t.status==='approved');
  if(matId) txns=txns.filter(t=>t.materialId===matId);
  if(siteId) txns=txns.filter(t=>t.siteId===siteId);
  if(from) txns=txns.filter(t=>t.date>=from);
  if(to) txns=txns.filter(t=>t.date<=to);
  let totalIn=0,totalOut=0,totalVal=0;
  txns.forEach(t=>{if(t.type==='inward'){totalIn+=t.qty;totalVal+=t.qty*(t.rate||0);}else totalOut+=t.qty;});
  const el=document.getElementById('ledgerContent');
  if(!el) return;
  el.innerHTML=`
    <div class="stat-grid" style="margin-bottom:1rem">
      <div class="stat-card blue"><div class="stat-icon"><i class="fas fa-arrow-down"></i></div><div><div class="stat-value">${totalIn}</div><div class="stat-label">Total Inward</div></div></div>
      <div class="stat-card orange"><div class="stat-icon"><i class="fas fa-arrow-up"></i></div><div><div class="stat-value">${totalOut}</div><div class="stat-label">Total Outward</div></div></div>
      <div class="stat-card green"><div class="stat-icon"><i class="fas fa-rupee-sign"></i></div><div><div class="stat-value">₹${totalVal.toLocaleString()}</div><div class="stat-label">Total Value (Inward)</div></div></div>
    </div>
    <div class="card"><div class="table-container"><table><thead><tr><th>Date</th><th>Type</th><th>Material</th><th>Site</th><th>Qty</th><th>Rate</th><th>Value</th><th>Vendor/House</th></tr></thead><tbody>
    ${txns.map(t=>{const mat=DB.find('materials',t.materialId),site=DB.find('sites',t.siteId);return `<tr><td>${t.date}</td><td><span class="badge badge-${t.type}">${t.type.toUpperCase()}</span></td><td>${mat?mat.name:'-'}</td><td>${site?site.name:'-'}</td><td>${t.qty} ${mat?mat.unit:''}</td><td>${t.rate?'₹'+t.rate:'-'}</td><td>${t.rate&&t.type==='inward'?'₹'+(t.qty*t.rate).toLocaleString():'-'}</td><td>${t.vendor||t.houseNo||'-'}</td></tr>`;}).join('')}
    </tbody></table></div></div>`;
}

function exportStockReport(){
  const txns=DB.get('transactions').filter(t=>t.status==='approved');
  const headers=['Date','Type','Material','Site','Qty','Rate','Value','Vendor/House','Stage'];
  const rows=txns.map(t=>{const mat=DB.find('materials',t.materialId),site=DB.find('sites',t.siteId);return[t.date,t.type,mat?mat.name:'',site?site.name:'',t.qty,t.rate||'',t.rate&&t.type==='inward'?t.qty*t.rate:'',t.vendor||t.houseNo||'',t.stage||''];});
  downloadCSV([headers,...rows],'stock_report.csv');showToast('Exported','success');
}

// ============ USER MANAGEMENT ============
function renderUsers() {
  if(!checkPerm('user_management')){document.getElementById('pageContent').innerHTML='<div class="empty-state"><i class="fas fa-lock"></i><p>Access Denied</p></div>';return;}
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-users-cog"></i> User Management</div><button class="btn btn-primary" onclick="openUserForm()"><i class="fas fa-plus"></i> Add User</button></div>
    <div class="card"><div class="table-container"><table><thead><tr><th>#</th><th>Name</th><th>Username</th><th>Role</th><th>Phone</th><th>Status</th><th>Permissions</th><th>Actions</th></tr></thead><tbody>
    ${DB.get('users').map((u,i)=>`<tr>
      <td>${i+1}</td><td><strong>${u.name}</strong></td><td>${u.username}</td>
      <td><span class="badge badge-${u.role==='manager'?'hot':u.role==='staff'?'warm':'cold'}">${u.role.toUpperCase()}</span></td>
      <td>${u.phone||'-'}</td>
      <td><span class="badge badge-${u.active?'approved':'rejected'}">${u.active?'Active':'Inactive'}</span></td>
      <td style="font-size:0.75rem;color:var(--text2)">${(u.permissions||[]).length} permissions</td>
      <td><div class="td-actions">
        <button class="btn-icon-sm" onclick="openUserForm('${u.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn-icon-sm" onclick="managePermissions('${u.id}')" title="Permissions"><i class="fas fa-shield-alt"></i></button>
        ${u.id!=='u1'?`<button class="btn-icon-sm" style="color:var(--danger)" onclick="deleteUser('${u.id}')"><i class="fas fa-trash"></i></button>`:''}
      </div></td>
    </tr>`).join('')}
    </tbody></table></div></div>`;
}

function openUserForm(id=null) {
  const u=id?DB.find('users',id):{};
  openModal(id?'Edit User':'Add User',`
    <div class="form-grid form-grid-2">
      <div class="form-group"><label>Full Name *</label><input type="text" id="uf_name" value="${u.name||''}"></div>
      <div class="form-group"><label>Username *</label><input type="text" id="uf_user" value="${u.username||''}"></div>
      <div class="form-group"><label>${id?'New Password (leave blank to keep)':'Password *'}</label><input type="password" id="uf_pass" value=""></div>
      <div class="form-group"><label>Role</label><select id="uf_role">${DB.get('roles').map(r=>`<option value="${r.id}" ${u.role===r.id?'selected':''}>${r.name}</option>`).join('')}</select></div>
      <div class="form-group"><label>Phone</label><input type="tel" id="uf_phone" value="${u.phone||''}"></div>
      <div class="form-group"><label>Email</label><input type="email" id="uf_email" value="${u.email||''}"></div>
      <div class="form-group"><label>Status</label><select id="uf_active"><option value="true" ${u.active!==false?'selected':''}>Active</option><option value="false" ${u.active===false?'selected':''}>Inactive</option></select></div>
    </div>`,
  [{label:id?'Save':'Add User',cls:'btn-primary',action:()=>{
    const name=document.getElementById('uf_name').value.trim();
    const username=document.getElementById('uf_user').value.trim();
    const pass=document.getElementById('uf_pass').value;
    if(!name||!username){showToast('Name and username required','error');return;}
    if(!id&&!pass){showToast('Password required for new user','error');return;}
    const existing=DB.get('users').find(x=>x.username===username&&x.id!==id);
    if(existing){showToast('Username already exists','error');return;}
    const data={name,username,role:document.getElementById('uf_role').value,phone:document.getElementById('uf_phone').value.trim(),email:document.getElementById('uf_email').value.trim(),active:document.getElementById('uf_active').value==='true'};
    if(pass) data.password=pass;
    if(id) DB.update('users',id,data);
    else DB.push('users',{...data,id:DB.nextId('users','u'),password:pass,permissions:[]});
    addLog(id?'Edit User':'Add User','Admin',`${name}`);
    showToast(id?'User updated':'User added','success');closeModal();renderUsers();
  }},{label:'Cancel',cls:'btn-secondary',action:closeModal}]);
}

function deleteUser(id) {
  const u=DB.find('users',id);
  showConfirm('Delete User',`Delete user "${u.name}"?`,()=>{DB.remove('users',id);addLog('Delete User','Admin',`${u.name}`);showToast('User deleted','success');renderUsers();});
}

const ALL_PERMS = {
  crm: [
    {id:'view_enquiry',label:'View Enquiry'},
    {id:'add_enquiry',label:'Add Enquiry'},
    {id:'edit_enquiry',label:'Edit Enquiry'},
    {id:'delete_enquiry',label:'Delete Enquiry'},
    {id:'crm_reports',label:'CRM Reports'}
  ],
  stock: [
    {id:'view_stock',label:'View Stock'},
    {id:'add_material',label:'Add/Edit Material'},
    {id:'inward_entry',label:'Inward Entry'},
    {id:'outward_entry',label:'Outward Entry'},
    {id:'approve_transactions',label:'Approve Transactions'},
    {id:'stock_reports',label:'Stock Reports'}
  ],
  system: [
    {id:'user_management',label:'User Management'},
    {id:'approval_delegation',label:'Approval Delegation'},
    {id:'backup_restore',label:'Backup & Restore'},
    {id:'activity_logs',label:'Activity Logs'}
  ]
};

function managePermissions(uid) {
  const u=DB.find('users',uid);
  const perms=u.permissions||[];
  openModal(`Permissions – ${u.name}`,`
    <div class="perm-section">
      <div class="perm-section-title"><i class="fas fa-address-book"></i> CRM Permissions</div>
      <div class="perm-grid">${ALL_PERMS.crm.map(p=>`<label class="perm-item"><input type="checkbox" id="perm_${p.id}" ${perms.includes(p.id)?'checked':''}><span>${p.label}</span></label>`).join('')}</div>
    </div>
    <div class="perm-section">
      <div class="perm-section-title"><i class="fas fa-warehouse"></i> Stock Permissions</div>
      <div class="perm-grid">${ALL_PERMS.stock.map(p=>`<label class="perm-item"><input type="checkbox" id="perm_${p.id}" ${perms.includes(p.id)?'checked':''}><span>${p.label}</span></label>`).join('')}</div>
    </div>
    <div class="perm-section">
      <div class="perm-section-title"><i class="fas fa-cog"></i> System Permissions</div>
      <div class="perm-grid">${ALL_PERMS.system.map(p=>`<label class="perm-item"><input type="checkbox" id="perm_${p.id}" ${perms.includes(p.id)?'checked':''}><span>${p.label}</span></label>`).join('')}</div>
    </div>
    <div style="margin-top:0.75rem;display:flex;gap:0.5rem">
      <button class="btn btn-secondary btn-sm" onclick="selectAllPerms(true)">Select All</button>
      <button class="btn btn-secondary btn-sm" onclick="selectAllPerms(false)">Clear All</button>
    </div>
  `,[{label:'Save Permissions',cls:'btn-primary',action:()=>{
    const allP=[...ALL_PERMS.crm,...ALL_PERMS.stock,...ALL_PERMS.system];
    const selected=allP.filter(p=>document.getElementById('perm_'+p.id)?.checked).map(p=>p.id);
    DB.update('users',uid,{permissions:selected});
    addLog('Update Permissions','Admin',`Permissions updated for ${u.name}`);
    showToast('Permissions saved','success');closeModal();renderUsers();
  }},{label:'Cancel',cls:'btn-secondary',action:closeModal}],'modal-lg');
}

function selectAllPerms(val){const allP=[...ALL_PERMS.crm,...ALL_PERMS.stock,...ALL_PERMS.system];allP.forEach(p=>{const el=document.getElementById('perm_'+p.id);if(el) el.checked=val;});}

// ============ ROLES ============
function renderRoles() {
  if(!checkPerm('user_management')) return;
  const roles=DB.get('roles');
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-shield-alt"></i> Roles & Permissions</div><button class="btn btn-primary" onclick="openRoleForm()"><i class="fas fa-plus"></i> Add Custom Role</button></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem">
    ${roles.map(r=>`<div class="card">
      <div class="card-header"><div class="card-title">${r.name}</div>${!['manager','staff','viewer'].includes(r.id)?`<button class="btn-icon-sm" style="color:var(--danger)" onclick="deleteRole('${r.id}')"><i class="fas fa-trash"></i></button>`:'<span class="badge badge-booked">Built-in</span>'}
      </div>
      <p style="color:var(--text2);font-size:0.84rem">${r.description}</p>
      <div style="margin-top:0.75rem"><div style="font-size:0.78rem;color:var(--text3)">Users with this role:</div>
      ${DB.get('users').filter(u=>u.role===r.id).map(u=>`<span style="display:inline-block;background:var(--bg3);border-radius:20px;padding:2px 10px;font-size:0.77rem;margin:2px">${u.name}</span>`).join('')||'<span style="font-size:0.78rem;color:var(--text3)">None</span>'}
      </div>
    </div>`).join('')}
    </div>`;
}

function openRoleForm(){openModal('Add Custom Role',`<div class="form-grid"><div class="form-group"><label>Role Name *</label><input type="text" id="rf_name" placeholder="e.g. Site Supervisor"></div><div class="form-group"><label>Description</label><input type="text" id="rf_desc"></div></div>`,[{label:'Add Role',cls:'btn-primary',action:()=>{const name=document.getElementById('rf_name').value.trim();if(!name){showToast('Name required','error');return;}const id=name.toLowerCase().replace(/\s+/g,'_');DB.push('roles',{id,name,description:document.getElementById('rf_desc').value.trim()});showToast('Role added','success');closeModal();renderRoles();}},{label:'Cancel',cls:'btn-secondary',action:closeModal}]);}
function deleteRole(id){const r=DB.find('roles',id);showConfirm('Delete Role',`Delete role "${r.name}"?`,()=>{DB.remove('roles',id);showToast('Deleted','success');renderRoles();});}

// ============ APPROVAL DELEGATION ============
function renderDelegation() {
  if(!checkPerm('approval_delegation')) return;
  const delegations=DB.get('approvalDelegations');
  const users=DB.get('users');
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-user-check"></i> Approval Delegation</div><button class="btn btn-primary" onclick="openDelegationForm()"><i class="fas fa-plus"></i> Add Delegation</button></div>
    <div class="card">
      <div class="alert alert-info"><i class="fas fa-info-circle"></i> Delegation allows non-manager users to approve stock transactions during specified periods.</div>
      ${delegations.length?delegations.map(d=>{const u=users.find(x=>x.id===d.userId);const today=todayStr();const active=(!d.startDate||d.startDate<=today)&&(!d.endDate||d.endDate>=today);return `<div class="delegate-row"><div class="delegate-info"><strong>${u?u.name:'Unknown'}</strong> can approve transactions <span class="badge badge-${active?'approved':'cold'}">${active?'Active':'Inactive'}</span></div><div class="delegate-dates">${d.startDate||'Always'} → ${d.endDate||'No End'}</div><button class="btn btn-sm btn-danger" onclick="removeDelegation('${d.id}')"><i class="fas fa-trash"></i></button></div>`;}).join(''):
      '<div class="empty-state"><i class="fas fa-user-check"></i><p>No delegations set</p></div>'}
    </div>`;
}

function openDelegationForm(){
  const users=DB.get('users').filter(u=>u.id!==currentUser.id);
  openModal('Add Approval Delegation',`<div class="form-grid"><div class="form-group"><label>Delegate To *</label><select id="del_user"><option value="">-- Select User --</option>${users.map(u=>`<option value="${u.id}">${u.name} (${u.role})</option>`).join('')}</select></div><div class="form-group"><label>Start Date</label><input type="date" id="del_start" value="${todayStr()}"></div><div class="form-group"><label>End Date</label><input type="date" id="del_end"></div><div class="form-group form-col-full"><div class="alert alert-warning"><i class="fas fa-exclamation-triangle"></i> The selected user will be able to approve/reject stock transactions during the specified period.</div></div></div>`,
  [{label:'Add Delegation',cls:'btn-primary',action:()=>{const uid=document.getElementById('del_user').value;if(!uid){showToast('Select user','error');return;}DB.push('approvalDelegations',{id:'d'+Date.now(),userId:uid,startDate:document.getElementById('del_start').value,endDate:document.getElementById('del_end').value,createdBy:currentUser.id,createdAt:new Date().toISOString()});addLog('Add Delegation','Admin',`Delegation to ${DB.find('users',uid)?.name}`);showToast('Delegation added','success');closeModal();renderDelegation();}},{label:'Cancel',cls:'btn-secondary',action:closeModal}]);
}
function removeDelegation(id){showConfirm('Remove Delegation','Remove this delegation?',()=>{DB.remove('approvalDelegations',id);showToast('Removed','success');renderDelegation();});}

// ============ ACTIVITY LOGS ============
function renderLogs() {
  if(!checkPerm('activity_logs')){document.getElementById('pageContent').innerHTML='<div class="empty-state"><i class="fas fa-lock"></i><p>Access Denied</p></div>';return;}
  const logs=DB.get('logs').slice(0,200);
  const users=DB.get('users');
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-history"></i> Activity Logs</div><button class="btn btn-secondary btn-sm" onclick="clearLogs()"><i class="fas fa-trash"></i> Clear Old Logs</button></div>
    <div class="card">
      <div style="margin-bottom:1rem"><input type="text" placeholder="Search logs..." id="logSearch" oninput="filterLogs()" style="max-width:300px"></div>
      <div id="logList">
      ${logs.map(l=>{const u=users.find(x=>x.id===l.userId);return `<div class="log-entry"><div class="log-time">${formatDateTime(l.timestamp)}</div><div class="log-action"><strong>${l.action}</strong> <span style="color:var(--text3)">[${l.module}]</span> – ${l.detail}</div><div class="log-user">${u?u.name:'System'}</div></div>`;}).join('')}
      </div>
    </div>`;
}

function filterLogs(){const s=(document.getElementById('logSearch')?.value||'').toLowerCase();const logs=DB.get('logs').filter(l=>l.action.toLowerCase().includes(s)||l.detail.toLowerCase().includes(s)||l.module.toLowerCase().includes(s));const users=DB.get('users');const el=document.getElementById('logList');if(el) el.innerHTML=logs.map(l=>{const u=users.find(x=>x.id===l.userId);return `<div class="log-entry"><div class="log-time">${formatDateTime(l.timestamp)}</div><div class="log-action"><strong>${l.action}</strong> <span style="color:var(--text3)">[${l.module}]</span> – ${l.detail}</div><div class="log-user">${u?u.name:'System'}</div></div>`;}).join('');}
function clearLogs(){showConfirm('Clear Logs','Clear all activity logs older than 7 days?',()=>{const keep=DB.get('logs').filter(l=>{const diff=(Date.now()-new Date(l.timestamp))/86400000;return diff<=7;});DB.set('logs',keep);showToast('Old logs cleared','success');renderLogs();});}

// ============ BACKUP / RESTORE ============
function renderBackup() {
  if(!checkPerm('backup_restore')){document.getElementById('pageContent').innerHTML='<div class="empty-state"><i class="fas fa-lock"></i><p>Access Denied</p></div>';return;}
  const keys=['users','roles','enquiries','projects','sites','materials','stock','transactions','contractors','vendors','approvalDelegations','logs'];
  document.getElementById('pageContent').innerHTML=`
    <div class="page-header"><div class="page-title"><i class="fas fa-database"></i> Backup & Restore</div></div>
    <div class="dash-grid">
      <div class="card">
        <div class="card-header"><div class="card-title"><i class="fas fa-download"></i> Backup Data</div></div>
        <p style="color:var(--text2);margin-bottom:1rem;font-size:0.88rem">Download a complete backup of all ERP data as JSON file.</p>
        <div style="margin-bottom:1rem">
        ${keys.map(k=>{const d=DB.get(k)||[];return `<div class="info-box"><span class="info-label">${k}</span><span class="info-val">${Array.isArray(d)?d.length+' records':'OK'}</span></div>`;}).join('')}
        </div>
        <button class="btn btn-primary btn-lg" onclick="doBackup()"><i class="fas fa-download"></i> Download Backup</button>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title"><i class="fas fa-upload"></i> Restore Data</div></div>
        <div class="alert alert-danger"><i class="fas fa-exclamation-triangle"></i> <strong>Warning:</strong> Restoring will REPLACE all existing data.</div>
        <div class="form-group" style="margin:1rem 0"><label>Select Backup JSON File</label><input type="file" id="restoreFile" accept=".json"></div>
        <button class="btn btn-danger btn-lg" onclick="doRestore()"><i class="fas fa-upload"></i> Restore from File</button>
      </div>
    </div>`;
}

function doBackup(){
  const keys=['users','roles','enquiries','projects','sites','materials','stock','transactions','contractors','vendors','approvalDelegations','logs'];
  const backup={version:'1.0',timestamp:new Date().toISOString(),data:{}};
  keys.forEach(k=>backup.data[k]=DB.get(k));
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`ssg_backup_${todayStr()}.json`;a.click();
  addLog('Data Backup','System','Backup downloaded');
  showToast('Backup downloaded','success');
}

function doRestore(){
  const file=document.getElementById('restoreFile')?.files[0];
  if(!file){showToast('Select a backup file','error');return;}
  showConfirm('Restore Data','This will REPLACE all current data with the backup. Are you sure?',()=>{
    const reader=new FileReader();
    reader.onload=e=>{
      try{
        const backup=JSON.parse(e.target.result);
        if(!backup.data){showToast('Invalid backup file','error');return;}
        Object.entries(backup.data).forEach(([k,v])=>DB.set(k,v));
        addLog('Data Restore','System','Data restored from backup');
        showToast('Data restored successfully! Refreshing...','success');
        setTimeout(()=>location.reload(),1500);
      }catch{showToast('Invalid JSON file','error');}
    };
    reader.readAsText(file);
  });
}

// ============ MODAL HELPERS ============
function openModal(title, body, buttons=[], size='') {
  document.getElementById('modalTitle').textContent=title;
  document.getElementById('modalBody').innerHTML=body;
  const footer=document.getElementById('modalFooter');
  footer.innerHTML='';
  buttons.forEach(b=>{
    const btn=document.createElement('button');
    btn.className=`btn ${b.cls||''}`;
    btn.innerHTML=b.label;
    btn.onclick=b.action;
    footer.appendChild(btn);
  });
  const box=document.getElementById('modalBox');
  box.className='modal-box'+(size?' '+size:'');
  document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeModal(event) {
  if(event&&event.target!==document.getElementById('modalOverlay')) return;
  document.getElementById('modalOverlay').classList.add('hidden');
}

let confirmCallback=null;
function showConfirm(title, msg, cb) {
  document.getElementById('confirmTitle').textContent=title;
  document.getElementById('confirmMsg').textContent=msg;
  confirmCallback=cb;
  document.getElementById('confirmOverlay').classList.remove('hidden');
  document.getElementById('confirmYes').onclick=()=>{closeConfirm();if(confirmCallback) confirmCallback();};
}
function closeConfirm(){document.getElementById('confirmOverlay').classList.add('hidden');confirmCallback=null;}

// ============ TOAST ============
function showToast(msg, type='info') {
  const icons={success:'fas fa-check-circle',error:'fas fa-times-circle',warning:'fas fa-exclamation-triangle',info:'fas fa-info-circle'};
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<i class="toast-icon ${icons[type]||icons.info}"></i><span>${msg}</span>`;
  document.getElementById('toastContainer').appendChild(t);
  setTimeout(()=>t.remove(),3500);
}

// ============ DARK MODE ============
function toggleDarkMode() {
  document.body.classList.toggle('light-mode');
  const icon=document.getElementById('darkModeIcon');
  icon.className=document.body.classList.contains('light-mode')?'fas fa-sun':'fas fa-moon';
  localStorage.setItem('ssg_theme',document.body.classList.contains('light-mode')?'light':'dark');
}

function applyTheme() {
  if(localStorage.getItem('ssg_theme')==='light'){
    document.body.classList.add('light-mode');
    const icon=document.getElementById('darkModeIcon');
    if(icon) icon.className='fas fa-sun';
  }
}

// ============ CALCULATOR ============
let calcState={display:'0',prev:null,op:null,newNum:true};
function showCalculator(){document.getElementById('calcPanel').classList.toggle('hidden');}
function calcUpdate(){document.getElementById('calcDisplay').textContent=calcState.display;}
function calcNum(n){if(calcState.newNum){calcState.display=n;calcState.newNum=false;}else{calcState.display=calcState.display==='0'?n:calcState.display+n;}calcUpdate();}
function calcDot(){if(calcState.newNum){calcState.display='0.';calcState.newNum=false;}else if(!calcState.display.includes('.'))calcState.display+='.';calcUpdate();}
function calcClear(){calcState={display:'0',prev:null,op:null,newNum:true};calcUpdate();}
function calcSign(){calcState.display=String(-parseFloat(calcState.display));calcUpdate();}
function calcPercent(){calcState.display=String(parseFloat(calcState.display)/100);calcUpdate();}
function calcOp(op){calcState.prev=parseFloat(calcState.display);calcState.op=op;calcState.newNum=true;}
function calcEqual(){if(calcState.op&&calcState.prev!==null){const cur=parseFloat(calcState.display);let res=calcState.prev;if(calcState.op==='+')res+=cur;else if(calcState.op==='-')res-=cur;else if(calcState.op==='*')res*=cur;else if(calcState.op==='/')res=cur!==0?res/cur:0;calcState.display=String(parseFloat(res.toFixed(8)));calcState.op=null;calcState.prev=null;calcState.newNum=true;calcUpdate();}}

// ============ CSV EXPORT ============
function downloadCSV(rows, filename) {
  const csv=rows.map(r=>r.map(c=>`"${String(c||'').replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob=new Blob([csv],{type:'text/csv'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();
}

// ============ DATE HELPERS ============
function formatDateTime(iso){try{const d=new Date(iso);return d.toLocaleDateString('en-IN')+' '+d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});}catch{return iso||'';}}

// ============ INIT ============
(function() {
  initData();
  applyTheme();
  const sid=sessionStorage.getItem('ssg_session');
  if(sid){const u=DB.find('users',sid);if(u&&u.active){currentUser=u;document.getElementById('loginScreen').classList.add('hidden');document.getElementById('mainApp').classList.remove('hidden');initApp();}}
  // Login on Enter
  document.addEventListener('keydown', e => {
    if(e.key==='Escape'){closeModal();closeConfirm();}
  });
  // Close notif on outside click
  document.addEventListener('click', e => {
    const notifPanel=document.getElementById('notifPanel');
    if(notifPanel&&!notifPanel.classList.contains('hidden')&&!e.target.closest('.notif-bell')&&!e.target.closest('.notif-panel')) notifPanel.classList.add('hidden');
  });
})();
