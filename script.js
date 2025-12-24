// MedExp Logic for Hackathon Demo

// --- Mock Google Cloud Healthcare API ---
const GOOGLE_HEALTHCARE_API_MOCK = {
    "paracetamol": { shelfLifeDays: 730 },
    "dolo": { shelfLifeDays: 730 },
    "amoxicillin": { shelfLifeDays: 365 },
    "vitamin c": { shelfLifeDays: 540 },
    "cough syrup": { shelfLifeDays: 180 },
    "ibuprofen": { shelfLifeDays: 1000 },
    "aspirin": { shelfLifeDays: 730 },
    "metformin": { shelfLifeDays: 1095 },
    "atorvastatin": { shelfLifeDays: 730 }
};

const BARCODE_DB = {
    "123456": { name: "Paracetamol 500mg" },
    "789012": { name: "Amoxicillin 250mg" },
    "345678": { name: "Vitamin C Supplements" },
    "901234": { name: "Cough Syrup" },
    "567890": { name: "Ibuprofen 400mg" }
};

// --- State ---
let medicines = [
    { id: 1, name: "Vitamin C Supplements", expiry: new Date(Date.now() + 86400000 * 200).toISOString(), status: 'safe' },
    { id: 2, name: "Cough Syrup", expiry: new Date(Date.now() + 86400000 * 15).toISOString(), status: 'warning' },
    { id: 3, name: "Paracetamol 500mg", expiry: new Date(Date.now() - 86400000 * 2).toISOString(), status: 'expired' }
];

// --- DOM Elements ---
const modalManual = document.getElementById('modal-manual');
const modalScanner = document.getElementById('modal-scanner');
const medicineList = document.getElementById('medicine-list');
const searchInput = document.getElementById('search-input');
const formManual = document.getElementById('manual-form');
const dateInput = document.getElementById('date-input');
const dateLabel = document.getElementById('date-label');
const dateHelp = document.getElementById('date-help');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    renderMedicines();
    setupEventListeners();
});

// --- Event Listeners ---
function setupEventListeners() {
    // Buttons
    const btnManual = document.getElementById('btn-manual-entry');
    if (btnManual) btnManual.addEventListener('click', () => openModal(modalManual));

    const fabAdd = document.getElementById('fab-add');
    if (fabAdd) fabAdd.addEventListener('click', () => openModal(modalManual));

    const btnScan = document.getElementById('btn-scan-barcode');
    if (btnScan) btnScan.addEventListener('click', () => startScanner());

    // Close buttons
    const closeManual = document.getElementById('close-manual');
    if (closeManual) closeManual.addEventListener('click', () => closeModal(modalManual));

    const closeScanner = document.getElementById('close-scanner');
    if (closeScanner) closeScanner.addEventListener('click', () => closeModal(modalScanner));

    // Settings Dropdown & Outside Click
    const settingsBtn = document.getElementById('settings-btn');
    const settingsDropdown = document.getElementById('settings-dropdown');

    if (settingsBtn && settingsDropdown) {
        settingsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            settingsDropdown.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!settingsBtn.contains(e.target) && !settingsDropdown.contains(e.target)) {
                settingsDropdown.classList.remove('active');
            }
        });
    }

    // Filter Chips
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            renderMedicines(e.target.dataset.filter);
        });
    });

    // Search
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const activeChip = document.querySelector('.chip.active');
            const filter = activeChip ? activeChip.dataset.filter : 'all';
            renderMedicines(filter, e.target.value);
        });
    }

    // Manual Form Radio Types
    document.querySelectorAll('input[name="date-type"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'purchase') {
                dateLabel.textContent = "Purchase Date";
                dateHelp.classList.remove('hidden');
            } else {
                dateLabel.textContent = "Expiry Date";
                dateHelp.classList.add('hidden');
            }
        });
    });

    // Manual Form Submit
    if (formManual) {
        formManual.addEventListener('submit', handleManualSubmit);
    }
}

// --- Logic functions ---

// Mock API Call - validation only or shelf life fetch
async function queryGoogleHealthcareAPI(medicineName) {
    console.log(`[Google Cloud Healthcare API] Validating: ${medicineName}...`);

    return new Promise(resolve => {
        setTimeout(() => {
            const lowerName = medicineName.toLowerCase();
            const match = Object.keys(GOOGLE_HEALTHCARE_API_MOCK).find(key => lowerName.includes(key));

            if (match) {
                console.log(`[Google Cloud Healthcare API] Match found: ${match}`);
                resolve({
                    isValid: true,
                    shelfLifeDays: GOOGLE_HEALTHCARE_API_MOCK[match].shelfLifeDays
                });
            } else {
                console.log(`[Google Cloud Healthcare API] No match found.`);
                resolve({ isValid: false, shelfLifeDays: null });
            }
        }, 600);
    });
}

function calculateStatus(expiryDate) {
    const today = new Date();
    const diffTime = new Date(expiryDate) - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 'expired';
    if (diffDays <= 90) return 'warning'; // Updated to 90 days per request
    return 'safe';
}

async function addMedicine(name, dateVal, isPurchaseDate) {
    // 1. Validate Medicine Name first (for BOTH inputs)
    const apiResult = await queryGoogleHealthcareAPI(name);

    if (!apiResult.isValid) {
        alert("Unknown Medicine. Please enter a valid medicine name.");
        return;
    }

    let expiryDate = new Date(dateVal);

    // 2. Calculate Expiry Logic
    if (isPurchaseDate) {
        // Purchase Date: Add shelf life from API
        expiryDate.setDate(expiryDate.getDate() + apiResult.shelfLifeDays);
    } else {
        // Expiry Date: Use as is (already set above)
    }

    const status = calculateStatus(expiryDate);

    const newMed = {
        id: Date.now(),
        name: name,
        expiry: expiryDate.toISOString(),
        status: status
    };

    medicines.unshift(newMed);
    updateStats();
    renderMedicines();

    // Feedback
    // alert(`Added ${name}\nStatus: ${status.toUpperCase()}\nExpiry: ${expiryDate.toLocaleDateString()}`);
}

async function handleManualSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('med-name').value;
    const dateVal = document.getElementById('date-input').value;
    const type = document.querySelector('input[name="date-type"]:checked').value;

    if (!name || !dateVal) return;

    // Loading State
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = "Validating...";
    btn.disabled = true;

    await addMedicine(name, dateVal, type === 'purchase');

    btn.textContent = originalText;
    btn.disabled = false;
    e.target.reset();
    closeModal(modalManual);
}

function startScanner() {
    openModal(modalScanner);
    const title = document.getElementById('scanner-title');
    const icon = document.getElementById('scan-icon');

    title.textContent = "Scanning Barcode...";
    icon.className = "fa-solid fa-barcode";

    // Simulate scanning delay
    setTimeout(async () => {
        closeModal(modalScanner);
        mockBarcodeScan();
    }, 2000);
}

async function mockBarcodeScan() {
    const keys = Object.keys(BARCODE_DB);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const medData = BARCODE_DB[randomKey];

    // For barcode scan, we'll simulate a random valid date for MVP
    const daysLeft = Math.floor(Math.random() * 400) - 20;
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + daysLeft);

    const status = calculateStatus(expiryDate);

    const newMed = {
        id: Date.now(),
        name: medData.name,
        expiry: expiryDate.toISOString(),
        status: status
    };

    medicines.unshift(newMed);
    updateStats();
    renderMedicines();

    alert(`Scanned: ${medData.name}\nExpiry: ${expiryDate.toLocaleDateString()}`);
}

function updateStats() {
    const elSafe = document.getElementById('count-safe');
    const elWarning = document.getElementById('count-warning');
    const elExpired = document.getElementById('count-expired');

    if (!elSafe || !elWarning || !elExpired) return;

    const safe = medicines.filter(m => m.status === 'safe').length;
    const warning = medicines.filter(m => m.status === 'warning').length;
    const expired = medicines.filter(m => m.status === 'expired').length;

    elSafe.textContent = safe;
    elWarning.textContent = warning;
    elExpired.textContent = expired;
}

function renderMedicines(filter = 'all', checkTerm = '') {
    if (!medicineList) return;
    medicineList.innerHTML = '';

    let filtered = medicines;

    if (filter !== 'all') {
        filtered = filtered.filter(m => m.status === filter);
    }

    if (checkTerm) {
        const term = checkTerm.toLowerCase();
        filtered = filtered.filter(m => m.name.toLowerCase().includes(term));
    }

    if (filtered.length === 0) {
        medicineList.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-pills"></i>
                <p>No medicines found.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(med => {
        const dateObj = new Date(med.expiry);
        const formattedDate = dateObj.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

        const card = document.createElement('div');
        card.className = `med-card ${med.status}`;

        let statusText = med.status === 'safe' ? 'Safe' : (med.status === 'warning' ? 'Expiring Soon' : 'Expired');

        card.innerHTML = `
            <div class="med-info">
                <h3>${med.name}</h3>
                <div class="med-details">
                    <i class="fa-regular fa-calendar"></i>
                    <span>Exp: ${formattedDate}</span>
                </div>
            </div>
            <div class="med-status">
                <span class="status-badge">${statusText}</span>
            </div>
        `;
        medicineList.appendChild(card);
    });
}

function openModal(modal) {
    if (modal) modal.classList.add('active');
}

function closeModal(modal) {
    if (modal) modal.classList.remove('active');
}