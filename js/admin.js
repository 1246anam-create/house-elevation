/* ========================================
   MODERNELEVATE - ADMIN PANEL JAVASCRIPT
   ======================================== */

'use strict';

// ==========================================
// DATA STORE
// ==========================================
const Store = {
    _key: 'modernelevate_admin',

    _defaults: {
        password: 'admin123',
        clients: [],
        projects: [],
        appointments: [],
        nextId: 1
    },

    _get() {
        try {
            const raw = localStorage.getItem(this._key);
            if (raw) {
                const data = JSON.parse(raw);
                // Merge with defaults to handle missing keys
                return { ...this._defaults, ...data };
            }
        } catch (e) { /* ignore */ }
        return { ...this._defaults };
    },

    _save(data) {
        localStorage.setItem(this._key, JSON.stringify(data));
    },

    getPassword() { return this._get().password; },

    setPassword(newPwd) {
        const data = this._get();
        data.password = newPwd;
        this._save(data);
    },

    getClients() { return this._get().clients; },

    getClient(id) {
        return this.getClients().find(c => c.id === id) || null;
    },

    addClient(client) {
        const data = this._get();
        client.id = data.nextId++;
        client.createdAt = new Date().toISOString().split('T')[0];
        data.clients.push(client);
        this._save(data);
        return client;
    },

    updateClient(id, updates) {
        const data = this._get();
        const idx = data.clients.findIndex(c => c.id === id);
        if (idx === -1) return null;
        data.clients[idx] = { ...data.clients[idx], ...updates };
        this._save(data);
        return data.clients[idx];
    },

    deleteClient(id) {
        const data = this._get();
        data.clients = data.clients.filter(c => c.id !== id);
        // Also remove related projects & appointments
        data.projects = data.projects.filter(p => p.clientId !== id);
        data.appointments = data.appointments.filter(a => a.clientId !== id);
        this._save(data);
    },

    getProjects() { return this._get().projects; },

    addProject(project) {
        const data = this._get();
        project.id = data.nextId++;
        project.createdAt = new Date().toISOString().split('T')[0];
        data.projects.push(project);
        this._save(data);
        return project;
    },

    updateProject(id, updates) {
        const data = this._get();
        const idx = data.projects.findIndex(p => p.id === id);
        if (idx === -1) return null;
        data.projects[idx] = { ...data.projects[idx], ...updates };
        this._save(data);
        return data.projects[idx];
    },

    deleteProject(id) {
        const data = this._get();
        data.projects = data.projects.filter(p => p.id !== id);
        this._save(data);
    },

    getAppointments() { return this._get().appointments; },

    addAppointment(appt) {
        const data = this._get();
        appt.id = data.nextId++;
        data.appointments.push(appt);
        this._save(data);
        return appt;
    },

    updateAppointment(id, updates) {
        const data = this._get();
        const idx = data.appointments.findIndex(a => a.id === id);
        if (idx === -1) return null;
        data.appointments[idx] = { ...data.appointments[idx], ...updates };
        this._save(data);
        return data.appointments[idx];
    },

    deleteAppointment(id) {
        const data = this._get();
        data.appointments = data.appointments.filter(a => a.id !== id);
        this._save(data);
    },

    getNextId() { return this._get().nextId; },

    resetAll() {
        localStorage.removeItem(this._key);
    },

    exportAll() {
        return JSON.stringify(this._get(), null, 2);
    }
};


// ==========================================
// UI CONTROLLER
// ==========================================
const App = {
    currentPage: 'dashboard',
    deleteContext: null, // { type, id }

    // DOM refs
    els: {},

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.checkAuth();
    },

    cacheDOM() {
        const $ = (sel) => document.querySelector(sel);
        const $$ = (sel) => document.querySelectorAll(sel);

        this.els = {
            loginScreen: $('#loginScreen'),
            adminLayout: $('#adminLayout'),
            loginForm: $('#loginForm'),
            loginPassword: $('#loginPassword'),
            loginError: $('#loginError'),

            logoutBtn: $('#logoutBtn'),
            sidebarOverlay: $('#sidebarOverlay'),
            sidebarClose: $('#sidebarClose'),
            topbarHamburger: $('#topbarHamburger'),
            sidebarLinks: $$('.sidebar__link[data-page]'),
            dashMoreLinks: $$('.dash-card__more'),

            // Pages
            pages: $$('.page'),

            // Dashboard
            statClients: $('#statClients'),
            statProjects: $('#statProjects'),
            statAppointments: $('#statAppointments'),
            statRevenue: $('#statRevenue'),
            recentClientsBody: $('#recentClientsBody'),
            upcomingApptsBody: $('#upcomingApptsBody'),

            // Clients
            clientsBody: $('#clientsBody'),
            clientSearch: $('#clientSearch'),
            clientCount: $('#clientCount'),
            addClientBtn: $('#addClientBtn'),
            clientModal: $('#clientModal'),
            clientModalTitle: $('#clientModalTitle'),
            clientForm: $('#clientForm'),
            clientId: $('#clientId'),
            clientName: $('#clientName'),
            clientEmail: $('#clientEmail'),
            clientPhone: $('#clientPhone'),
            clientAddress: $('#clientAddress'),
            clientNotes: $('#clientNotes'),
            clientSaveBtn: $('#clientSaveBtn'),

            // Projects
            projectsBody: $('#projectsBody'),
            projectSearch: $('#projectSearch'),
            projectStatusFilter: $('#projectStatusFilter'),
            projectCount: $('#projectCount'),
            addProjectBtn: $('#addProjectBtn'),
            projectModal: $('#projectModal'),
            projectModalTitle: $('#projectModalTitle'),
            projectForm: $('#projectForm'),
            projectId: $('#projectId'),
            projectClient: $('#projectClient'),
            projectTitle: $('#projectTitle'),
            projectDesc: $('#projectDesc'),
            projectStatus: $('#projectStatus'),
            projectBudget: $('#projectBudget'),
            projectSaveBtn: $('#projectSaveBtn'),

            // Appointments
            appointmentsBody: $('#appointmentsBody'),
            apptSearch: $('#apptSearch'),
            apptStatusFilter: $('#apptStatusFilter'),
            apptCount: $('#apptCount'),
            addApptBtn: $('#addApptBtn'),
            apptModal: $('#apptModal'),
            apptModalTitle: $('#apptModalTitle'),
            apptForm: $('#apptForm'),
            apptId: $('#apptId'),
            apptClient: $('#apptClient'),
            apptDate: $('#apptDate'),
            apptTime: $('#apptTime'),
            apptType: $('#apptType'),
            apptStatus: $('#apptStatus'),
            apptNotes: $('#apptNotes'),
            apptSaveBtn: $('#apptSaveBtn'),

            // Confirm modal
            confirmModal: $('#confirmModal'),
            confirmMsg: $('#confirmMsg'),
            confirmDeleteBtn: $('#confirmDeleteBtn'),

            // Settings
            passwordForm: $('#passwordForm'),
            currentPassword: $('#currentPassword'),
            newPassword: $('#newPassword'),
            passwordSuccess: $('#passwordSuccess'),
            exportDataBtn: $('#exportDataBtn'),
            exportSuccess: $('#exportSuccess'),
            resetDataBtn: $('#resetDataBtn'),

            globalSearch: $('#globalSearch'),

            // All modal closes
            modalCloses: $$('.modal__close'),
            modalCancels: $$('.modal__cancel'),
            modalOverlays: $$('.modal-overlay'),
        };
    },

    bindEvents() {
        const els = this.els;

        // Login
        els.loginForm.addEventListener('submit', (e) => this.handleLogin(e));

        // Logout
        els.logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // Sidebar navigation
        els.sidebarLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo(link.dataset.page);
                if (window.innerWidth <= 768) {
                    this.closeSidebar();
                }
            });
        });

        // Dashboard "View All" links
        els.dashMoreLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo(link.dataset.page);
            });
        });

        // Sidebar toggle
        els.topbarHamburger.addEventListener('click', () => this.openSidebar());
        els.sidebarClose.addEventListener('click', () => this.closeSidebar());
        els.sidebarOverlay.addEventListener('click', () => this.closeSidebar());

        // Client modal
        els.addClientBtn.addEventListener('click', () => this.openClientModal());
        els.clientForm.addEventListener('submit', (e) => this.handleClientSave(e));

        // Project modal
        els.addProjectBtn.addEventListener('click', () => this.openProjectModal());
        els.projectForm.addEventListener('submit', (e) => this.handleProjectSave(e));

        // Appointment modal
        els.addApptBtn.addEventListener('click', () => this.openApptModal());
        els.apptForm.addEventListener('submit', (e) => this.handleApptSave(e));

        // Confirm delete
        els.confirmDeleteBtn.addEventListener('click', () => this.handleConfirmDelete());

        // Search & filters
        els.clientSearch.addEventListener('input', () => this.renderClients());
        els.projectSearch.addEventListener('input', () => this.renderProjects());
        els.projectStatusFilter.addEventListener('change', () => this.renderProjects());
        els.apptSearch.addEventListener('input', () => this.renderAppointments());
        els.apptStatusFilter.addEventListener('change', () => this.renderAppointments());

        // Global search
        els.globalSearch.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            if (q) {
                this.navigateTo('clients');
                els.clientSearch.value = q;
                this.renderClients();
            }
        });

        // Settings
        els.passwordForm.addEventListener('submit', (e) => this.handlePasswordChange(e));
        els.exportDataBtn.addEventListener('click', () => this.exportData());
        els.resetDataBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete ALL data? This cannot be undone.')) {
                Store.resetAll();
                this.renderAll();
                alert('All data has been reset.');
            }
        });

        // Close modals
        els.modalCloses.forEach(btn => {
            btn.addEventListener('click', () => this.closeAllModals());
        });
        els.modalCancels.forEach(btn => {
            btn.addEventListener('click', () => this.closeAllModals());
        });
        els.modalOverlays.forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) this.closeAllModals();
            });
        });

        // Keyboard: Escape to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeAllModals();
        });
    },

    // ==========================================
    // AUTHENTICATION
    // ==========================================
    checkAuth() {
        const authed = sessionStorage.getItem('modernelevate_authed');
        if (authed === 'true') {
            this.showAdmin();
        }
    },

    handleLogin(e) {
        e.preventDefault();
        const pwd = this.els.loginPassword.value;
        if (pwd === Store.getPassword()) {
            sessionStorage.setItem('modernelevate_authed', 'true');
            this.showAdmin();
        } else {
            this.els.loginError.style.display = 'block';
            this.els.loginPassword.value = '';
            this.els.loginPassword.focus();
        }
    },

    logout() {
        sessionStorage.removeItem('modernelevate_authed');
        this.els.loginScreen.style.display = 'flex';
        this.els.adminLayout.style.display = 'none';
        this.els.loginPassword.value = '';
        this.els.loginError.style.display = 'none';
    },

    showAdmin() {
        this.els.loginScreen.style.display = 'none';
        this.els.adminLayout.style.display = 'flex';
        this.renderAll();
    },

    // ==========================================
    // NAVIGATION
    // ==========================================
    navigateTo(page) {
        this.currentPage = page;

        // Update sidebar links
        this.els.sidebarLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
        });

        // Show/hide pages
        this.els.pages.forEach(p => {
            p.classList.toggle('active', p.id === `page-${page}`);
        });

        // Render the page content
        switch (page) {
            case 'dashboard': this.renderDashboard(); break;
            case 'clients': this.renderClients(); break;
            case 'projects': this.renderProjects(); break;
            case 'appointments': this.renderAppointments(); break;
        }
    },

    // ==========================================
    // SIDEBAR
    // ==========================================
    openSidebar() {
        document.getElementById('sidebar').classList.add('open');
        this.els.sidebarOverlay.classList.add('open');
    },

    closeSidebar() {
        document.getElementById('sidebar').classList.remove('open');
        this.els.sidebarOverlay.classList.remove('open');
    },

    // ==========================================
    // RENDER ALL (initial load)
    // ==========================================
    renderAll() {
        // Populate client dropdowns in modals
        this.populateClientDropdowns();
        // Render dashboard
        this.renderDashboard();
        this.renderClients();
        this.renderProjects();
        this.renderAppointments();
    },

    // ==========================================
    // DASHBOARD
    // ==========================================
    renderDashboard() {
        const clients = Store.getClients();
        const projects = Store.getProjects();
        const appointments = Store.getAppointments();

        // Stats
        this.els.statClients.textContent = clients.length;
        this.els.statProjects.textContent = projects.length;
        this.els.statAppointments.textContent = appointments.length;

        const totalRevenue = projects
            .filter(p => p.status === 'completed' && p.budget)
            .reduce((sum, p) => sum + parseFloat(p.budget || 0), 0);
        this.els.statRevenue.textContent = `$${totalRevenue.toLocaleString()}`;

        // Recent clients (last 5)
        const recentClients = [...clients].reverse().slice(0, 5);
        if (recentClients.length) {
            this.els.recentClientsBody.innerHTML = recentClients.map(c => `
                <tr>
                    <td>${this.esc(c.name)}</td>
                    <td>${this.esc(c.email)}</td>
                    <td>${c.createdAt || '-'}</td>
                </tr>
            `).join('');
        } else {
            this.els.recentClientsBody.innerHTML = '<tr><td colspan="3" class="empty-msg">No clients yet.</td></tr>';
        }

        // Upcoming appointments (next 5)
        const today = new Date().toISOString().split('T')[0];
        const upcoming = appointments
            .filter(a => a.status === 'scheduled' && a.date >= today)
            .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
            .slice(0, 5);

        if (upcoming.length) {
            this.els.upcomingApptsBody.innerHTML = upcoming.map(a => {
                const client = Store.getClient(a.clientId);
                const clientName = client ? client.name : 'Unknown';
                return `
                    <tr>
                        <td>${this.esc(clientName)}</td>
                        <td>${this.formatDate(a.date)}</td>
                        <td>${this.esc(a.type)}</td>
                    </tr>
                `;
            }).join('');
        } else {
            this.els.upcomingApptsBody.innerHTML = '<tr><td colspan="3" class="empty-msg">No upcoming appointments.</td></tr>';
        }
    },

    // ==========================================
    // CLIENTS
    // ==========================================
    renderClients() {
        const search = this.els.clientSearch.value.trim().toLowerCase();
        let clients = Store.getClients();

        if (search) {
            clients = clients.filter(c =>
                c.name.toLowerCase().includes(search) ||
                c.email.toLowerCase().includes(search) ||
                (c.phone && c.phone.includes(search))
            );
        }

        const projects = Store.getProjects();
        const sorted = [...clients].reverse();

        this.els.clientCount.textContent = `${sorted.length} client${sorted.length !== 1 ? 's' : ''}`;

        if (sorted.length) {
            this.els.clientsBody.innerHTML = sorted.map(c => {
                const projectCount = projects.filter(p => p.clientId === c.id).length;
                return `
                    <tr>
                        <td><strong>${this.esc(c.name)}</strong></td>
                        <td>${this.esc(c.email)}</td>
                        <td>${c.phone ? this.esc(c.phone) : '-'}</td>
                        <td>${projectCount}</td>
                        <td>${c.createdAt || '-'}</td>
                        <td>
                            <div class="action-btns">
                                <button class="action-btn action-btn--edit" data-action="edit-client" data-id="${c.id}" title="Edit">
                                    <i class="fas fa-pen"></i>
                                </button>
                                <button class="action-btn action-btn--delete" data-action="delete-client" data-id="${c.id}" title="Delete">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            // Bind action buttons
            this.els.clientsBody.querySelectorAll('[data-action="edit-client"]').forEach(btn => {
                btn.addEventListener('click', () => this.openClientModal(parseInt(btn.dataset.id)));
            });
            this.els.clientsBody.querySelectorAll('[data-action="delete-client"]').forEach(btn => {
                btn.addEventListener('click', () => this.confirmDelete('client', parseInt(btn.dataset.id)));
            });
        } else {
            this.els.clientsBody.innerHTML = '<tr><td colspan="6" class="empty-msg">No clients found. Add your first client!</td></tr>';
        }
    },

    openClientModal(id) {
        const els = this.els;
        els.clientForm.reset();
        els.clientId.value = '';

        if (id) {
            const client = Store.getClient(id);
            if (!client) return;
            els.clientModalTitle.textContent = 'Edit Client';
            els.clientSaveBtn.textContent = 'Update Client';
            els.clientId.value = client.id;
            els.clientName.value = client.name;
            els.clientEmail.value = client.email;
            els.clientPhone.value = client.phone || '';
            els.clientAddress.value = client.address || '';
            els.clientNotes.value = client.notes || '';
        } else {
            els.clientModalTitle.textContent = 'Add Client';
            els.clientSaveBtn.textContent = 'Save Client';
        }

        els.clientModal.classList.add('active');
    },

    handleClientSave(e) {
        e.preventDefault();
        const els = this.els;
        const id = els.clientId.value ? parseInt(els.clientId.value) : null;
        const data = {
            name: els.clientName.value.trim(),
            email: els.clientEmail.value.trim(),
            phone: els.clientPhone.value.trim(),
            address: els.clientAddress.value.trim(),
            notes: els.clientNotes.value.trim()
        };

        if (!data.name || !data.email) return;

        if (id) {
            Store.updateClient(id, data);
        } else {
            Store.addClient(data);
        }

        this.closeAllModals();
        this.populateClientDropdowns();
        this.renderClients();
        this.renderDashboard();
    },

    // ==========================================
    // PROJECTS
    // ==========================================
    renderProjects() {
        const search = this.els.projectSearch.value.trim().toLowerCase();
        const statusFilter = this.els.projectStatusFilter.value;
        let projects = Store.getProjects();

        if (search) {
            projects = projects.filter(p =>
                p.title.toLowerCase().includes(search) ||
                (p.clientName && p.clientName.toLowerCase().includes(search))
            );
        }

        if (statusFilter !== 'all') {
            projects = projects.filter(p => p.status === statusFilter);
        }

        // Attach client names
        const clients = Store.getClients();
        projects = projects.map(p => {
            const client = clients.find(c => c.id === p.clientId);
            return { ...p, clientName: client ? client.name : 'Unknown' };
        });

        const sorted = [...projects].reverse();
        this.els.projectCount.textContent = `${sorted.length} project${sorted.length !== 1 ? 's' : ''}`;

        if (sorted.length) {
            this.els.projectsBody.innerHTML = sorted.map(p => `
                <tr>
                    <td><strong>${this.esc(p.title)}</strong></td>
                    <td>${this.esc(p.clientName)}</td>
                    <td><span class="status-badge status-badge--${p.status}">${p.status}</span></td>
                    <td>${p.budget ? `$${parseFloat(p.budget).toLocaleString()}` : '-'}</td>
                    <td>${p.createdAt || '-'}</td>
                    <td>
                        <div class="action-btns">
                            <button class="action-btn action-btn--edit" data-action="edit-project" data-id="${p.id}" title="Edit">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button class="action-btn action-btn--delete" data-action="delete-project" data-id="${p.id}" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

            this.els.projectsBody.querySelectorAll('[data-action="edit-project"]').forEach(btn => {
                btn.addEventListener('click', () => this.openProjectModal(parseInt(btn.dataset.id)));
            });
            this.els.projectsBody.querySelectorAll('[data-action="delete-project"]').forEach(btn => {
                btn.addEventListener('click', () => this.confirmDelete('project', parseInt(btn.dataset.id)));
            });
        } else {
            this.els.projectsBody.innerHTML = '<tr><td colspan="6" class="empty-msg">No projects found.</td></tr>';
        }
    },

    openProjectModal(id) {
        const els = this.els;
        els.projectForm.reset();
        els.projectId.value = '';
        this.populateClientDropdowns();

        if (id) {
            const project = Store.getProjects().find(p => p.id === id);
            if (!project) return;
            els.projectModalTitle.textContent = 'Edit Project';
            els.projectSaveBtn.textContent = 'Update Project';
            els.projectId.value = project.id;
            els.projectClient.value = project.clientId;
            els.projectTitle.value = project.title;
            els.projectDesc.value = project.description || '';
            els.projectStatus.value = project.status || 'proposal';
            els.projectBudget.value = project.budget || '';
        } else {
            els.projectModalTitle.textContent = 'Add Project';
            els.projectSaveBtn.textContent = 'Save Project';
        }

        els.projectModal.classList.add('active');
    },

    handleProjectSave(e) {
        e.preventDefault();
        const els = this.els;
        const id = els.projectId.value ? parseInt(els.projectId.value) : null;
        const data = {
            clientId: parseInt(els.projectClient.value),
            title: els.projectTitle.value.trim(),
            description: els.projectDesc.value.trim(),
            status: els.projectStatus.value,
            budget: els.projectBudget.value ? parseFloat(els.projectBudget.value) : null
        };

        if (!data.clientId || !data.title) return;

        if (id) {
            Store.updateProject(id, data);
        } else {
            Store.addProject(data);
        }

        this.closeAllModals();
        this.renderProjects();
        this.renderDashboard();
    },

    // ==========================================
    // APPOINTMENTS
    // ==========================================
    renderAppointments() {
        const search = this.els.apptSearch.value.trim().toLowerCase();
        const statusFilter = this.els.apptStatusFilter.value;
        let appointments = Store.getAppointments();

        const clients = Store.getClients();

        // Attach client name
        appointments = appointments.map(a => {
            const client = clients.find(c => c.id === a.clientId);
            return { ...a, clientName: client ? client.name : 'Unknown' };
        });

        if (search) {
            appointments = appointments.filter(a =>
                a.clientName.toLowerCase().includes(search) ||
                a.type.toLowerCase().includes(search)
            );
        }

        if (statusFilter !== 'all') {
            appointments = appointments.filter(a => a.status === statusFilter);
        }

        // Sort by date descending, then time
        const sorted = [...appointments].sort((a, b) => {
            const dateCmp = b.date.localeCompare(a.date);
            if (dateCmp !== 0) return dateCmp;
            return b.time.localeCompare(a.time);
        });

        this.els.apptCount.textContent = `${sorted.length} appointment${sorted.length !== 1 ? 's' : ''}`;

        if (sorted.length) {
            this.els.appointmentsBody.innerHTML = sorted.map(a => `
                <tr>
                    <td><strong>${this.esc(a.clientName)}</strong></td>
                    <td>${this.formatDate(a.date)}</td>
                    <td>${this.formatTime(a.time)}</td>
                    <td>${this.esc(a.type)}</td>
                    <td><span class="status-badge status-badge--${a.status}">${a.status}</span></td>
                    <td>
                        <div class="action-btns">
                            <button class="action-btn action-btn--edit" data-action="edit-appt" data-id="${a.id}" title="Edit">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button class="action-btn action-btn--delete" data-action="delete-appt" data-id="${a.id}" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

            this.els.appointmentsBody.querySelectorAll('[data-action="edit-appt"]').forEach(btn => {
                btn.addEventListener('click', () => this.openApptModal(parseInt(btn.dataset.id)));
            });
            this.els.appointmentsBody.querySelectorAll('[data-action="delete-appt"]').forEach(btn => {
                btn.addEventListener('click', () => this.confirmDelete('appointment', parseInt(btn.dataset.id)));
            });
        } else {
            this.els.appointmentsBody.innerHTML = '<tr><td colspan="6" class="empty-msg">No appointments found.</td></tr>';
        }
    },

    openApptModal(id) {
        const els = this.els;
        els.apptForm.reset();
        els.apptId.value = '';
        this.populateClientDropdowns();

        if (id) {
            const appt = Store.getAppointments().find(a => a.id === id);
            if (!appt) return;
            els.apptModalTitle.textContent = 'Edit Appointment';
            els.apptSaveBtn.textContent = 'Update Appointment';
            els.apptId.value = appt.id;
            els.apptClient.value = appt.clientId;
            els.apptDate.value = appt.date;
            els.apptTime.value = appt.time;
            els.apptType.value = appt.type;
            els.apptStatus.value = appt.status;
            els.apptNotes.value = appt.notes || '';
        } else {
            els.apptModalTitle.textContent = 'Add Appointment';
            els.apptSaveBtn.textContent = 'Save Appointment';
            // Set default date to today
            els.apptDate.value = new Date().toISOString().split('T')[0];
            els.apptTime.value = '10:00';
        }

        els.apptModal.classList.add('active');
    },

    handleApptSave(e) {
        e.preventDefault();
        const els = this.els;
        const id = els.apptId.value ? parseInt(els.apptId.value) : null;
        const data = {
            clientId: parseInt(els.apptClient.value),
            date: els.apptDate.value,
            time: els.apptTime.value,
            type: els.apptType.value,
            status: els.apptStatus.value,
            notes: els.apptNotes.value.trim()
        };

        if (!data.clientId || !data.date || !data.time) return;

        if (id) {
            Store.updateAppointment(id, data);
        } else {
            Store.addAppointment(data);
        }

        this.closeAllModals();
        this.renderAppointments();
        this.renderDashboard();
    },

    // ==========================================
    // CONFIRM DELETE
    // ==========================================
    confirmDelete(type, id) {
        this.deleteContext = { type, id };

        const labels = { client: 'client', project: 'project', appointment: 'appointment' };
        this.els.confirmMsg.textContent = `Are you sure you want to delete this ${labels[type] || 'item'}? This action cannot be undone.`;
        this.els.confirmModal.classList.add('active');
    },

    handleConfirmDelete() {
        if (!this.deleteContext) return;
        const { type, id } = this.deleteContext;

        switch (type) {
            case 'client': Store.deleteClient(id); this.renderClients(); break;
            case 'project': Store.deleteProject(id); this.renderProjects(); break;
            case 'appointment': Store.deleteAppointment(id); this.renderAppointments(); break;
        }

        this.renderDashboard();
        this.populateClientDropdowns();
        this.deleteContext = null;
        this.closeAllModals();
    },

    // ==========================================
    // SETTINGS
    // ==========================================
    handlePasswordChange(e) {
        e.preventDefault();
        const current = this.els.currentPassword.value;
        const newPwd = this.els.newPassword.value;

        if (current !== Store.getPassword()) {
            alert('Current password is incorrect.');
            return;
        }

        if (newPwd.length < 4) {
            alert('New password must be at least 4 characters.');
            return;
        }

        Store.setPassword(newPwd);
        this.els.currentPassword.value = '';
        this.els.newPassword.value = '';
        this.els.passwordSuccess.style.display = 'block';
        setTimeout(() => { this.els.passwordSuccess.style.display = 'none'; }, 3000);
    },

    exportData() {
        const json = Store.exportAll();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `modernelevate-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.els.exportSuccess.style.display = 'block';
        setTimeout(() => { this.els.exportSuccess.style.display = 'none'; }, 3000);
    },

    // ==========================================
    // HELPERS
    // ==========================================
    populateClientDropdowns() {
        const clients = Store.getClients();
        const options = clients.map(c =>
            `<option value="${c.id}">${this.esc(c.name)} (${this.esc(c.email)})</option>`
        ).join('');

        const dropdowns = [
            this.els.projectClient,
            this.els.apptClient
        ];

        dropdowns.forEach(select => {
            const currentVal = select.value;
            select.innerHTML = `<option value="">Select a client...</option>${options}`;
            if (currentVal) select.value = currentVal;
        });
    },

    closeAllModals() {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    },

    formatDate(dateStr) {
        if (!dateStr) return '-';
        const [y, m, d] = dateStr.split('-');
        return `${m}/${d}/${y}`;
    },

    formatTime(timeStr) {
        if (!timeStr) return '-';
        const [h, m] = timeStr.split(':');
        const hour = parseInt(h);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${m} ${ampm}`;
    },

    esc(str) {
        if (typeof str !== 'string') return str || '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
};

// ==========================================
// INIT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
