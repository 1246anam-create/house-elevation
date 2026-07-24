/* ========================================
   MODERN HOUSE FRONT ELEVATION - JAVASCRIPT
   ======================================== */

'use strict';

// ===== DOM REFERENCES =====
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const overlay = document.getElementById('overlay');
const navLinks = document.querySelectorAll('.nav__link');
const heroVisual = document.getElementById('heroVisual');
const elevation = document.getElementById('elevation');
const dayModeBtn = document.getElementById('dayModeBtn');
const nightModeBtn = document.getElementById('nightModeBtn');

// Customization elements
const customBody = document.getElementById('customBody');
const customRoof = document.getElementById('customRoof');
const customDoor = document.getElementById('customDoor');
const customLightBar = document.getElementById('customLightBar');
const customWindows = document.querySelectorAll('.customize__window');
const customBase = document.getElementById('customBase');
const customGround = document.getElementById('customGround');

// Gallery
const galleryItems = document.querySelectorAll('.gallery__item');
const galleryModal = document.getElementById('galleryModal');
const modalClose = document.getElementById('modalClose');
const modalIllustration = document.getElementById('modalIllustration');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');

// Elevation house elements
const houseFloors = document.querySelectorAll('.house__floor');
const houseRoof = document.getElementById('houseRoof');
const windows = document.querySelectorAll('.elevation .window__frame');
const windowPanes = document.querySelectorAll('.elevation .window__pane');
const doors = document.querySelectorAll('.elevation .door__frame');
const doorPanels = document.querySelectorAll('.elevation .door__panel');
const doorGlasses = document.querySelectorAll('.elevation .door__glass');
const gatePanels = document.querySelectorAll('.elevation__gate-panel');
const walls = document.querySelectorAll('.elevation__wall');
const sky = document.getElementById('elevationSky');
const ground = document.getElementById('elevationGround');
const pathway = document.getElementById('pathway');
const landscaping = document.getElementById('landscaping');
const sconceGlows = document.querySelectorAll('.sconce__glow');
const porchGlow = document.getElementById('porchGlow');

// ===== STATE =====
const state = {
    isNight: false,
    lightsOn: true,
    plantsVisible: true,
    wallColor: '#f5f5f0',
    windowColor: '#1a1a1a',
    gateStyle: 'modern',
    doorStyle: 'modern',
};

// ==========================================
// HEADER / NAVIGATION
// ==========================================

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    updateActiveNavLink();
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
});

overlay.addEventListener('click', closeMenu);

function closeMenu() {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Close menu on nav link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
    });
});

// ==========================================
// ACTIVE NAV LINK HIGHLIGHTING
// ==========================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id], footer[id]');
    let current = '';

    sections.forEach(section => {
        const top = section.offsetTop - 100;
        const bottom = top + section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ==========================================
// DAY / NIGHT MODE (Showcase Elevation)
// ==========================================
function setDayNight(mode) {
    if (mode === 'night') {
        elevation.classList.add('night');
        state.isNight = true;
        nightModeBtn.classList.add('active');
        dayModeBtn.classList.remove('active');
        // Sync customization night toggle
        document.getElementById('nightToggle').checked = true;
    } else {
        elevation.classList.remove('night');
        state.isNight = false;
        dayModeBtn.classList.add('active');
        nightModeBtn.classList.remove('active');
        document.getElementById('nightToggle').checked = false;
    }

    // If lights were turned off, keep them off even in night mode override
    if (!state.lightsOn) {
        sconceGlows.forEach(g => g.style.opacity = '0');
        porchGlow.style.opacity = '0';
    }
}

dayModeBtn.addEventListener('click', () => setDayNight('day'));
nightModeBtn.addEventListener('click', () => setDayNight('night'));

// ==========================================
// GALLERY MODAL / LIGHTBOX
// ==========================================
const galleryData = {
    front: {
        title: 'Front Elevation',
        desc: 'The complete front view showcasing the modern minimalist design with clean white walls and black aluminum windows.',
        bg: 'linear-gradient(135deg, #f5f5f0 0%, #e8e8e4 50%, #ddd 100%)',
    },
    day: {
        title: 'Daytime View',
        desc: 'Bathed in natural sunlight, the white facade radiates warmth and elegance against the clear blue sky.',
        bg: 'linear-gradient(180deg, #87CEEB 0%, #b8d4e8 50%, #8bc34a 100%)',
    },
    night: {
        title: 'Nighttime View',
        desc: 'The house transforms at night with warm LED lighting creating a cozy, inviting ambiance.',
        bg: 'linear-gradient(180deg, #0d1b2a 0%, #1b2838 100%)',
    },
    gate: {
        title: 'Entrance Gate',
        desc: 'A sleek black aluminum gate with geometric patterns provides both security and contemporary curb appeal.',
        bg: 'linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)',
    },
    entrance: {
        title: 'Main Entrance',
        desc: 'The modern entrance door features a minimalist design with glass panels and warm wood accents.',
        bg: 'linear-gradient(135deg, #f5f5f0 0%, #e8e4db 100%)',
    },
    windows: {
        title: 'Window Design',
        desc: 'Large black-framed aluminum windows provide abundant natural light and create striking visual contrast.',
        bg: 'linear-gradient(135deg, #f5f5f0 0%, #e8e8e4 100%)',
    },
    lighting: {
        title: 'Exterior Lighting',
        desc: 'Strategically placed warm LED fixtures highlight architectural features and create depth.',
        bg: 'linear-gradient(180deg, #0d1b2a 0%, #1b2838 100%)',
    },
    landscape: {
        title: 'Landscaping',
        desc: 'Minimalist landscaping with ornamental plants and greenery softens the modern architecture.',
        bg: 'linear-gradient(180deg, #8bc34a 0%, #7cb342 40%, #6d9b34 100%)',
    },
};

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const view = item.dataset.view;
        const data = galleryData[view];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalIllustration.style.background = data.bg;

        // Add decorative house shape to modal illustration
        modalIllustration.innerHTML = '';
        const houseShape = document.createElement('div');
        houseShape.style.cssText = `
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 120px; height: 90px;
      background: rgba(255,255,255,0.15);
      border-radius: 4px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    `;
        const roofShape = document.createElement('div');
        roofShape.style.cssText = `
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -100%);
      width: 0; height: 0;
      border-left: 80px solid transparent;
      border-right: 80px solid transparent;
      border-bottom: 50px solid rgba(255,255,255,0.1);
    `;
        modalIllustration.appendChild(roofShape);
        modalIllustration.appendChild(houseShape);

        galleryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

function closeModal() {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal || e.target.classList.contains('modal__backdrop')) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ==========================================
// CUSTOMIZATION CONTROLS
// ==========================================

// Wall Color
document.querySelectorAll('#wallColorOptions .customize__swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
        document.querySelectorAll('#wallColorOptions .customize__swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        const color = swatch.dataset.color;
        state.wallColor = color;

        // Update customize preview
        customBody.style.background = color;

        // Update elevation
        houseFloors.forEach(f => f.style.background = color);
        walls.forEach(w => w.style.background = color);
    });
});

// Window Frame Color
document.querySelectorAll('#windowColorOptions .customize__swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
        document.querySelectorAll('#windowColorOptions .customize__swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        const color = swatch.dataset.color;
        state.windowColor = color;

        // Update customize preview
        customWindows.forEach(w => {
            w.style.background = color;
            w.style.borderColor = color === '#f5f5f0' ? '#ccc' : lightenColor(color, 20);
        });

        // Update elevation windows
        windows.forEach(w => {
            w.style.background = color;
            w.style.borderColor = color === '#f5f5f0' ? '#ccc' : lightenColor(color, 20);
        });

        // Update elevation doors
        doors.forEach(d => {
            d.style.background = color;
            d.style.borderColor = color === '#f5f5f0' ? '#ccc' : lightenColor(color, 20);
        });
        doorPanels.forEach(p => {
            p.style.background = lightenColor(color, 15);
        });
    });
});

// Gate Style
document.querySelectorAll('#gateStyleOptions .customize__opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#gateStyleOptions .customize__opt-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const style = btn.dataset.gate;
        state.gateStyle = style;

        // Update elevation gate panels
        gatePanels.forEach(p => {
            switch (style) {
                case 'modern':
                    p.style.background = '#1a1a1a';
                    p.style.backgroundImage = 'repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(255,255,255,0.03) 8px, rgba(255,255,255,0.03) 10px)';
                    break;
                case 'classic':
                    p.style.background = '#2d2d2d';
                    p.style.backgroundImage = 'repeating-linear-gradient(0deg, transparent, transparent 6px, rgba(255,255,255,0.05) 6px, rgba(255,255,255,0.05) 8px)';
                    break;
                case 'minimal':
                    p.style.background = '#333';
                    p.style.backgroundImage = 'none';
                    break;
            }
        });
    });
});

// Door Style
document.querySelectorAll('#doorStyleOptions .customize__opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#doorStyleOptions .customize__opt-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const style = btn.dataset.door;
        state.doorStyle = style;

        const mainDoor = document.getElementById('mainDoor');
        switch (style) {
            case 'modern':
                mainDoor.querySelector('.door__panel--l').style.background = '#333';
                mainDoor.querySelector('.door__panel--r').style.background = '#333';
                mainDoor.querySelector('.door__glass').style.background = 'linear-gradient(135deg, rgba(168, 216, 234, 0.6), rgba(135, 206, 235, 0.4))';
                break;
            case 'wooden':
                mainDoor.querySelector('.door__panel--l').style.background = '#8b6914';
                mainDoor.querySelector('.door__panel--r').style.background = '#8b6914';
                mainDoor.querySelector('.door__glass').style.background = 'linear-gradient(135deg, rgba(200, 180, 120, 0.6), rgba(180, 160, 100, 0.4))';
                break;
            case 'glass':
                mainDoor.querySelector('.door__panel--l').style.background = '#444';
                mainDoor.querySelector('.door__panel--r').style.background = '#444';
                mainDoor.querySelector('.door__glass').style.background = 'linear-gradient(135deg, rgba(168, 216, 234, 0.8), rgba(135, 206, 235, 0.6))';
                mainDoor.querySelector('.door__glass').style.width = '80%';
                mainDoor.querySelector('.door__glass').style.height = '60%';
                break;
        }

        // Update customize preview door
        switch (style) {
            case 'modern':
                customDoor.style.background = '#2d2d2d';
                break;
            case 'wooden':
                customDoor.style.background = '#8b6914';
                break;
            case 'glass':
                customDoor.style.background = '#444';
                break;
        }
    });
});

// Light Toggle
document.getElementById('lightToggle').addEventListener('change', function () {
    state.lightsOn = this.checked;
    if (this.checked) {
        // If night mode, show lights
        if (state.isNight) {
            sconceGlows.forEach(g => g.style.opacity = '1');
            porchGlow.style.opacity = '1';
        }
        customLightBar.style.opacity = '1';
    } else {
        sconceGlows.forEach(g => g.style.opacity = '0');
        porchGlow.style.opacity = '0';
        customLightBar.style.opacity = '0';
    }
});

// Night Mode Toggle (Customization)
document.getElementById('nightToggle').addEventListener('change', function () {
    if (this.checked) {
        setDayNight('night');
        // Also update customize preview
        customBody.style.background = '#e0ddd5';
        customRoof.style.borderBottomColor = '#1a1a1a';
        customBase.style.background = '#7a6a58';
        customGround.style.background = 'linear-gradient(to bottom, #2d4a1e, #1e3512)';
        document.querySelector('.customize__preview').style.background = '#1b2838';
    } else {
        setDayNight('day');
        customBody.style.background = state.wallColor;
        customRoof.style.borderBottomColor = '#2d2d2d';
        customBase.style.background = '#8b7355';
        customGround.style.background = 'linear-gradient(to bottom, #8bc34a, #7cb342)';
        document.querySelector('.customize__preview').style.background = '#ffffff';
    }
});

// Plant Toggle
document.getElementById('plantToggle').addEventListener('change', function () {
    state.plantsVisible = this.checked;
    landscaping.style.display = this.checked ? 'block' : 'none';
    // Also toggle mini house trees in hero
    const heroTrees = document.querySelectorAll('.mini-house__tree');
    heroTrees.forEach(t => t.style.display = this.checked ? 'block' : 'none');
});

// Reset All
document.getElementById('resetCustomization').addEventListener('click', resetAll);

function resetAll() {
    // Reset wall color
    state.wallColor = '#f5f5f0';
    document.querySelectorAll('#wallColorOptions .customize__swatch').forEach(s => s.classList.remove('active'));
    document.querySelector('#wallColorOptions .customize__swatch[data-color="#f5f5f0"]').classList.add('active');
    customBody.style.background = '#f5f5f0';
    houseFloors.forEach(f => f.style.background = '');
    walls.forEach(w => w.style.background = '');

    // Reset window color
    state.windowColor = '#1a1a1a';
    document.querySelectorAll('#windowColorOptions .customize__swatch').forEach(s => s.classList.remove('active'));
    document.querySelector('#windowColorOptions .customize__swatch[data-color="#1a1a1a"]').classList.add('active');
    customWindows.forEach(w => {
        w.style.background = '';
        w.style.borderColor = '';
    });
    windows.forEach(w => {
        w.style.background = '';
        w.style.borderColor = '';
    });
    doors.forEach(d => {
        d.style.background = '';
        d.style.borderColor = '';
    });
    doorPanels.forEach(p => p.style.background = '');

    // Reset gate
    state.gateStyle = 'modern';
    document.querySelectorAll('#gateStyleOptions .customize__opt-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('#gateStyleOptions .customize__opt-btn[data-gate="modern"]').classList.add('active');
    gatePanels.forEach(p => {
        p.style.background = '';
        p.style.backgroundImage = '';
    });

    // Reset door
    state.doorStyle = 'modern';
    document.querySelectorAll('#doorStyleOptions .customize__opt-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('#doorStyleOptions .customize__opt-btn[data-door="modern"]').classList.add('active');
    const mainDoor = document.getElementById('mainDoor');
    mainDoor.querySelector('.door__panel--l').style.background = '';
    mainDoor.querySelector('.door__panel--r').style.background = '';
    mainDoor.querySelector('.door__glass').style.background = '';
    mainDoor.querySelector('.door__glass').style.width = '';
    mainDoor.querySelector('.door__glass').style.height = '';
    customDoor.style.background = '';

    // Reset lights
    document.getElementById('lightToggle').checked = true;
    state.lightsOn = true;
    customLightBar.style.opacity = '1';
    if (state.isNight) {
        sconceGlows.forEach(g => g.style.opacity = '1');
        porchGlow.style.opacity = '1';
    }

    // Reset night mode
    document.getElementById('nightToggle').checked = false;
    setDayNight('day');
    document.querySelector('.customize__preview').style.background = '#ffffff';
    customRoof.style.borderBottomColor = '';
    customBase.style.background = '';
    customGround.style.background = '';

    // Reset plants
    document.getElementById('plantToggle').checked = true;
    state.plantsVisible = true;
    landscaping.style.display = 'block';
    document.querySelectorAll('.mini-house__tree').forEach(t => t.style.display = 'block');
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Lighten a hex color by a percentage amount
 */
function lightenColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return `rgb(${R}, ${G}, ${B})`;
}

// ==========================================
// INITIALIZATION
// ==========================================

// Ensure light bar visibility on load
customLightBar.style.opacity = '1';

// Ensure sky/elevation initial state is day
elevation.classList.remove('night');
dayModeBtn.classList.add('active');

console.log('🏠 Modern House Front Elevation website initialized successfully.');
console.log('Explore the interactive features to customize your dream home.');
