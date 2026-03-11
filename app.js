// APP_DATA is loaded globally via index.html script tags

const app = document.getElementById('app');

// Router state
let currentView = 'home';
let currentPrepTab = 'dsa';

// Navigation Event Listeners
document.getElementById('logo').onclick = () => render('home');
document.getElementById('nav-jobs').onclick = () => render('jobs');
document.getElementById('nav-prep').onclick = () => render('prep');
document.getElementById('nav-companies').onclick = () => render('companies');
document.getElementById('nav-dsa').onclick = () => render('dsaSheet');

function render(view) {
    currentView = view;
    app.innerHTML = ''; // Clear current content
    
    // Update active nav link
    document.querySelectorAll('.nav-links span').forEach(s => s.classList.remove('active'));
    if (view !== 'home') document.getElementById(`nav-${view === 'dsaSheet' ? 'dsa' : view}`).classList.add('active');

    switch(view) {
        case 'home': renderHome(); break;
        case 'jobs': renderJobs(); break;
        case 'prep': renderPrep(); break;
        case 'companies': renderCompanies(); break;
        case 'dsaSheet': renderDSASheet(); break;
    }
    window.scrollTo(0, 0);
}

function renderHome() {
    app.innerHTML = `
        <section class="hero">
            <h1>Elevate Your Career</h1>
            <p>Find the best jobs and prepare for top-tier tech companies all in one place.</p>
            <div class="search-container glass">
                <input type="text" placeholder="Search for jobs or topics...">
                <button class="btn btn-primary">Search</button>
            </div>
            <div style="margin-top: 40px; display: flex; gap: 20px; justify-content: center;">
                <button class="btn btn-outline" onclick="window.navTo('jobs')">Explore Jobs</button>
                <button class="btn btn-primary" onclick="window.navTo('prep')">Start Prep</button>
            </div>
        </section>
        
        <h2 style="margin-top: 60px;">Featured Jobs</h2>
        <div class="grid">
            ${APP_DATA.jobs.slice(0, 3).map(job => createJobCard(job)).join('')}
        </div>
    `;
}

function renderJobs() {
    app.innerHTML = `
        <h1>Job Opportunities</h1>
        <p>Showing ${APP_DATA.jobs.length} open positions</p>
        <div class="grid">
            ${APP_DATA.jobs.map(job => createJobCard(job)).join('')}
        </div>
    `;
}

function createJobCard(job) {
    return `
        <div class="card glass">
            <span class="card-tag">${job.tag}</span>
            <h3>${job.title}</h3>
            <p>${job.company} • ${job.location}</p>
            <div style="margin-top: 20px; display: flex; justify-content: space-between; align-items: center;">
                <span style="color: var(--accent-color); font-weight: 600;">${job.salary}</span>
                <button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.8rem;">Apply</button>
            </div>
        </div>
    `;
}

function renderPrep() {
    app.innerHTML = `
        <div class="prep-header">
            <h1>Interview Preparation</h1>
            <div class="prep-tabs">
                <div class="tab ${currentPrepTab === 'aptitude' ? 'active' : ''}" onclick="window.setPrepTab('aptitude')">Aptitude</div>
                <div class="tab ${currentPrepTab === 'dsa' ? 'active' : ''}" onclick="window.setPrepTab('dsa')">DSA Notes</div>
                <div class="tab ${currentPrepTab === 'technical' ? 'active' : ''}" onclick="window.setPrepTab('technical')">Technical CS</div>
                <div class="tab ${currentPrepTab === 'hr' ? 'active' : ''}" onclick="window.setPrepTab('hr')">HR Prep</div>
            </div>
        </div>
        <div class="grid">
            ${APP_DATA.prep[currentPrepTab].map(item => `
                <div class="card glass">
                    <h3>${item.topic}</h3>
                    <p>${item.content}</p>
                    <div style="margin-top: 20px; display: flex; justify-content: space-between;">
                        <span style="font-size: 0.85rem; color: var(--text-secondary);">${item.problems} Practice Problems</span>
                        <a href="#" style="color: var(--accent-color); font-weight: 600; text-decoration: none;">View Notes →</a>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderCompanies() {
    app.innerHTML = `
        <h1>Hiring Process</h1>
        <p>Understand how top companies hire.</p>
        <div class="grid">
            ${APP_DATA.companies.map(company => `
                <div class="card glass">
                    <h2 style="color: var(--purple-accent); margin-bottom: 20px;">${company.name}</h2>
                    <div style="margin-bottom: 15px;">
                        <strong style="font-size: 0.8rem; color: var(--text-secondary);">PROCESS</strong>
                        <p style="color: var(--text-primary); font-size: 0.9rem;">${company.pattern}</p>
                    </div>
                    <div style="margin-bottom: 15px;">
                        <strong style="font-size: 0.8rem; color: var(--text-secondary);">SYLLABUS</strong>
                        <p style="color: var(--text-primary); font-size: 0.9rem;">${company.syllabus}</p>
                    </div>
                    <div>
                        <strong style="font-size: 0.8rem; color: var(--text-secondary);">ELIGIBILITY</strong>
                        <p style="color: var(--text-primary); font-size: 0.9rem;">${company.eligibility}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderDSASheet() {
    app.innerHTML = `
        <div class="prep-header">
            <h1>DSA Topic-wise Sheet</h1>
            <div class="glass" style="padding: 10px 20px; font-size: 0.9rem;">
                Progress: <span style="color: var(--accent-color); font-weight: 700;">${APP_DATA.dsaSheet.filter(i => i.status === 'solved').length}/${APP_DATA.dsaSheet.length}</span> Solved
            </div>
        </div>
        <div class="dsa-table-container glass">
            <table>
                <thead>
                    <tr>
                        <th>Topic</th>
                        <th>Problem Name</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${APP_DATA.dsaSheet.map(problem => `
                        <tr>
                            <td style="color: var(--text-secondary);">${problem.topic}</td>
                            <td style="font-weight: 600;">${problem.name}</td>
                            <td><span class="status-badge ${problem.status === 'solved' ? 'status-solved' : 'status-pending'}">${problem.status.toUpperCase()}</span></td>
                            <td><a href="${problem.link}" target="_blank" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.75rem; text-decoration: none;">Solve It</a></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Global helpers for inline events
window.navTo = (view) => render(view);
window.setPrepTab = (tab) => {
    currentPrepTab = tab;
    render('prep');
};

// Initial Render
render('home');
