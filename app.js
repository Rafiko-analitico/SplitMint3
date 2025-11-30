let projects = JSON.parse(localStorage.getItem('projects')) || [];
let currentProjectId = null;
let currentTheme = localStorage.getItem('theme') || 'yellow';
let currentLanguage = localStorage.getItem('language') || 'pl';

const translations = {
    pl: {
        tagline: 'Rozlicz swoje wydatki w szybki i łatwy sposób',
        createNewGroup: 'Utwórz nową grupę wydatków',
        eventNamePlaceholder: 'Nazwa wydarzenia (np. Wycieczka w góry, Urodziny Ani)',
        create: 'Utwórz',
        yourExpenses: 'Twoje wydatki:',
        backToProjects: '← Powrót do listy projektów',
        deleteProject: 'Usuń projekt',
        addPayment: 'Nowy wydatek:',
        personName: 'Imię osoby',
        amount: 'Kwota',
        date: 'Data',
        descriptionOptional: 'Opis (opcjonalnie)',
        addPaymentBtn: 'Dodaj wydatek',
        paymentsList: 'Lista płatności',
        noPayments: 'Brak płatności',
        generateSettlement: 'Wygeneruj rozliczenie',
        summary: 'Podsumowanie',
        settlementProposals: 'Propozycje zwrotów',
        totalExpenses: 'Suma wydatków:',
        perPerson: 'Na osobę:',
        paid: 'Zapłacił:',
        settled: 'rozliczony',
        allSettled: 'Wszyscy są rozliczeni!',
        markAsCompleted: 'Oznacz jako wykonane',
        payments: 'płatności',
        payment: 'płatność',
        noDescription: 'Brak opisu',
        searchProject: 'Szukaj projektu...',
        noProjectsFound: 'Nie znaleziono projektów',
        deleteConfirm: 'Czy na pewno chcesz usunąć ten projekt?',
        enterName: 'Proszę podać nazwę projektu',
        enterNameAndAmount: 'Proszę podać imię i kwotę',
        selectDate: 'Proszę wybrać datę płatności',
        addAtLeastOne: 'Dodaj przynajmniej jedną płatność',
        delete: 'Usuń'
    },
    en: {
        tagline: 'Split your expenses quickly and easily',
        createNewGroup: 'Create a new expense group',
        eventNamePlaceholder: 'Event name (e.g. Mountain Trip, Anna\'s Birthday)',
        create: 'Create',
        yourExpenses: 'Your expenses:',
        backToProjects: '← Back to projects',
        deleteProject: 'Delete project',
        addPayment: 'New expense:',
        personName: 'Person name',
        amount: 'Amount',
        date: 'Date',
        descriptionOptional: 'Description (optional)',
        addPaymentBtn: 'Add expense',
        paymentsList: 'Payment list',
        noPayments: 'No payments',
        generateSettlement: 'Generate settlement',
        summary: 'Summary',
        settlementProposals: 'Settlement proposals',
        totalExpenses: 'Total expenses:',
        perPerson: 'Per person:',
        paid: 'Paid:',
        settled: 'settled',
        allSettled: 'Everyone is settled!',
        markAsCompleted: 'Mark as completed',
        payments: 'payments',
        payment: 'payment',
        noDescription: 'No description',
        searchProject: 'Search project...',
        noProjectsFound: 'No projects found',
        deleteConfirm: 'Are you sure you want to delete this project?',
        enterName: 'Please enter project name',
        enterNameAndAmount: 'Please enter name and amount',
        selectDate: 'Please select payment date',
        addAtLeastOne: 'Add at least one payment',
        delete: 'Delete'
    },
    es: {
        tagline: 'Divide tus gastos de forma rápida y sencilla',
        createNewGroup: 'Crear un nuevo grupo de gastos',
        eventNamePlaceholder: 'Nombre del evento (ej. Viaje a la montaña, Cumpleaños de Ana)',
        create: 'Crear',
        yourExpenses: 'Tus gastos:',
        backToProjects: '← Volver a proyectos',
        deleteProject: 'Eliminar proyecto',
        addPayment: 'Nuevo gasto:',
        personName: 'Nombre de la persona',
        amount: 'Cantidad',
        date: 'Fecha',
        descriptionOptional: 'Descripción (opcional)',
        addPaymentBtn: 'Añadir gasto',
        paymentsList: 'Lista de pagos',
        noPayments: 'Sin pagos',
        generateSettlement: 'Generar liquidación',
        summary: 'Resumen',
        settlementProposals: 'Propuestas de devolución',
        totalExpenses: 'Gastos totales:',
        perPerson: 'Por persona:',
        paid: 'Pagó:',
        settled: 'liquidado',
        allSettled: '¡Todos están liquidados!',
        markAsCompleted: 'Marcar como completado',
        payments: 'pagos',
        payment: 'pago',
        noDescription: 'Sin descripción',
        searchProject: 'Buscar proyecto...',
        noProjectsFound: 'No se encontraron proyectos',
        deleteConfirm: '¿Estás seguro de que quieres eliminar este proyecto?',
        enterName: 'Por favor ingresa el nombre del proyecto',
        enterNameAndAmount: 'Por favor ingresa nombre y cantidad',
        selectDate: 'Por favor selecciona la fecha de pago',
        addAtLeastOne: 'Añade al menos un pago',
        delete: 'Eliminar'
    }
};

function t(key) {
    return translations[currentLanguage][key] || key;
}

function init() {
    applyTheme(currentTheme);
    applyLanguage(currentLanguage);
    updateUIText();
    displayProjectsList();
    if (projects.length === 0) {
        showCreateProjectScreen();
    } else {
        updateCreateScreenText();
    }
}

function toggleThemeMenu(event) {
    event.stopPropagation();
    const themeSwitcher = document.getElementById('themeSwitcher');
    const langSwitcher = document.getElementById('languageSwitcher');
    langSwitcher.classList.remove('expanded');
    themeSwitcher.classList.toggle('expanded');
}

function changeTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    applyTheme(theme);
    
    const themeSwitcher = document.getElementById('themeSwitcher');
    themeSwitcher.classList.remove('expanded');
}

function applyTheme(theme) {
    document.body.className = theme !== 'purple' && theme !== 'yellow' ? `theme-${theme}` : theme === 'yellow' ? 'theme-yellow' : '';
    
    const activeBtn = document.getElementById('activeThemeBtn');
    if (activeBtn) {
        activeBtn.className = `theme-btn ${theme} active`;
    }
    
    document.querySelectorAll('.theme-switcher .theme-options .theme-btn').forEach(btn => {
        btn.style.display = 'block';
    });
    
    const selectedBtn = document.querySelector(`.theme-switcher .theme-options .theme-btn.${theme}`);
    if (selectedBtn) {
        selectedBtn.style.display = 'none';
    }
}

function toggleLanguageMenu(event) {
    event.stopPropagation();
    const langSwitcher = document.getElementById('languageSwitcher');
    const themeSwitcher = document.getElementById('themeSwitcher');
    themeSwitcher.classList.remove('expanded');
    langSwitcher.classList.toggle('expanded');
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    applyLanguage(lang);
    
    const langSwitcher = document.getElementById('languageSwitcher');
    langSwitcher.classList.remove('expanded');
    
    if (currentProjectId) {
        openProject(currentProjectId);
    } else {
        updateCreateScreenText();
        displayProjectsList();
    }
}

function applyLanguage(lang) {
    const activeBtn = document.getElementById('activeLanguageBtn');
    if (activeBtn) {
        activeBtn.textContent = getLanguageCode(lang);
    }
    
    document.querySelectorAll('.language-switcher .language-options .language-btn').forEach(btn => {
        btn.style.display = 'flex';
    });
    
    const selectedBtn = document.querySelector(`.language-switcher .language-options .language-btn[data-lang="${lang}"]`);
    if (selectedBtn) {
        selectedBtn.style.display = 'none';
    }
    
    updateUIText();
}

function getLanguageCode(lang) {
    const codes = {
        pl: 'PL',
        en: 'EN',
        es: 'ES'
    };
    return codes[lang] || 'PL';
}

function updateUIText() {
    const tagline = document.querySelector('.tagline');
    if (tagline) tagline.textContent = t('tagline');
}

document.addEventListener('click', function(event) {
    const topControls = document.querySelector('.top-controls');
    
    if (topControls && !topControls.contains(event.target)) {
        const themeSwitcher = document.getElementById('themeSwitcher');
        const langSwitcher = document.getElementById('languageSwitcher');
        if (themeSwitcher) themeSwitcher.classList.remove('expanded');
        if (langSwitcher) langSwitcher.classList.remove('expanded');
    }
});

function showCreateProjectScreen() {
    document.getElementById('createProjectScreen').style.display = 'block';
    document.getElementById('projectScreen').style.display = 'none';
    setTimeout(() => updateCreateScreenText(), 0);
}

function updateCreateScreenText() {
    const tagline = document.querySelector('.tagline');
    const createGroupTitle = document.getElementById('createGroupTitle');
    const projectName = document.getElementById('projectName');
    const createBtn = document.getElementById('createBtn');
    
    if (tagline) tagline.textContent = t('tagline');
    if (createGroupTitle) createGroupTitle.textContent = t('createNewGroup');
    if (projectName) projectName.placeholder = t('eventNamePlaceholder');
    if (createBtn) createBtn.textContent = t('create');
}

function showProjectScreen() {
    document.getElementById('createProjectScreen').style.display = 'none';
    document.getElementById('projectScreen').style.display = 'block';
}

function createProject() {
    const name = document.getElementById('projectName').value.trim();
    
    if (!name) {
        alert(t('enterName'));
        return;
    }
    
    const project = {
        id: Date.now(),
        name: name,
        payments: [],
        createdAt: new Date().toISOString()
    };
    
    projects.push(project);
    saveProjects();
    
    document.getElementById('projectName').value = '';
    displayProjectsList();
    openProject(project.id);
}

function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('paymentDate').value = today;
}

function openProject(projectId) {
    currentProjectId = projectId;
    const project = projects.find(p => p.id === projectId);
    
    if (!project) return;
    
    document.getElementById('currentProjectName').textContent = project.name;
    setTodayDate();
    setupAutocomplete();
    updateProjectScreenText();
    showProjectScreen();
    displayPayments();
    
    if (project.settlement) {
        displaySavedSettlement(project.settlement);
        document.getElementById('summary').style.display = 'block';
    } else {
        document.getElementById('summary').style.display = 'none';
    }
}

function updateProjectScreenText() {
    document.getElementById('backBtn').textContent = t('backToProjects');
    document.getElementById('deleteBtn').textContent = t('deleteProject');
    document.getElementById('addPaymentTitle').textContent = t('addPayment');
    document.getElementById('personName').placeholder = t('personName');
    document.getElementById('amount').placeholder = t('amount');
    document.getElementById('description').placeholder = t('descriptionOptional');
    document.getElementById('addPaymentBtn').textContent = t('addPaymentBtn');
    document.getElementById('paymentsListTitle').textContent = t('paymentsList');
    document.getElementById('generateBtn').textContent = t('generateSettlement');
    document.getElementById('summaryTitle').textContent = t('summary');
    document.getElementById('settlementsTitle').textContent = t('settlementProposals');
}

function setupAutocomplete() {
    const input = document.getElementById('personName');
    const autocompleteList = document.getElementById('autocompleteList');
    
    input.removeEventListener('input', handleAutocompleteInput);
    input.removeEventListener('focus', handleAutocompleteFocus);
    document.removeEventListener('click', handleAutocompleteClickOutside);
    
    input.addEventListener('input', handleAutocompleteInput);
    input.addEventListener('focus', handleAutocompleteFocus);
    document.addEventListener('click', handleAutocompleteClickOutside);
}

function handleAutocompleteInput(e) {
    const value = e.target.value.toLowerCase();
    showAutocompleteSuggestions(value);
}

function handleAutocompleteFocus(e) {
    const value = e.target.value.toLowerCase();
    showAutocompleteSuggestions(value);
}

function handleAutocompleteClickOutside(e) {
    const autocompleteList = document.getElementById('autocompleteList');
    const input = document.getElementById('personName');
    
    if (e.target !== input && e.target !== autocompleteList && !autocompleteList.contains(e.target)) {
        autocompleteList.style.display = 'none';
    }
}

function showAutocompleteSuggestions(searchValue) {
    const project = getCurrentProject();
    if (!project) return;
    
    const autocompleteList = document.getElementById('autocompleteList');
    
    const uniqueNames = [...new Set(project.payments.map(p => p.name))];
    
    const filtered = uniqueNames.filter(name => 
        name.toLowerCase().includes(searchValue)
    );
    
    if (filtered.length === 0 || (filtered.length === 1 && filtered[0].toLowerCase() === searchValue)) {
        autocompleteList.style.display = 'none';
        return;
    }
    
    autocompleteList.innerHTML = filtered.map(name => `
        <div class="autocomplete-item" onclick="selectPerson('${name}')">${name}</div>
    `).join('');
    
    autocompleteList.style.display = 'block';
}

function selectPerson(name) {
    document.getElementById('personName').value = name;
    document.getElementById('autocompleteList').style.display = 'none';
    document.getElementById('amount').focus();
}

function backToProjects() {
    currentProjectId = null;
    showCreateProjectScreen();
    displayProjectsList();
}

function deleteCurrentProject() {
    if (!confirm(t('deleteConfirm'))) return;
    
    projects = projects.filter(p => p.id !== currentProjectId);
    saveProjects();
    backToProjects();
}

function displayProjectsList() {
    const list = document.getElementById('projectsList');
    
    if (projects.length === 0) {
        list.innerHTML = '';
        return;
    }
    
    list.innerHTML = `
        <div class="projects-header">
            <h3>${t('yourExpenses')}</h3>
            <div class="search-container">
                <button class="search-toggle-btn" onclick="toggleProjectSearch()" id="searchToggleBtn">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="10" cy="10" r="7"></circle>
                        <line x1="15" y1="15" x2="21" y2="21"></line>
                    </svg>
                </button>
                <div class="search-input-wrapper" id="searchInputWrapper" style="display: none;">
                    <input type="text" id="projectSearchInput" placeholder="${t('searchProject')}" oninput="filterProjects()">
                </div>
            </div>
        </div>
        <div id="projectsListContent">
            ${renderProjectItems(projects)}
        </div>
    `;
}

function renderProjectItems(projectsToRender) {
    if (projectsToRender.length === 0) {
        return `<p style="color: #999; text-align: center; padding: 20px;">${t('noProjectsFound')}</p>`;
    }
    
    return projectsToRender.map(project => {
        const total = project.payments.reduce((sum, p) => sum + p.amount, 0);
        const date = new Date(project.createdAt).toLocaleDateString(currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'pl-PL');
        const paymentsText = project.payments.length === 1 ? t('payment') : t('payments');
        const currency = currentLanguage === 'en' ? '$' : currentLanguage === 'es' ? '€' : 'zł';
        return `
            <div class="project-item" onclick="openProject(${project.id})">
                <div>
                    <strong>${project.name}</strong>
                    <div class="project-meta">
                        ${project.payments.length} ${paymentsText} • ${total.toFixed(2)} ${currency} • ${date}
                    </div>
                </div>
                <span class="arrow">→</span>
            </div>
        `;
    }).join('');
}

function toggleProjectSearch() {
    const wrapper = document.getElementById('searchInputWrapper');
    const input = document.getElementById('projectSearchInput');
    
    if (wrapper.style.display === 'none') {
        wrapper.style.display = 'block';
        input.focus();
    } else {
        wrapper.style.display = 'none';
        input.value = '';
        filterProjects();
    }
}

function filterProjects() {
    const searchTerm = document.getElementById('projectSearchInput').value.toLowerCase();
    const filtered = projects.filter(project => 
        project.name.toLowerCase().includes(searchTerm)
    );
    
    document.getElementById('projectsListContent').innerHTML = renderProjectItems(filtered);
}

function getCurrentProject() {
    return projects.find(p => p.id === currentProjectId);
}

function saveProjects() {
    localStorage.setItem('projects', JSON.stringify(projects));
}

function addPayment() {
    const project = getCurrentProject();
    if (!project) return;
    
    const name = document.getElementById('personName').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const date = document.getElementById('paymentDate').value;
    const description = document.getElementById('description').value.trim();
    
    if (!name || !amount || amount <= 0) {
        alert(t('enterNameAndAmount'));
        return;
    }
    
    if (!date) {
        alert(t('selectDate'));
        return;
    }
    
    project.payments.push({ 
        name, 
        amount, 
        date,
        description: description || '',
        timestamp: Date.now()
    });
    
    if (project.settlement) {
        delete project.settlement;
    }
    
    saveProjects();
    
    document.getElementById('personName').value = '';
    document.getElementById('amount').value = '';
    setTodayDate();
    document.getElementById('description').value = '';
    
    displayPayments();
    document.getElementById('summary').style.display = 'none';
}

function displayPayments() {
    const project = getCurrentProject();
    const list = document.getElementById('paymentsList');
    
    if (!project || project.payments.length === 0) {
        list.innerHTML = `<p style="color: #999;">${t('noPayments')}</p>`;
        return;
    }
    
    const paymentsByDate = {};
    project.payments.forEach((payment, index) => {
        if (!paymentsByDate[payment.date]) {
            paymentsByDate[payment.date] = [];
        }
        paymentsByDate[payment.date].push({ ...payment, originalIndex: index });
    });
    
    const sortedDates = Object.keys(paymentsByDate).sort((a, b) => new Date(b) - new Date(a));
    
    let html = '';
    let globalGroupIndex = 0;
    
    sortedDates.forEach(date => {
        const locale = currentLanguage === 'en' ? 'en-US' : currentLanguage === 'es' ? 'es-ES' : 'pl-PL';
        const formattedDate = new Date(date).toLocaleDateString(locale, {
            weekday: 'long',
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
        
        const datePayments = paymentsByDate[date];
        const dateTotal = datePayments.reduce((sum, p) => sum + p.amount, 0);
        const currency = currentLanguage === 'en' ? '$' : currentLanguage === 'es' ? '€' : 'zł';
        
        const groupedByPerson = {};
        datePayments.forEach(payment => {
            if (!groupedByPerson[payment.name]) {
                groupedByPerson[payment.name] = [];
            }
            groupedByPerson[payment.name].push(payment);
        });
        
        html += `
            <div class="date-section">
                <div class="date-header">
                    <span class="date-title">${formattedDate}</span>
                    <span class="date-total">${dateTotal.toFixed(2)} ${currency}</span>
                </div>
                <div class="date-payments">
        `;
        
        Object.keys(groupedByPerson).forEach(personName => {
            const personPayments = groupedByPerson[personName];
            const personTotal = personPayments.reduce((sum, p) => sum + p.amount, 0);
            const hasMultiple = personPayments.length > 1;
            const paymentsText = personPayments.length === 1 ? t('payment') : t('payments');
            
            html += `
                <div class="payment-group">
                    <div class="payment-group-header" onclick="toggleGroup(${globalGroupIndex})">
                        <div class="payment-info">
                            <strong>${personName}</strong>
                            ${hasMultiple ? `<span class="payment-count">${personPayments.length} ${paymentsText}</span>` : ''}
                        </div>
                        <div class="payment-actions">
                            <span class="amount">${personTotal.toFixed(2)} ${currency}</span>
                            ${hasMultiple ? '<span class="expand-icon">+</span>' : ''}
                        </div>
                    </div>
                    <div class="payment-group-details" id="group-${globalGroupIndex}" style="display: none;">
                        ${personPayments.map(payment => {
                            const currency = currentLanguage === 'en' ? '$' : currentLanguage === 'es' ? '€' : 'zł';
                            return `
                            <div class="payment-detail">
                                <div class="payment-detail-info">
                                    ${payment.description ? `<span class="payment-description">${payment.description}</span>` : `<span class="payment-description" style="color: #999;">${t('noDescription')}</span>`}
                                </div>
                                <div class="payment-detail-actions">
                                    <span class="amount">${payment.amount.toFixed(2)} ${currency}</span>
                                    <button onclick="removePayment(${payment.originalIndex})" class="delete-btn">${t('delete')}</button>
                                </div>
                            </div>
                        `;}).join('')}
                    </div>
                </div>
            `;
            globalGroupIndex++;
        });
        
        html += `
                </div>
            </div>
        `;
    });
    
    list.innerHTML = html;
}

function toggleGroup(groupIndex) {
    const details = document.getElementById(`group-${groupIndex}`);
    const header = details.previousElementSibling;
    const icon = header.querySelector('.expand-icon');
    
    if (details.style.display === 'none') {
        details.style.display = 'block';
        if (icon) icon.textContent = '−';
    } else {
        details.style.display = 'none';
        if (icon) icon.textContent = '+';
    }
}

function removePayment(index) {
    const project = getCurrentProject();
    if (!project) return;
    
    project.payments.splice(index, 1);
    
    if (project.settlement) {
        delete project.settlement;
    }
    
    saveProjects();
    displayPayments();
    document.getElementById('summary').style.display = 'none';
}

function calculateSettlement() {
    const project = getCurrentProject();
    if (!project || project.payments.length === 0) {
        alert(t('addAtLeastOne'));
        return;
    }
    
    const payments = project.payments;
    const total = payments.reduce((sum, p) => sum + p.amount, 0);
    
    const balances = {};
    payments.forEach(payment => {
        if (!balances[payment.name]) {
            balances[payment.name] = 0;
        }
        balances[payment.name] += payment.amount;
    });
    
    const uniquePeople = Object.keys(balances).length;
    const perPerson = total / uniquePeople;
    
    const people = Object.keys(balances).map(name => ({
        name,
        paid: balances[name],
        balance: balances[name] - perPerson
    }));
    
    const settlements = calculateTransfers(people);
    
    project.settlement = {
        people,
        total,
        perPerson,
        settlements,
        generatedAt: new Date().toISOString()
    };
    saveProjects();
    
    displaySavedSettlement(project.settlement);
    document.getElementById('summary').style.display = 'block';
}

function displaySavedSettlement(settlement) {
    displaySummary(settlement.people, settlement.total, settlement.perPerson);
    displaySettlements(settlement.settlements);
}

function displaySummary(people, total, perPerson) {
    const content = document.getElementById('summaryContent');
    const currency = currentLanguage === 'en' ? '$' : currentLanguage === 'es' ? '€' : 'zł';
    content.innerHTML = `
        <div style="margin-bottom: 15px; padding: 15px; background: #fff3cd; border-radius: 8px; color: #333;">
            <strong style="color: #333;">${t('totalExpenses')}</strong> ${total.toFixed(2)} ${currency}<br>
            <strong style="color: #333;">${t('perPerson')}</strong> ${perPerson.toFixed(2)} ${currency}
        </div>
        ${people.map(person => `
            <div class="summary-item">
                <span>${person.name}</span>
                <span>
                    ${t('paid')} <strong>${person.paid.toFixed(2)} ${currency}</strong>
                    ${person.balance > 0.01 ? 
                        `<span style="color: #28a745;"> (+${person.balance.toFixed(2)} ${currency})</span>` : 
                        person.balance < -0.01 ?
                        `<span style="color: #dc3545;"> (${person.balance.toFixed(2)} ${currency})</span>` :
                        `<span style="color: #999;"> (${t('settled')})</span>`
                    }
                </span>
            </div>
        `).join('')}
    `;
}

function calculateTransfers(people) {
    const debtors = people.filter(p => p.balance < -0.01).map(p => ({ ...p }));
    const creditors = people.filter(p => p.balance > 0.01).map(p => ({ ...p }));
    
    const transfers = [];
    
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
        const debt = -debtors[i].balance;
        const credit = creditors[j].balance;
        const amount = Math.min(debt, credit);
        
        transfers.push({
            from: debtors[i].name,
            to: creditors[j].name,
            amount: amount
        });
        
        debtors[i].balance += amount;
        creditors[j].balance -= amount;
        
        if (Math.abs(debtors[i].balance) < 0.01) i++;
        if (Math.abs(creditors[j].balance) < 0.01) j++;
    }
    
    return transfers;
}

function displaySettlements(settlements) {
    const container = document.getElementById('settlements');
    const currency = currentLanguage === 'en' ? '$' : currentLanguage === 'es' ? '€' : 'zł';
    const project = getCurrentProject();
    
    if (settlements.length === 0) {
        container.innerHTML = `<p style="color: #28a745; font-weight: 600;">${t('allSettled')}</p>`;
        return;
    }
    
    if (!project.completedSettlements) {
        project.completedSettlements = [];
    }
    
    container.innerHTML = settlements.map((s, index) => {
        const settlementKey = `${s.from}-${s.to}-${s.amount}`;
        const isCompleted = project.completedSettlements.includes(settlementKey);
        
        return `
            <div class="settlement-item ${isCompleted ? 'completed' : ''}">
                <label class="settlement-checkbox">
                    <input type="checkbox" ${isCompleted ? 'checked' : ''} onchange="toggleSettlement('${settlementKey}')">
                    <span class="settlement-text">
                        <strong>${s.from}</strong> → <strong>${s.to}</strong>: ${s.amount.toFixed(2)} ${currency}
                    </span>
                </label>
            </div>
        `;
    }).join('');
}

function toggleSettlement(settlementKey) {
    const project = getCurrentProject();
    if (!project) return;
    
    if (!project.completedSettlements) {
        project.completedSettlements = [];
    }
    
    const index = project.completedSettlements.indexOf(settlementKey);
    if (index > -1) {
        project.completedSettlements.splice(index, 1);
    } else {
        project.completedSettlements.push(settlementKey);
    }
    
    saveProjects();
    
    if (project.settlement) {
        displaySavedSettlement(project.settlement);
    }
}

init();
