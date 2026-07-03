const PROJECTS_DATA = [
    {
        name: "SentinelWatch",
        category: "analytics",
        tech: ["Python", "Scapy", "Pandas"],
        what: "A lightweight network intrusion detection system (NIDS) that flags suspicious traffic patterns in real time.",
        how: "Captures live packets with Scapy, checks them against a ruleset for port scans, ARP spoofing, and unusual payload sizes, then logs and scores each event by severity for review.",
        img: "assets/images/sentinelwatch.jpg",
        status: "Active"
    },
    {
        name: "CredCrucible",
        category: "utility",
        tech: ["Python", "hashlib", "bcrypt"],
        what: "An educational password strength auditor built to demonstrate how weak credentials fail under real-world attack techniques.",
        how: "Runs dictionary and rule-based mutation attacks against sample hash sets, benchmarks cracking time across hashing algorithms, and reports actionable strength scores.",
        img: "assets/images/credcrucible.jpg",
        status: "Completed"
    },
    {
        name: "PhishNet Analyzer",
        category: "analytics",
        tech: ["Python", "NLP", "Regex"],
        what: "A phishing email detector that flags social-engineering red flags before a user ever clicks a link.",
        how: "Parses email headers and body text for spoofed sender domains, urgency-based language, and mismatched hyperlinks, then assigns a risk score using a trained classifier.",
        img: "assets/images/phishnet.jpg",
        status: "In Progress"
    },
    {
        name: "VaultArchitect",
        category: "design",
        tech: ["AES-256", "Python", "PyCryptodome"],
        what: "A secure file vault system designed around defense-in-depth architecture principles.",
        how: "Encrypts files client-side with AES-256 before storage, layers key derivation with salted PBKDF2, and enforces access logging so every decrypt attempt is auditable.",
        img: "assets/images/vaultarchitect.jpg",
        status: "Completed"
    }
];

// Inline SVG fallback — renders even if no image files exist yet
const FALLBACK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23D4A5A5'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EImage coming soon%3C/text%3E%3C/svg%3E";

document.addEventListener('DOMContentLoaded', () => {
    renderProjects('all');
    initProjectFilters();
});

function renderProjects(filterTerm, searchTerm = '') {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const lowerSearch = searchTerm.toLowerCase();

    PROJECTS_DATA.forEach(proj => {
        const matchesCategory = (filterTerm === 'all' || proj.category === filterTerm);
        const matchesSearch = proj.name.toLowerCase().includes(lowerSearch) ||
                              proj.tech.some(t => t.toLowerCase().includes(lowerSearch));

        if (matchesCategory && matchesSearch) {
            const card = document.createElement('article');
            card.className = 'project-card';
            card.innerHTML = `
                <img
                    src="${proj.img}"
                    alt="${proj.name} project preview"
                    class="project-thumb"
                    onerror="this.onerror=null; this.src='${FALLBACK_IMG}';"
                >
                <div class="project-details">
                    <h3>${proj.name}</h3>
                    <p><strong>What it is:</strong> ${proj.what}</p>
                    <p><strong>How it works:</strong> ${proj.how}</p>
                    <div style="margin: 1rem 0;">
                        ${proj.tech.map(t => `<span class="badge">${t}</span>`).join('')}
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:0.85rem; font-weight:bold; color:var(--clr-accent-terracotta);">${proj.status}</span>
                        <button class="btn btn-primary" style="padding:0.4rem 1rem; font-size:0.85rem;" onclick="alert('Simulated Project Detail Interface')">View Details</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        }
    });
}

function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('projectSearch');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderProjects(e.target.getAttribute('data-filter'), searchInput ? searchInput.value : '');
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
            renderProjects(activeFilter, e.target.value);
        });
    }
}