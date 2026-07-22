/* ==========================================================================
   STYLEPULSE AI - JAVASCRIPT APPLICATION LOGIC
   Features:
   - Interactive Style Matcher Wizard with AI logic
   - Trend Lookbook Catalog with multi-filter & live search
   - Mix & Match Studio with dynamic color/style harmony calculation
   - Saved Wardrobe Drawer with localStorage persistence
   - Quick View Outfit Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Application State
    const state = {
        savedWardrobe: JSON.parse(localStorage.getItem('stylepulse_saved')) || [],
        wizardStep: 1,
        wizardAnswers: {
            occasion: 'casual',
            aesthetic: 'quiet_luxury',
            weather: 'warm',
            fit: 'oversized'
        },
        studioSelected: {
            top: null,
            outerwear: null,
            bottom: null,
            footwear: null,
            accessory: null
        },
        lookbookFilter: 'all',
        lookbookSearchQuery: '',
        lookbookSort: 'trending'
    };

    // Database of Outfits (Lookbooks)
    const OUTFITS_DATA = [
        {
            id: 'look-1',
            title: 'Quiet Luxury Autumn Ensemble',
            aesthetic: 'quiet_luxury',
            trendScore: 98.4,
            category: 'quiet_luxury',
            weather: 'mild',
            occasion: 'casual',
            image: 'assets/outfit_quiet_luxury.png',
            summary: 'Double-Breasted Camel Trench + Cream Cashmere Knit + Pleated Trousers',
            palette: ['#D4B895', '#F5EBE6', '#3D2314', '#1A1A1A'],
            components: {
                outerwear: 'Tailored Camel Trench Coat',
                top: 'Cable-Knit Cashmere Crewneck (Off-White)',
                bottom: 'Pleated High-Waist Wool Trousers',
                footwear: 'Burnished Calfskin Penny Loafers',
                accessory: 'Gold Mesh Watch & Cardholder'
            },
            reasoning: 'The benchmark of modern Quiet Luxury. Tone-on-tone camel and cream create elegant height while providing crisp weather warmth.',
            shopLinks: [
                { name: 'Tailored Camel Trench', price: '$220', vendor: 'Nordstrom' },
                { name: 'Cashmere Knit Sweater', price: '$140', vendor: 'Uniqlo +J' },
                { name: 'Pleated Wool Trousers', price: '$95', vendor: 'COS' }
            ]
        },
        {
            id: 'look-2',
            title: 'Urban Street Tech & Cargo',
            aesthetic: 'streetwear',
            trendScore: 96.8,
            category: 'streetwear',
            weather: 'mild',
            occasion: 'streetwear',
            image: 'assets/outfit_streetwear.png',
            summary: 'Graphic Oversized Hoodie + Matte Black Cargos + Retro Dunk Highs',
            palette: ['#121212', '#E63946', '#F1FAEE', '#457B9D'],
            components: {
                outerwear: 'Oversized Heavyweight Hoodie (Graphic)',
                top: 'Boxy Vintage Wash Cotton Tee',
                bottom: 'Multi-Pocket Technical Cargo Joggers',
                footwear: 'Retro High-Top Leather Sneakers',
                accessory: 'Tactical Crossbody Sling & Bucket Hat'
            },
            reasoning: 'Utilitarian street culture meets modern cyber silhouettes. High-top contrast sneakers anchor the relaxed, graphic top heavy drape.',
            shopLinks: [
                { name: 'Heavyweight Graphic Hoodie', price: '$85', vendor: 'SSENSE' },
                { name: 'Technical Cargo Pants', price: '$110', vendor: 'Nike Tech' },
                { name: 'High-Top Leather Dunks', price: '$135', vendor: 'StockX' }
            ]
        },
        {
            id: 'look-3',
            title: 'Parisian Trench & Striped Chic',
            aesthetic: 'parisian',
            trendScore: 94.2,
            category: 'parisian',
            weather: 'warm',
            occasion: 'office',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
            summary: 'Breton Stripe Cotton Top + Structured Tailored Pants + Crimson Beret',
            palette: ['#0A192F', '#F8F9FA', '#C1121F', '#212529'],
            components: {
                outerwear: 'Lightweight Unstructured Blazer',
                top: 'French Navy Breton Stripe Longsleeve',
                bottom: 'High-Rise Straight Cut Tailored Denim',
                footwear: 'Pointed Toe Leather Ballet Flats',
                accessory: 'Crimson Wool Beret & Tortoise Sunglasses'
            },
            reasoning: 'Timeless Parisian minimalism updated with sharp tailored denim and iconic striped graphic elements.',
            shopLinks: [
                { name: 'Breton Stripe Shirt', price: '$55', vendor: 'Sézane' },
                { name: 'Straight Denim Trousers', price: '$88', vendor: 'Everlane' }
            ]
        },
        {
            id: 'look-4',
            title: 'Y2K Cyberpunk Metallic Matrix',
            aesthetic: 'y2k',
            trendScore: 92.5,
            category: 'y2k',
            weather: 'cold',
            occasion: 'party',
            image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
            summary: 'Metallic Puffer Jacket + Mesh Layered Top + Chunky Platform Boots',
            palette: ['#C0C0C0', '#0D0D0D', '#7B2CBF', '#00F5D4'],
            components: {
                outerwear: 'Silver Metallic Oversized Puffer',
                top: 'Cyber Sheer Printed Mesh Body',
                bottom: 'Wide-Leg Liquid Leather Pants',
                footwear: 'Chunky Lug-Sole Combat Platform Boots',
                accessory: 'Visor Shield Sunglasses & Silver Chain'
            },
            reasoning: 'Futuristic Y2K aesthetics high on contrast and texture reflections for nightlife statement dressing.',
            shopLinks: [
                { name: 'Silver Puffer Jacket', price: '$160', vendor: 'ASOS' },
                { name: 'Lug Sole Combat Boots', price: '$190', vendor: 'Dr. Martens' }
            ]
        },
        {
            id: 'look-5',
            title: 'Coastal Resort Linen Breeze',
            aesthetic: 'resort',
            trendScore: 95.1,
            category: 'resort',
            weather: 'warm',
            occasion: 'vacation',
            image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
            summary: 'Relaxed Open Linen Shirt + Cream Pleated Shorts + Woven Leather Slides',
            palette: ['#EAE2B7', '#003049', '#FDF0D5', '#C67D0A'],
            components: {
                outerwear: 'Unbuttoned Linen Overshirt (Sand)',
                top: 'Ribbed White Tank top',
                bottom: 'Pleated Linen Blend Shorts (Cream)',
                footwear: 'Handwoven Italian Leather Slides',
                accessory: 'Woven Straw Tote & Aviator Sunglasses'
            },
            reasoning: 'Breezy summer resort chic pairing ultra-breathable linen with sun-washed earth tones.',
            shopLinks: [
                { name: '100% Italian Linen Shirt', price: '$78', vendor: 'Mango Man' },
                { name: 'Woven Leather Slides', price: '$90', vendor: 'Zara' }
            ]
        },
        {
            id: 'look-6',
            title: 'Espresso Monochromatic Old Money',
            aesthetic: 'quiet_luxury',
            trendScore: 97.9,
            category: 'quiet_luxury',
            weather: 'cold',
            occasion: 'date_night',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
            summary: 'Espresso Wool Overcoat + Mocha Turtle Neck + Dark Chocolate Trousers',
            palette: ['#2B1E1A', '#4A3525', '#8C6D58', '#E6D7C3'],
            components: {
                outerwear: 'Double-Breasted Espresso Wool Overcoat',
                top: 'Fine Merino Wool Turtleneck Sweater',
                bottom: 'Tapered Mocha Wool Dress Trousers',
                footwear: 'Chelsea Boots in Dark Brown Suede',
                accessory: 'Leather Strap Minimalist Chronograph'
            },
            reasoning: 'Monochromatic warm brown depth is 2026’s top quiet luxury color story for evening dining and dates.',
            shopLinks: [
                { name: 'Wool Overcoat Espresso', price: '$290', vendor: 'REISS' },
                { name: 'Suede Chelsea Boots', price: '$165', vendor: 'Thursday Boots' }
            ]
        }
    ];

    // Closet Items Database for Mix & Match Studio
    const CLOSET_ITEMS = {
        top: [
            { id: 't1', title: 'Cream Cashmere Crewneck', icon: 'fa-shirt', color: '#F5EBE6', vibe: 'quiet_luxury' },
            { id: 't2', title: 'Black Heavyweight Graphic Hoodie', icon: 'fa-shirt', color: '#1A1A1A', vibe: 'streetwear' },
            { id: 't3', title: 'French Breton Stripe Longsleeve', icon: 'fa-shirt', color: '#0A192F', vibe: 'parisian' },
            { id: 't4', title: 'Open Linen Resort Shirt', icon: 'fa-shirt', color: '#EAE2B7', vibe: 'resort' },
            { id: 't5', title: 'Cyber Mesh Print Top', icon: 'fa-bolt', color: '#7B2CBF', vibe: 'y2k' }
        ],
        outerwear: [
            { id: 'o1', title: 'Camel Double Trench Coat', icon: 'fa-vest', color: '#D4B895', vibe: 'quiet_luxury' },
            { id: 'o2', title: 'Espresso Double Wool Coat', icon: 'fa-vest', color: '#2B1E1A', vibe: 'quiet_luxury' },
            { id: 'o3', title: 'Silver Metallic Puffer', icon: 'fa-snowflake', color: '#C0C0C0', vibe: 'y2k' },
            { id: 'o4', title: 'Structured Unlined Navy Blazer', icon: 'fa-vest', color: '#0A192F', vibe: 'parisian' }
        ],
        bottom: [
            { id: 'b1', title: 'Pleated Wool Trousers (Cream)', icon: 'fa-socks', color: '#F5EBE6', vibe: 'quiet_luxury' },
            { id: 'b2', title: 'Multi-Pocket Black Cargos', icon: 'fa-socks', color: '#121212', vibe: 'streetwear' },
            { id: 'b3', title: 'Straight Cut Selvedge Denim', icon: 'fa-socks', color: '#1B263B', vibe: 'parisian' },
            { id: 'b4', title: 'Pleated Linen Shorts (Sand)', icon: 'fa-socks', color: '#EAE2B7', vibe: 'resort' }
        ],
        footwear: [
            { id: 'f1', title: 'Burnished Calfskin Penny Loafers', icon: 'fa-shoe-prints', color: '#3D2314', vibe: 'quiet_luxury' },
            { id: 'f2', title: 'High-Top Leather Dunks', icon: 'fa-shoe-prints', color: '#E63946', vibe: 'streetwear' },
            { id: 'f3', title: 'Suede Chelsea Boots (Brown)', icon: 'fa-shoe-prints', color: '#4A3525', vibe: 'quiet_luxury' },
            { id: 'f4', title: 'Lug-Sole Platform Combat Boots', icon: 'fa-shoe-prints', color: '#0D0D0D', vibe: 'y2k' }
        ],
        accessory: [
            { id: 'a1', title: 'Gold Mesh Watch & Cardholder', icon: 'fa-glasses', color: '#D4B895', vibe: 'quiet_luxury' },
            { id: 'a2', title: 'Tactical Sling & Bucket Hat', icon: 'fa-glasses', color: '#121212', vibe: 'streetwear' },
            { id: 'a3', title: 'Visor Sunglasses & Silver Chain', icon: 'fa-glasses', color: '#C0C0C0', vibe: 'y2k' }
        ]
    };

    /* --------------------------------------------------------------------------
       1. INITIALIZATION & RENDER
       -------------------------------------------------------------------------- */
    function init() {
        renderLookbooks();
        renderClosetItems('top');
        updateSavedWardrobeUI();
        setupEventListeners();
    }

    /* --------------------------------------------------------------------------
       2. WIZARD STEP NAVIGATION LOGIC
       -------------------------------------------------------------------------- */
    const wizardPrevBtn = document.getElementById('wizardPrevBtn');
    const wizardNextBtn = document.getElementById('wizardNextBtn');
    const wizardSubmitBtn = document.getElementById('wizardSubmitBtn');
    const wizardProgress = document.getElementById('wizardProgress');

    function updateWizardStep(step) {
        state.wizardStep = step;
        wizardProgress.style.width = `${(step / 4) * 100}%`;

        // Update step indicator tabs
        document.querySelectorAll('.step-indicator').forEach(ind => {
            const stepNum = parseInt(ind.dataset.step);
            ind.classList.toggle('active', stepNum === step);
        });

        // Update step panes
        document.querySelectorAll('.wizard-step-pane').forEach((pane, idx) => {
            pane.classList.toggle('active', (idx + 1) === step);
        });

        // Update buttons
        wizardPrevBtn.style.display = step > 1 ? 'inline-flex' : 'none';
        if (step === 4) {
            wizardNextBtn.style.display = 'none';
            wizardSubmitBtn.style.display = 'inline-flex';
        } else {
            wizardNextBtn.style.display = 'inline-flex';
            wizardSubmitBtn.style.display = 'none';
        }
    }

    wizardNextBtn.addEventListener('click', () => {
        if (state.wizardStep < 4) updateWizardStep(state.wizardStep + 1);
    });

    wizardPrevBtn.addEventListener('click', () => {
        if (state.wizardStep > 1) updateWizardStep(state.wizardStep - 1);
    });

    wizardSubmitBtn.addEventListener('click', () => {
        // Collect form data
        const form = document.getElementById('wizardForm');
        state.wizardAnswers = {
            occasion: form.occasion.value,
            aesthetic: form.aesthetic.value,
            weather: form.weather.value,
            fit: form.fit.value
        };

        generateOutfitPrescription();
    });

    function generateOutfitPrescription() {
        // Match algorithms based on aesthetic & occasion
        const matchedLook = OUTFITS_DATA.find(o => o.aesthetic === state.wizardAnswers.aesthetic) || OUTFITS_DATA[0];
        
        // Show result box
        const resultContainer = document.getElementById('recommendationResult');
        document.getElementById('resTitle').textContent = matchedLook.title;
        document.getElementById('resDescription').textContent = matchedLook.summary;
        document.getElementById('resImage').src = matchedLook.image;
        document.getElementById('resReasoning').textContent = `"${matchedLook.reasoning}"`;

        // Components stack
        const compList = document.getElementById('resComponents');
        compList.innerHTML = `
            <li><i class="fa-solid fa-vest"></i> <strong>Outerwear:</strong> ${matchedLook.components.outerwear}</li>
            <li><i class="fa-solid fa-shirt"></i> <strong>Top:</strong> ${matchedLook.components.top}</li>
            <li><i class="fa-solid fa-socks"></i> <strong>Bottom:</strong> ${matchedLook.components.bottom}</li>
            <li><i class="fa-solid fa-shoe-prints"></i> <strong>Footwear:</strong> ${matchedLook.components.footwear}</li>
            <li><i class="fa-solid fa-glasses"></i> <strong>Accessories:</strong> ${matchedLook.components.accessory}</li>
        `;

        // Palette bar
        const paletteBar = document.getElementById('resPaletteBar');
        paletteBar.innerHTML = matchedLook.palette.map(c => `<span class="color-dot" style="background: ${c};"></span>`).join('');

        resultContainer.style.display = 'block';
        resultContainer.scrollIntoView({ behavior: 'smooth' });

        // Save result button listener
        document.getElementById('saveResultBtn').onclick = () => {
            saveToWardrobe(matchedLook);
        };
    }

    /* --------------------------------------------------------------------------
       3. TREND LOOKBOOKS CATALOG & FILTERING
       -------------------------------------------------------------------------- */
    const lookbooksGrid = document.getElementById('lookbooksGrid');
    const lookbookSearch = document.getElementById('lookbookSearch');
    const sortSelect = document.getElementById('sortSelect');

    function renderLookbooks() {
        let filtered = OUTFITS_DATA.filter(item => {
            const matchesCat = state.lookbookFilter === 'all' || item.category === state.lookbookFilter;
            const query = state.lookbookSearchQuery.toLowerCase();
            const matchesQuery = !query || 
                item.title.toLowerCase().includes(query) || 
                item.summary.toLowerCase().includes(query) ||
                item.aesthetic.toLowerCase().includes(query);
            return matchesCat && matchesQuery;
        });

        // Sort
        if (state.lookbookSort === 'trending') {
            filtered.sort((a, b) => b.trendScore - a.trendScore);
        }

        if (filtered.length === 0) {
            lookbooksGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <i class="fa-solid fa-magnifying-glass empty-icon"></i>
                    <p>No outfits matched your current search criteria.</p>
                </div>
            `;
            return;
        }

        lookbooksGrid.innerHTML = filtered.map(look => {
            const isSaved = state.savedWardrobe.some(s => s.id === look.id);
            return `
                <div class="lookbook-card">
                    <div class="card-image-wrap">
                        <span class="trend-badge"><i class="fa-solid fa-fire"></i> ${look.trendScore}% MATCH</span>
                        <button class="bookmark-btn ${isSaved ? 'active' : ''}" onclick="toggleSaveLook('${look.id}')" title="Save to Wardrobe">
                            <i class="fa-solid fa-heart"></i>
                        </button>
                        <img src="${look.image}" alt="${look.title}">
                    </div>
                    <div class="card-content">
                        <span class="look-aesthetic">${look.aesthetic.replace('_', ' ')}</span>
                        <h3 class="look-title">${look.title}</h3>
                        <p class="look-items-summary">${look.summary}</p>
                        <div class="card-footer">
                            <button class="view-details-btn" onclick="openOutfitModal('${look.id}')">
                                Quick Details <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Category Pill Filters
    document.querySelectorAll('#categoryFilterPills .pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#categoryFilterPills .pill-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.lookbookFilter = btn.dataset.cat;
            renderLookbooks();
        });
    });

    lookbookSearch.addEventListener('input', (e) => {
        state.lookbookSearchQuery = e.target.value;
        renderLookbooks();
    });

    sortSelect.addEventListener('change', (e) => {
        state.lookbookSort = e.target.value;
        renderLookbooks();
    });

    /* --------------------------------------------------------------------------
       4. MIX & MATCH STUDIO LOGIC
       -------------------------------------------------------------------------- */
    const closetTabs = document.querySelectorAll('#closetCategoryTabs .closet-tab');
    const closetItemsGrid = document.getElementById('closetItemsGrid');

    closetTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            closetTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderClosetItems(tab.dataset.type);
        });
    });

    function renderClosetItems(type) {
        const items = CLOSET_ITEMS[type] || [];
        closetItemsGrid.innerHTML = items.map(item => {
            const isSelected = state.studioSelected[type]?.id === item.id;
            return `
                <div class="closet-item-card ${isSelected ? 'selected' : ''}" onclick="selectStudioItem('${type}', '${item.id}')">
                    <div class="item-icon-box" style="color: ${item.color};">
                        <i class="fa-solid ${item.icon}"></i>
                    </div>
                    <div class="item-title">${item.title}</div>
                </div>
            `;
        }).join('');
    }

    window.selectStudioItem = function(type, itemId) {
        const item = CLOSET_ITEMS[type].find(i => i.id === itemId);
        state.studioSelected[type] = item;

        // Render Canvas Slot
        const slotEl = document.getElementById(`slot-${type}`);
        slotEl.innerHTML = `
            <div class="selected-item-tag">
                <i class="fa-solid ${item.icon}" style="color: ${item.color};"></i>
                <span>${item.title}</span>
            </div>
        `;

        renderClosetItems(type);
        calculateStudioHarmony();
    };

    function calculateStudioHarmony() {
        const selectedTypes = Object.values(state.studioSelected).filter(Boolean);
        const count = selectedTypes.length;

        if (count === 0) {
            document.getElementById('studioScoreValue').textContent = '0%';
            document.getElementById('studioMeterFill').style.width = '0%';
            document.getElementById('studioScoreFeedback').textContent = 'Select pieces from the closet to analyze color and trend harmony.';
            document.getElementById('saveStudioOutfitBtn').disabled = true;
            return;
        }

        // Calculate harmony based on aesthetic vibe match
        const vibes = selectedTypes.map(i => i.vibe);
        const uniqueVibes = new Set(vibes);
        
        let score = 60 + (count * 6);
        if (uniqueVibes.size === 1 && count >= 3) {
            score = 98; // Monochromatic / unified style synergy!
        } else if (uniqueVibes.size === 2) {
            score = 88;
        }

        score = Math.min(score, 100);

        document.getElementById('studioScoreValue').textContent = `${score}%`;
        document.getElementById('studioMeterFill').style.width = `${score}%`;
        document.getElementById('studioScoreFeedback').textContent = score >= 90 ? 
            '🔥 Flawless Trend Cohesion! Color palette and garment textures are aligned.' : 
            '✨ Balanced Eclectic Combination! Great for personal statement styling.';

        document.getElementById('saveStudioOutfitBtn').disabled = false;
    }

    document.getElementById('clearStudioBtn').addEventListener('click', () => {
        state.studioSelected = { top: null, outerwear: null, bottom: null, footwear: null, accessory: null };
        ['top', 'outerwear', 'bottom', 'footwear', 'accessory'].forEach(type => {
            document.getElementById(`slot-${type}`).innerHTML = `<span class="empty-placeholder">Select ${type}</span>`;
        });
        const activeTab = document.querySelector('#closetCategoryTabs .closet-tab.active');
        if (activeTab) renderClosetItems(activeTab.dataset.type);
        calculateStudioHarmony();
    });

    document.getElementById('saveStudioOutfitBtn').addEventListener('click', () => {
        const customOutfit = {
            id: 'custom-' + Date.now(),
            title: 'Custom Studio Composition',
            aesthetic: 'Custom Match',
            trendScore: parseInt(document.getElementById('studioScoreValue').textContent),
            image: state.studioSelected.outerwear ? 'assets/outfit_quiet_luxury.png' : 'assets/outfit_streetwear.png',
            summary: Object.values(state.studioSelected).filter(Boolean).map(i => i.title).join(' + ')
        };
        saveToWardrobe(customOutfit);
    });

    /* --------------------------------------------------------------------------
       5. SAVED WARDROBE & LOCAL STORAGE
       -------------------------------------------------------------------------- */
    window.toggleSaveLook = function(id) {
        const look = OUTFITS_DATA.find(o => o.id === id);
        if (!look) return;

        const existsIdx = state.savedWardrobe.findIndex(s => s.id === id);
        if (existsIdx > -1) {
            state.savedWardrobe.splice(existsIdx, 1);
        } else {
            state.savedWardrobe.push(look);
        }

        saveWardrobeState();
    };

    function saveToWardrobe(item) {
        if (!state.savedWardrobe.some(s => s.id === item.id)) {
            state.savedWardrobe.push(item);
            saveWardrobeState();
            openWardrobeDrawer();
        }
    }

    function saveWardrobeState() {
        localStorage.setItem('stylepulse_saved', JSON.stringify(state.savedWardrobe));
        updateSavedWardrobeUI();
        renderLookbooks();
    }

    function updateSavedWardrobeUI() {
        document.getElementById('savedCountBadge').textContent = state.savedWardrobe.length;
        const listContainer = document.getElementById('wardrobeItemsList');

        if (state.savedWardrobe.length === 0) {
            listContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-shirt empty-icon"></i>
                    <p>Your saved wardrobe is currently empty.</p>
                    <small>Heart any outfit from recommendations or build one in the studio!</small>
                </div>
            `;
            return;
        }

        listContainer.innerHTML = state.savedWardrobe.map(item => `
            <div class="saved-item-card">
                <img src="${item.image}" alt="${item.title}" class="saved-item-img">
                <div class="saved-item-info">
                    <h4>${item.title}</h4>
                    <p>${item.summary}</p>
                </div>
                <button class="btn btn-sm text-accent" onclick="toggleSaveLook('${item.id}')" title="Remove">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    document.getElementById('clearWardrobeBtn').addEventListener('click', () => {
        state.savedWardrobe = [];
        saveWardrobeState();
    });

    /* --------------------------------------------------------------------------
       6. MODAL & DRAWER INTERACTION
       -------------------------------------------------------------------------- */
    const wardrobeDrawer = document.getElementById('wardrobeDrawer');
    const openWardrobeBtn = document.getElementById('openWardrobeBtn');
    const closeWardrobeBtn = document.getElementById('closeWardrobeBtn');
    const drawerOverlay = document.getElementById('drawerOverlay');

    function openWardrobeDrawer() {
        wardrobeDrawer.classList.add('active');
    }

    function closeWardrobeDrawer() {
        wardrobeDrawer.classList.remove('active');
    }

    openWardrobeBtn.addEventListener('click', openWardrobeDrawer);
    closeWardrobeBtn.addEventListener('click', closeWardrobeDrawer);
    drawerOverlay.addEventListener('click', closeWardrobeDrawer);

    // Quick View Modal
    const outfitModal = document.getElementById('outfitModal');
    const closeOutfitModal = document.getElementById('closeOutfitModal');
    const modalContent = document.getElementById('outfitModalContent');

    window.openOutfitModal = function(id) {
        const look = OUTFITS_DATA.find(o => o.id === id);
        if (!look) return;

        modalContent.innerHTML = `
            <div class="modal-look-header" style="margin-bottom: 20px;">
                <span class="match-score-badge"><i class="fa-solid fa-fire"></i> ${look.trendScore}% TREND HARMONY</span>
                <h2 style="font-family: var(--font-heading); font-size: 1.8rem; margin-top: 8px;">${look.title}</h2>
            </div>
            <img src="${look.image}" alt="${look.title}" style="width: 100%; height: 320px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
            <div class="modal-look-details">
                <h4 style="margin-bottom: 8px;"><i class="fa-solid fa-brain text-accent"></i> Stylist Insight</h4>
                <p style="color: var(--text-secondary); font-style: italic; margin-bottom: 20px;">"${look.reasoning}"</p>
                <button class="btn btn-primary btn-block" onclick="toggleSaveLook('${look.id}'); document.getElementById('outfitModal').classList.remove('active');">
                    <i class="fa-solid fa-heart"></i> Bookmark to My Wardrobe
                </button>
            </div>
        `;

        outfitModal.classList.add('active');
    };

    closeOutfitModal.addEventListener('click', () => outfitModal.classList.remove('active'));

    /* --------------------------------------------------------------------------
       7. LISTENERS & SETUP
       -------------------------------------------------------------------------- */
    function setupEventListeners() {
        // Smooth scroll nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    init();
});
