// Samadhan App Main JavaScript Logic - Production Realistic Edition

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderCategoryPills();
    renderFeatures();
    renderTrustBadges();
    renderPros(PROS);
    renderCategories();
    renderFutureVision();
    renderTestimonials();
    renderFAQs();
    setupEventListeners();
    initScrollProgress();
    initOneVisitCalculator();
    initHackathonCountdown();
    initPhotoUploadListeners();
}

// Hackathon Countdown Timer
function initHackathonCountdown() {
    let seconds = 2 * 3600 + 45 * 60 + 18;
    const elem = document.getElementById('hackathonCountdown');
    if (!elem) return;

    setInterval(() => {
        if (seconds <= 0) return;
        seconds--;
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        elem.innerHTML = `<i class="fa-solid fa-stopwatch"></i> Live Demo: ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    }, 1000);
}

// Render Category Pills
function renderCategoryPills() {
    const container = document.getElementById('categoryPills');
    if (!container) return;

    let html = `<span class="pill-item active" onclick="filterCategory('all', this)"><i class="fa-solid fa-layer-group"></i> All Services</span>`;
    CATEGORIES.forEach(cat => {
        html += `<span class="pill-item" onclick="filterCategory('${cat.id}', this)"><i class="fa-solid ${cat.icon}"></i> ${cat.name}</span>`;
    });
    container.innerHTML = html;
}

// Render Features Grid
function renderFeatures() {
    const container = document.getElementById('featuresGrid');
    if (!container) return;

    container.innerHTML = FEATURES.map(f => `
        <div class="feature-card">
            <div class="feature-icon-wrapper"><i class="fa-solid ${f.icon}"></i></div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
        </div>
    `).join('');
}

// Render Trust Badges Grid
function renderTrustBadges() {
    const container = document.getElementById('badgesGrid');
    if (!container) return;

    container.innerHTML = TRUST_BADGES.map(b => `
        <div class="badge-card">
            <div class="badge-card-icon" style="background: ${b.color};"><i class="fa-solid ${b.icon}"></i></div>
            <div>
                <h4 style="font-size: 1.05rem; margin-bottom: 4px;">${b.title}</h4>
                <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">${b.desc}</p>
            </div>
        </div>
    `).join('');
}

// Render Service Professionals
function renderPros(prosList) {
    const container = document.getElementById('prosGrid');
    if (!container) return;

    if (prosList.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: var(--surface-card); border-radius: var(--radius-md);">
                <i class="fa-solid fa-user-slash" style="font-size: 2.5rem; color: var(--text-muted); margin-bottom: 12px;"></i>
                <h3>No service professionals found for this filter.</h3>
                <p style="color: var(--text-muted);">Try selecting another category or village location.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = prosList.map(pro => `
        <div class="pro-card">
            <div class="pro-header">
                <img src="${pro.avatar}" alt="${pro.name}" class="pro-avatar">
                <div class="pro-info">
                    <h3>${pro.name}</h3>
                    <div class="pro-location"><i class="fa-solid fa-location-dot" style="color: var(--accent-orange);"></i> ${pro.village} • <strong>${pro.distance}</strong></div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <span class="rating-badge"><i class="fa-solid fa-star"></i> ${pro.rating}</span>
                        <span style="font-size: 0.8rem; color: var(--text-muted);">(${pro.reviewsCount} reviews)</span>
                        <span style="font-size: 0.8rem; font-weight: 800; color: var(--neon-green);">• ${pro.experience}</span>
                    </div>
                </div>
            </div>

            <div style="font-size: 0.85rem; font-weight: 800; color: var(--primary-navy); margin-bottom: 4px;">
                Primary Skill: <span style="color: var(--accent-orange);">${pro.primarySkill}</span>
            </div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 8px;">
                Cert No: <strong>${pro.certNo || 'ITI-VERIFIED'}</strong> • Vehicle: <strong>${pro.vehicleNo || 'MH 11 AT 4921'}</strong>
            </div>

            <div class="pro-badges-row">
                ${pro.badges.map(b => `<span class="mini-badge"><i class="fa-solid fa-shield-check" style="color: var(--accent-orange);"></i> ${b}</span>`).join('')}
            </div>

            <div class="pro-actions">
                <button class="btn-primary" style="padding: 8px 12px; font-size: 0.85rem; justify-content: center;" onclick="openBookingModal('${pro.id}')">
                    <i class="fa-solid fa-calendar-check"></i> Book Now
                </button>
                <button class="btn-outline" style="padding: 8px 12px; font-size: 0.85rem; justify-content: center;" onclick="openGpsModal('${pro.name}', '${pro.vehicleNo}')">
                    <i class="fa-solid fa-location-crosshairs"></i> Track GPS
                </button>
            </div>
        </div>
    `).join('');
}

// Render Categories Grid
function renderCategories() {
    const container = document.getElementById('categoriesGrid');
    if (!container) return;

    container.innerHTML = CATEGORIES.map(c => `
        <div class="category-card" onclick="filterCategory('${c.id}')">
            <div class="cat-icon"><i class="fa-solid ${c.icon}"></i></div>
            <h4 style="margin-bottom: 4px; font-size: 1rem;">${c.name}</h4>
            <p style="font-size: 0.78rem; color: var(--text-muted);">${c.desc}</p>
            <div style="margin-top: 12px; font-size: 0.8rem; font-weight: 800; color: var(--accent-orange);">
                Starts ${c.price} • ${c.count} Nearby
            </div>
        </div>
    `).join('');
}

// Render Future Vision
function renderFutureVision() {
    const container = document.getElementById('futureGrid');
    if (!container) return;

    const visionList = [
        { title: 'AI Computer Vision', icon: 'fa-eye', desc: 'Instant photo analysis for appliance breaks and leaks.' },
        { title: 'Voice Search in Dialects', icon: 'fa-microphone-lines', desc: 'Book by speaking in local rural dialects.' },
        { title: 'Regional Language UI', icon: 'fa-language', desc: 'Full support for 10 Indian regional languages.' },
        { title: 'Video Consultation', icon: 'fa-video', desc: 'Instant 5-minute video diagnosis with master technicians.' },
        { title: 'Instant Emergency Booking', icon: 'fa-truck-fast', desc: 'Priority 15-min arrival for water bursts and power outages.' },
        { title: 'UPI Payments & QR', icon: 'fa-qrcode', desc: 'Instant UPI split payment between customer and pro.' },
        { title: 'Digital Warranty', icon: 'fa-file-contract', desc: 'Paperless digital job warranty issued on WhatsApp.' },
        { title: 'Work History Log', icon: 'fa-clock-rotate-left', desc: 'Complete maintenance record of your village household.' },
        { title: 'Community Endorsements', icon: 'fa-people-roof', desc: 'Sarpanch and neighbour trust recommendations.' },
        { title: 'Govt Skill Integration', icon: 'fa-building-columns', desc: 'Direct sync with Skill India and PMKVY certifications.' },
        { title: 'Skill Certification Center', icon: 'fa-graduation-cap', desc: 'Free online & offline skill upgrade courses for pros.' },
        { title: 'Job Marketplace', icon: 'fa-briefcase', desc: 'Bulk project contracts for local home renovations.' }
    ];

    container.innerHTML = visionList.map(v => `
        <div class="future-card">
            <i class="fa-solid ${v.icon}" style="font-size: 1.5rem; color: var(--primary-navy); margin-bottom: 10px;"></i>
            <h4 style="font-size: 1rem; margin-bottom: 4px;">${v.title}</h4>
            <p style="font-size: 0.82rem; color: var(--text-muted); line-height: 1.4;">${v.desc}</p>
        </div>
    `).join('');
}

// Render Testimonials
function renderTestimonials() {
    const container = document.getElementById('testimonialsGrid');
    if (!container) return;

    container.innerHTML = TESTIMONIALS.map(t => `
        <div class="pro-card">
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 12px;">
                <img src="${t.avatar}" alt="${t.name}" style="width: 48px; height: 48px; border-radius: 9999px; object-fit: cover;">
                <div>
                    <h4 style="font-size: 1rem;">${t.name}</h4>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">${t.role} • ${t.location}</span>
                </div>
            </div>
            <div style="color: var(--accent-gold); font-size: 0.9rem; margin-bottom: 8px;">
                ${'<i class="fa-solid fa-star"></i>'.repeat(t.rating)}
            </div>
            <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; font-style: italic;">
                "${t.text}"
            </p>
        </div>
    `).join('');
}

// Render FAQ Accordion
function renderFAQs() {
    const container = document.getElementById('faqAccordion');
    if (!container) return;

    container.innerHTML = FAQS.map((faq, index) => `
        <div class="faq-item ${index === 0 ? 'active' : ''}">
            <div class="faq-question" onclick="toggleFaq(this)">
                <span>${faq.q}</span>
                <i class="fa-solid fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                <p>${faq.a}</p>
            </div>
        </div>
    `).join('');
}

function toggleFaq(element) {
    const item = element.parentElement;
    item.classList.toggle('active');
}

// Search & Filter Logic
function filterCategory(catId, pillElem) {
    if (pillElem) {
        document.querySelectorAll('.pill-item').forEach(p => p.classList.remove('active'));
        pillElem.classList.add('active');
    }

    if (catId === 'all') {
        renderPros(PROS);
        return;
    }

    const filtered = PROS.filter(pro => 
        pro.primarySkill.toLowerCase().includes(catId) || 
        pro.allSkills.some(s => s.toLowerCase().includes(catId))
    );
    renderPros(filtered);

    const prosElem = document.getElementById('pros');
    if (prosElem) prosElem.scrollIntoView({ behavior: 'smooth' });
}

// Setup Event Listeners
function setupEventListeners() {
    const launchTourBtn = document.getElementById('launchJudgeTourBtn');
    if (launchTourBtn) {
        launchTourBtn.addEventListener('click', startGuidedJudgeTour);
    }

    const audioBtn = document.getElementById('audioAssistBtn');
    if (audioBtn) {
        audioBtn.addEventListener('click', speakPageText);
    }

    const searchBtn = document.getElementById('searchSubmitBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const cat = document.getElementById('categorySelect').value;
            const loc = document.getElementById('locationInput').value.toLowerCase().trim();

            let results = PROS;
            if (cat !== 'all') {
                results = results.filter(p => p.primarySkill.toLowerCase().includes(cat) || p.allSkills.some(s => s.toLowerCase().includes(cat)));
            }
            if (loc) {
                results = results.filter(p => p.village.toLowerCase().includes(loc));
            }
            renderPros(results);
            document.getElementById('pros').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const gpsBtn = document.getElementById('detectGpsBtn');
    if (gpsBtn) {
        gpsBtn.addEventListener('click', () => {
            const btnLabel = document.getElementById('gpsBtnLabel');
            btnLabel.innerText = 'Detecting...';
            setTimeout(() => {
                document.getElementById('locationInput').value = 'Rampur Village, Sector 4';
                btnLabel.innerText = 'GPS Detected ✓';
                filterCategory('all');
                setTimeout(() => btnLabel.innerText = 'GPS Detect', 3000);
            }, 1000);
        });
    }

    const darkBtn = document.getElementById('darkModeToggle');
    if (darkBtn) {
        darkBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const icon = darkBtn.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.className = 'fa-solid fa-sun';
            } else {
                icon.className = 'fa-solid fa-moon';
            }
        });
    }

    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            const lang = e.target.value;
            if (LANGUAGES[lang]) {
                const lData = LANGUAGES[lang];
                document.getElementById('heroHeadline').innerHTML = lData.headline;
                document.getElementById('heroSubheading').innerText = lData.subheading;
                document.getElementById('btnFindServices').innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> ${lData.findServicesBtn}`;
                document.getElementById('btnBecomePartner').innerHTML = `<i class="fa-solid fa-handshake"></i> ${lData.partnerBtn}`;
                document.getElementById('locationInput').placeholder = lData.searchLocationPlaceholder;
                document.getElementById('gpsBtnLabel').innerText = lData.gpsBtnText;
                document.getElementById('searchBtnLabel').innerText = lData.searchBtnText;
                document.getElementById('uploadPhotoLabel').innerText = lData.uploadPhotoText;

                speakText(`Language changed to ${lData.name}`);
            }
        });
    }

    const notifBtn = document.getElementById('notifBtn');
    const notifDrawer = document.getElementById('notifDrawer');
    if (notifBtn && notifDrawer) {
        notifBtn.addEventListener('click', () => {
            notifDrawer.style.display = notifDrawer.style.display === 'none' ? 'block' : 'none';
        });
        document.getElementById('clearNotif').addEventListener('click', () => {
            document.getElementById('notifCount').innerText = '0';
            notifDrawer.style.display = 'none';
        });
    }

    const voiceBtn = document.getElementById('voiceSearchBtn');
    if (voiceBtn) {
        voiceBtn.addEventListener('click', () => {
            openModal('voiceModal');
            setTimeout(() => {
                document.getElementById('voiceStatusText').innerText = 'Recognized: "Electrician in Rampur Village"';
                setTimeout(() => {
                    closeModal('voiceModal');
                    document.getElementById('categorySelect').value = 'electrical';
                    document.getElementById('locationInput').value = 'Rampur Village';
                    document.getElementById('searchSubmitBtn').click();
                }, 1500);
            }, 2200);
        });
    }

    // Partner Registration Portal Application Handler
    const regForm = document.getElementById('partnerRegForm');
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const village = document.getElementById('regVillage').value;
            const appRefId = 'SMD-2026-' + Math.floor(100000 + Math.random() * 900000);

            const modalTitle = document.getElementById('bookingModalTitle');
            const modalBody = document.getElementById('bookingModalBody');

            modalTitle.innerHTML = `<i class="fa-solid fa-file-signature" style="color: var(--accent-orange);"></i> Application Submitted for Verification`;
            modalBody.innerHTML = `
                <div style="padding: 10px 0;">
                    <div style="width: 60px; height: 60px; border-radius: 9999px; background: rgba(13, 43, 91, 0.1); color: var(--primary-navy); font-size: 2rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                        <i class="fa-solid fa-clipboard-check"></i>
                    </div>
                    <h4 style="text-align:center;">Application Reference: <span style="color:var(--accent-orange);">${appRefId}</span></h4>
                    <p style="color: var(--text-muted); font-size: 0.88rem; text-align:center; margin-top: 4px;">Applicant Name: <strong>${name}</strong> (${village})</p>

                    <div style="background: var(--bg-light); border: 1px solid var(--border-color); padding: 16px; border-radius: var(--radius-md); margin-top: 16px; font-size: 0.85rem;">
                        <strong style="display:block; color: var(--primary-navy); margin-bottom: 8px;">📋 Verification Roadmap:</strong>
                        <div style="display: flex; flex-direction: column; gap: 6px; color: var(--text-muted);">
                            <div>✓ Step 1: Digital Application & Skill Selection (Completed)</div>
                            <div>⏳ Step 2: Aadhaar Identity & ITI Certificate Audit (In Progress)</div>
                            <div>⏳ Step 3: Physical Visit by District Officer (Scheduled within 24h)</div>
                            <div>⏳ Step 4: Sarpanch Digital Endorsement Sync & Badge Grant</div>
                        </div>
                    </div>

                    <div style="margin-top: 16px; text-align: center; font-size: 0.8rem; color: var(--text-muted);">
                        District Onboarding Desk: <strong>1800-123-7262</strong> • Status updates will be sent via SMS to your mobile.
                    </div>
                    
                    <button class="btn-primary" style="width:100%; margin-top:16px; justify-content:center;" onclick="closeModal('bookingModal')">
                        Close Receipt
                    </button>
                </div>
            `;
            openModal('bookingModal');
            regForm.reset();
        });
    }

    const chatBtn = document.getElementById('chatBtn');
    const chatModal = document.getElementById('chatModal');
    const closeChatBtn = document.getElementById('closeChatBtn');

    if (chatBtn && chatModal) {
        chatBtn.addEventListener('click', () => {
            chatModal.style.display = chatModal.style.display === 'flex' ? 'none' : 'flex';
        });
        closeChatBtn.addEventListener('click', () => {
            chatModal.style.display = 'none';
        });
    }

    const sendChatBtn = document.getElementById('sendChatBtn');
    const chatInput = document.getElementById('chatInput');
    if (sendChatBtn && chatInput) {
        sendChatBtn.addEventListener('click', handleChatSubmit);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleChatSubmit();
        });
    }
}

// Photo Upload Listeners
function initPhotoUploadListeners() {
    const searchPhotoInput = document.getElementById('searchPhotoInput');
    const searchPhotoPreview = document.getElementById('searchPhotoPreview');
    const aiScanStatus = document.getElementById('aiScanStatus');

    if (searchPhotoInput) {
        searchPhotoInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(evt) {
                searchPhotoPreview.src = evt.target.result;
                searchPhotoPreview.style.display = 'block';
                
                aiScanStatus.innerHTML = `<span style="color: var(--neon-blue); font-weight:800;"><i class="fa-solid fa-spinner fa-spin"></i> Samadhan AI Vision Scanning Image...</span>`;

                setTimeout(() => {
                    aiScanStatus.innerHTML = `<span style="color: #10B981; font-weight:800;"><i class="fa-solid fa-circle-check"></i> AI Diagnosis: Main Tap Valve Seal Corrosion Detected! (Est: ₹199)</span>`;
                    document.getElementById('categorySelect').value = 'plumbing';
                    filterCategory('plumbing');
                }, 1800);
            };
            reader.readAsDataURL(file);
        });
    }

    const chatCameraBtn = document.getElementById('chatCameraBtn');
    const chatPhotoInput = document.getElementById('chatPhotoInput');

    if (chatCameraBtn && chatPhotoInput) {
        chatCameraBtn.addEventListener('click', () => chatPhotoInput.click());

        chatPhotoInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(evt) {
                appendChatMessage(`<img src="${evt.target.result}" style="max-width:100%; border-radius:10px; margin-bottom:4px;"> <div>Attached Photo of Problem</div>`, 'user');

                setTimeout(() => {
                    const aiPhotoReply = `
                        📷 <strong>SAMADHAN AI COMPUTER VISION RESULT:</strong><br>
                        • <strong>Identified Issue:</strong> Main Pipe Valve Leakage & Washer Corrosion.<br>
                        • <strong>Recommended Service:</strong> Plumbing Services.<br>
                        • <strong>Standard Job Cost:</strong> ₹199.<br>
                        • <strong>Safety Tip:</strong> Turn off main water stopcock outside.<br><br>
                        <button class="btn-primary" style="padding:6px 12px; font-size:0.8rem;" onclick="closeModal('chatModal'); openBookingModal('pro-2');">
                            <i class="fa-solid fa-calendar-check"></i> Book Recommended Plumber (Suresh Patil)
                        </button>
                    `;
                    appendChatMessage(aiPhotoReply, 'bot');
                }, 1600);
            };
            reader.readAsDataURL(file);
        });
    }
}

function triggerChatPhotoUpload() {
    const chatPhotoInput = document.getElementById('chatPhotoInput');
    if (chatPhotoInput) chatPhotoInput.click();
}

function speakPageText() {
    const text = document.getElementById('heroSubheading').innerText;
    speakText(text);
}

function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95;
        const lang = document.getElementById('langSelect').value;
        if (lang === 'hi') utterance.lang = 'hi-IN';
        else if (lang === 'mr') utterance.lang = 'mr-IN';
        else utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    }
}

function startGuidedJudgeTour() {
    closeModal('judgeModal');

    const searchElem = document.getElementById('search');
    if (searchElem) searchElem.scrollIntoView({ behavior: 'smooth' });

    setTimeout(() => {
        const aiScanStatus = document.getElementById('aiScanStatus');
        if (aiScanStatus) {
            aiScanStatus.innerHTML = `<span style="color: var(--neon-blue); font-weight:800;"><i class="fa-solid fa-spinner fa-spin"></i> Demo Mode: AI Vision Scanning Photo...</span>`;
            setTimeout(() => {
                aiScanStatus.innerHTML = `<span style="color: #10B981; font-weight:800;"><i class="fa-solid fa-circle-check"></i> Demo AI Diagnosis: Leaking Tap Washer (Est: ₹199)</span>`;
                filterCategory('plumbing');
            }, 1500);
        }

        setTimeout(() => {
            const archElem = document.getElementById('architecture');
            if (archElem) archElem.scrollIntoView({ behavior: 'smooth' });

            setTimeout(() => {
                const chatModal = document.getElementById('chatModal');
                if (chatModal) chatModal.style.display = 'flex';
                sendQuickPrompt('Emergency Tips');

                setTimeout(() => {
                    openGpsModal('Ramesh Kumar Sharma (MH 11 AT 4921)');
                }, 3000);
            }, 2000);
        }, 2500);
    }, 1500);
}

function initOneVisitCalculator() {
    const checkboxes = document.querySelectorAll('.skill-chk');
    checkboxes.forEach(chk => {
        chk.addEventListener('change', updateSavings);
    });
    updateSavings();
}

function updateSavings() {
    const checked = document.querySelectorAll('.skill-chk:checked');
    let totalCost = 0;
    checked.forEach(chk => totalCost += parseInt(chk.value));

    const travelSavings = checked.length > 1 ? (checked.length - 1) * 150 : 0;
    const finalCost = totalCost;

    const savingsText = document.getElementById('savingsText');
    if (savingsText) {
        savingsText.innerText = `Total Cost: ₹${finalCost} | Saved ₹${travelSavings} in Travel Charges!`;
    }
}

function triggerOneVisitBooking() {
    const modalTitle = document.getElementById('bookingModalTitle');
    const modalBody = document.getElementById('bookingModalBody');

    modalTitle.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles" style="color: var(--accent-orange);"></i> One Visit Booking Confirmed`;
    modalBody.innerHTML = `
        <div style="padding: 10px 0;">
            <p style="font-size: 0.95rem; margin-bottom: 12px;">We have matched your selected issues to <strong>Ramesh Kumar Sharma</strong> (Multi-Skilled Electrician & Plumber).</p>
            <div style="background: var(--bg-light); padding: 14px; border-radius: var(--radius-md); font-size: 0.9rem; margin-bottom: 16px;">
                <div>• Tap & Pipe Leakage Fix</div>
                <div>• Ceiling Fan Capacitor Fix</div>
                <div>• Vehicle: <strong>MH 11 AT 4921</strong></div>
                <div>• Scheduled Visit: <strong>Today, 3:00 PM</strong></div>
            </div>
            <div style="display: flex; gap: 10px;">
                <button class="btn-primary" style="flex: 1; justify-center;" onclick="closeModal('bookingModal'); openGpsModal('Ramesh Kumar Sharma', 'MH 11 AT 4921');">
                    <i class="fa-solid fa-location-crosshairs"></i> Track Live GPS
                </button>
                <button class="btn-secondary" style="flex: 1; justify-center;" onclick="closeModal('bookingModal'); openUpiDemoModal();">
                    <i class="fa-solid fa-qrcode"></i> Pay via UPI QR
                </button>
            </div>
        </div>
    `;
    openModal('bookingModal');
}

function handleChatSubmit() {
    const input = document.getElementById('chatInput');
    const query = input.value.trim();
    if (!query) return;

    appendChatMessage(query, 'user');
    input.value = '';

    setTimeout(() => {
        const reply = generateAiReply(query);
        appendChatMessage(reply, 'bot');
    }, 600);
}

function sendQuickPrompt(promptText) {
    appendChatMessage(promptText, 'user');
    setTimeout(() => {
        const reply = generateAiReply(promptText);
        appendChatMessage(reply, 'bot');
    }, 500);
}

function appendChatMessage(msgText, sender) {
    const container = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerHTML = msgText;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
}

function generateAiReply(query) {
    const q = query.toLowerCase();

    if (q.includes('shock') || q.includes('leak') || q.includes('emergency') || q.includes('fire') || q.includes('spark')) {
        return `🚨 <strong>EMERGENCY SAFETY TIPS BEFORE HELP ARRIVES:</strong><br>
        1. For electrical sparks: Immediately switch off the main MCB power switch.<br>
        2. For major pipe burst: Close the main water supply valve outside.<br>
        3. Do not touch wet electrical wires.<br>
        Our emergency team is available 24x7 at <strong>1800-123-7262</strong>!`;
    }

    if (q.includes('cost') || q.includes('estimate') || q.includes('price')) {
        return `💰 <strong>Standard Samadhan Village Rate Card:</strong><br>
        • Electrical Repairs: ₹149<br>
        • Fan Repairs & Winding: ₹129<br>
        • Plumbing Leakage: ₹199<br>
        • Water Motor Repair: ₹299<br>
        Use our <strong>One Visit Booking</strong> to save up to 40%!`;
    }

    if (q.includes('badge') || q.includes('trust') || q.includes('verify')) {
        return `🛡️ <strong>Samadhan Trust Badges Explained:</strong><br>
        • 🏷️ <strong>Locally Recommended:</strong> Sarpanch or neighbour endorsed.<br>
        • 🆔 <strong>Identity Submitted:</strong> Aadhaar verified.<br>
        • 📜 <strong>Certificate Verified:</strong> ITI diploma checked.<br>
        • ✅ <strong>Admin Approved:</strong> Verified background.`;
    }

    return `I can assist you with booking local experts, estimating repair costs, or guiding you on our One Visit multi-skill service. You can also click 📷 to upload a photo of your problem for instant AI computer vision diagnosis!`;
}

function openUpiDemoModal() {
    openModal('upiModal');
}

function simulateUpiSuccess() {
    const amountText = document.getElementById('upiAmountText');
    amountText.innerHTML = `
        <div style="color: #10B981; font-size: 1.3rem;">
            <i class="fa-solid fa-circle-check"></i> ₹278 Paid Successfully!
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">Txn ID: UPI-SMD-98712398 | 7-Day Warranty Generated ✓</p>
    `;
    setTimeout(() => {
        closeModal('upiModal');
    }, 2500);
}

function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.style.display = 'flex';
}

function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.style.display = 'none';
}

function openBookingModal(proId) {
    const pro = PROS.find(p => p.id === proId);
    if (!pro) return;

    const modalTitle = document.getElementById('bookingModalTitle');
    const modalBody = document.getElementById('bookingModalBody');

    modalTitle.innerHTML = `<i class="fa-solid fa-calendar-check" style="color: var(--accent-orange);"></i> Book ${pro.name}`;
    modalBody.innerHTML = `
        <div style="padding: 10px 0;">
            <div style="display:flex; gap: 12px; align-items: center; margin-bottom: 16px;">
                <img src="${pro.avatar}" style="width: 54px; height: 54px; border-radius: 9999px; object-fit: cover;">
                <div>
                    <strong>${pro.name}</strong> (${pro.primarySkill})
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${pro.village} • ${pro.distance}</div>
                    <div style="font-size: 0.75rem; color: var(--accent-orange);">Vehicle: ${pro.vehicleNo || 'MH 11 AT 4921'}</div>
                </div>
            </div>
            
            <div style="margin-bottom: 12px;">
                <label style="font-size: 0.85rem; font-weight: 800;">Select Time Slot Today:</label>
                <select class="form-control" style="margin-top: 4px;">
                    <option>Today - 2:00 PM to 3:00 PM</option>
                    <option>Today - 4:00 PM to 5:00 PM</option>
                    <option>Tomorrow - 10:00 AM to 11:00 AM</option>
                </select>
            </div>

            <div style="margin-bottom: 16px;">
                <label style="font-size: 0.85rem; font-weight: 800;">Describe Problem / Attach Photo:</label>
                <textarea class="form-control" rows="2" placeholder="e.g. Switchboard sparking or tap leak..."></textarea>
            </div>

            <button class="btn-primary" style="width: 100%; justify-content: center;" onclick="confirmBooking('${pro.name}', '${pro.vehicleNo}')">
                Confirm Appointment Slot (Pay After Work)
            </button>
        </div>
    `;
    openModal('bookingModal');
}

function confirmBooking(proName, vehicleNo) {
    const bookingId = 'BK-2026-' + Math.floor(1000 + Math.random() * 9000);
    const modalBody = document.getElementById('bookingModalBody');
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 20px 0;">
            <i class="fa-solid fa-circle-check" style="font-size: 3rem; color: #10B981; margin-bottom: 12px;"></i>
            <h3>Appointment Scheduled with ${proName}!</h3>
            <p style="color: var(--text-muted); font-size: 0.88rem; margin: 4px 0 14px;">Booking Slip ID: <strong style="color: var(--primary-navy);">${bookingId}</strong></p>

            <div style="background: var(--bg-light); border: 1px solid var(--border-color); padding: 14px; border-radius: var(--radius-md); font-size: 0.85rem; text-align: left; margin-bottom: 16px;">
                <div>• Technician: <strong>${proName}</strong></div>
                <div>• Vehicle: <strong>${vehicleNo || 'MH 11 AT 4921'}</strong></div>
                <div>• Warranty Pass Code: <strong>WRN-2026-9912 (7 Days)</strong></div>
                <div>• Arrival ETA: <strong>Under 20 Mins</strong></div>
            </div>

            <div style="display: flex; gap: 10px;">
                <button class="btn-primary" style="flex:1; justify-content: center;" onclick="closeModal('bookingModal'); openGpsModal('${proName}', '${vehicleNo}');">
                    <i class="fa-solid fa-location-crosshairs"></i> Track Live GPS
                </button>
                <button class="btn-secondary" style="flex:1; justify-content: center;" onclick="closeModal('bookingModal'); openUpiDemoModal();">
                    <i class="fa-solid fa-qrcode"></i> Pay UPI QR
                </button>
            </div>
        </div>
    `;
}

function openGpsModal(proName, vehicleNo) {
    const veh = vehicleNo || 'MH 11 AT 4921';
    document.getElementById('gpsTrackerName').innerText = `Technician ${proName} (${veh}) is En Route`;
    openModal('gpsModal');
}

// Scroll progress bar
function initScrollProgress() {
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const progressBar = document.getElementById('progressBar');
        if (progressBar) progressBar.style.width = scrolled + "%";
    });
}
