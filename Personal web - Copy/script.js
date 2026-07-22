/**
 * MUHAMMAD AMMAR RAZIN (MAJEN) - APPLICATION ENGINE
 * Handles smooth grid showcase system, category filters, theme toggle, mobile navigation, custom cursor, scroll reveal, and image/video modals.
 */

// 0. Dark / Light Theme Toggle Switch Engine
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const bodyElement = document.body;

const savedTheme = localStorage.getItem('majen_portfolio_theme') || 'dark-theme';
bodyElement.className = savedTheme;
updateThemeIcon(savedTheme);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('dark-theme')) {
            bodyElement.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('majen_portfolio_theme', 'light-theme');
            updateThemeIcon('light-theme');
        } else {
            bodyElement.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('majen_portfolio_theme', 'dark-theme');
            updateThemeIcon('dark-theme');
        }
    });
}

function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'dark-theme') {
        themeIcon.className = 'ph-bold ph-sun';
    } else {
        themeIcon.className = 'ph-bold ph-moon';
    }
}

// Mobile Hamburger Menu Toggle Handler
const hamburgerBtn = document.getElementById('hamburgerBtn');
const hamburgerIcon = document.getElementById('hamburgerIcon');
const navLinks = document.getElementById('navLinks');

if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
        if (navLinks.classList.contains('mobile-open')) {
            hamburgerIcon.className = 'ph-bold ph-x';
        } else {
            hamburgerIcon.className = 'ph-bold ph-list';
        }
    });

    // Tutup menu secara automatik bila pautan pautan diklik
    const mobileLinks = navLinks.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-open');
            if (hamburgerIcon) hamburgerIcon.className = 'ph-bold ph-list';
        });
    });
}

// 1. Comprehensive Skills Category Database Structure
const categoryData = {
    photography: {
        title: "Photography",
        desc: "Visual compositions focusing on commercial product setups, traditional apparel portraiture, and localized food presentation assets.",
        items: [
            { 
                title: "Urban Gorpcore Jacket Photoshoot - Concept 1", 
                tag: "Studio Photography", 
                img: "images/pic1.jpg", 
                desc: "Studio lighting setup highlighting technical outer apparel textures and material depth definitions." 
            },
            { 
                title: "Urban Gorpcore Jacket Photoshoot - Concept 2", 
                tag: "Studio Photography", 
                img: "images/pic2.jpg", 
                desc: "High-contrast commercial style composition focusing on functional streetwear modeling." 
            },
            { 
                title: "Traditional Kurta Portraiture - Set 1", 
                tag: "Apparel Portraiture", 
                img: "images/pic3.jpg", 
                desc: "Environmental cultural styling framing highlighting clean tailoring alignments against historic wooden textures." 
            },
            { 
                title: "Traditional Kurta Portraiture - Set 2", 
                tag: "Apparel Portraiture", 
                img: "images/pic4.jpg", 
                desc: "Full-length low angle composition capturing modern ethnic apparel integration in local settings." 
            },
            { 
                title: "Traditional Kurta Portraiture - Set 3", 
                tag: "Apparel Portraiture", 
                img: "images/pic5.jpg", 
                desc: "Ambient twilight outdoor flash coordination highlighting dark palette fabric details." 
            },
            { 
                title: "Traditional Kurta Portraiture - Set 4", 
                tag: "Apparel Portraiture", 
                img: "images/pic6.jpg", 
                desc: "Close-up portrait dynamic contrast focus exploring direct expressions and fabric weaves." 
            },
            { 
                title: "De Dusun Local Asset - Signature Beverage", 
                tag: "Commercial Food", 
                img: "images/pic7.jpg", 
                desc: "High-contrast product framing utilizing a warm monochromatic backdrop scheme to highlight local branding typography." 
            },
            { 
                title: "De Dusun Local Asset - Gourmet Pasta Layout", 
                tag: "Commercial Food", 
                img: "images/pic8.jpeg", 
                desc: "Studio flash composition accentuating texture and color definitions of dish arrangements against solid color palettes." 
            },
            { 
                title: "De Dusun Local Asset - Iced Chocolate Blend", 
                tag: "Commercial Food", 
                img: "images/pic9.jpeg", 
                desc: "Close-up commercial asset shot engineered to enhance product richness and layout appeal for social media rollouts." 
            }
        ]
    },
    graphicDesign: {
        title: "Graphic design",
        desc: "Custom local streetwear design layouts featuring traditional graphics and corporate vector branding keys.",
        items: [
            { title: "Lambpeng Cartoon Mascot Logo", tag: "Logo Design", img: "images/graphic1.jpg", desc: "A clean, playful vector mascot logo featuring a minimalist goat illustration over a solid cobalt blue background block." },
            { title: "Urus Cemerlang Catering & Events Logo", tag: "Branding Visual", img: "images/graphic2.png", desc: "An elegant, high-contrast corporate emblem featuring decorative filigree framing and sophisticated custom typography hooks." },
            { title: "Qomboys Bold Typographic Wordmark", tag: "Apparel Design", img: "images/graphic3.jpg", desc: "A heavy, ultra-extended modern geometric typography layout styled in solid red for local streetwear brand configurations." },
            { title: "Hi5 Golden Emblem - Embroidery Mockup", tag: "Production Template", img: "images/graphic4.png", desc: "A detailed textile production visualization showcasing intricate gold thread embroidery detailing over a textured black mesh base." },
            { title: "Hi5 Golden Emblem - 3D Vector Visual", tag: "Branding Visual", img: "images/graphic5.jpg", desc: "A clean 3D clay-render visualization of the golden Hi5 identity crest optimized for high-end digital branding outputs." },
            { title: "QCM Starburst Vector Wordmark", tag: "Logo Design", img: "images/graphic6.png", desc: "A corporate vector logotype featuring bold blue lettering organically split by a negative space starburst compression element." },
            { title: "JKE College Polo Corporate Jersey", tag: "Apparel Design", img: "images/graphic7.png", desc: "A professional sports polo apparel mock-up combining high-contrast structural stripes with a bold corporate colorblock framework." },
            { title: "Dinginculture Distressed Logo Concept", tag: "Vector Illustration", img: "images/graphic8.jpg", desc: "A custom typographic lockup with an organic textured overlay, perfect for streetwear screenprint drop distributions." },
            { title: "Majen Replica #7 Toy Poster Art", tag: "Vector Illustration", img: "images/graphic9.jpg", desc: "A high-impact vinyl toy style vector print poster featuring a high-contrast black mascot illustration over a warning-yellow frame layout." }
        ]
    },
    gameDev: {
        title: "Game development",
        desc: "Development process, mechanics logic, spatial level design, and environmental lighting prototyping built in Unreal Engine 5.",
        items: [
            { 
                title: "Stealth-Horror Mechanics & Blueprint Logic", 
                tag: "UE5 Blueprint", 
                img: "images/gd1.png", 
                desc: "Prototyping core character movement, stealth mechanics, and AI vision tracking logic within Unreal Engine 5." 
            },
            { 
                title: "Level Design & Environment Prototyping", 
                tag: "Level Design Layout", 
                img: "images/gd2.png", 
                desc: "Spatial layout mapping, asset distribution, and collision setup for immersive horror dungeon environments." 
            },
            { 
                title: "Atmospheric Lighting & Shader Testing", 
                tag: "Lighting & FX", 
                img: "images/gd3.png", 
                desc: "Fine-tuning Lumen global illumination, volumetrics, and dynamic light sources to build high-tension horror atmospheres." 
            }
        ]
    },
    videography: {
        title: "Videography and Content Production",
        desc: "Short-form digital video assets, documentary cinematography tracking, and localized commercial social media marketing skits.",
        items: [
            { 
                title: "Baba Nyonya Documentary Production", 
                tag: "Cinematography", 
                img: "images/bbny.png", 
                desc: "Cultural presentation video tracking featuring multi-point lighting frameworks for professional documentary workflows.",
                youtube: "SRWYTYoaQgw" 
            },
            { 
                title: "De Dusun Cafe Commercial Skit", 
                tag: "TikTok Content", 
                img: "images/ddn.png", 
                desc: "Localized micro-skit marketing campaign focusing on customer integration paths and product display engagement.",
                link: "https://www.tiktok.com/@dedusuncafemelaka" 
            },
            { 
                title: "What If : \"You Could See When People Die\"", 
                tag: "Short Film", 
                img: "images/wht.jpg", 
                desc: "A fictional short film production created for NMC105, featuring scripted scenario tracking and cinematography editing layouts.",
                link: "https://www.instagram.com/reel/DGVhcEpCqGH/" 
            },
            { 
                title: "Hiking Liman Kati Travelogue", 
                tag: "Travel Video", 
                img: "images/pic2.jpg", 
                desc: "A creative short-form travel vlog layout exploring cinematic transitions, outdoor tracking sequences, and swift pacing motion styles.",
                link: "https://www.instagram.com/reel/DU2syPLEhgV/" 
            }
        ]
    },
    webDev: {
        title: "Website development",
        desc: "Custom architectural user interfaces, portfolio framing, and front-end development layouts configured using clean coding practices.",
        items: [
            { 
                title: "De Dusun Cafe Interactive Landing Page", 
                tag: "Web Design & UI", 
                img: "images/ddn.png", 
                desc: "Clean modern design system constructed with intuitive UI pathing elements for restaurant customers.", 
                link: "https://dedusunmelaka.com/" 
            },
            { 
                title: "Porsche Wiki Knowledge Base", 
                tag: "Web App & Fan Wiki", 
                img: "images/porce.png", 
                desc: "An interactive vehicle encyclopedia frontend platform designed for performance automotive tracking.", 
                link: "https://ammarrazin.github.io/porschewiki/" 
            }
        ]
    },
    aiArt: {
        title: "Ai generated artwork",
        desc: "Creative prompt architecture, high-fidelity texture prototyping, and character conceptual renderings built via text-to-image systems.",
        items: [
            { title: "Smart Tech Wallet - Connected Device Concept", tag: "AI Product Design", img: "images/ai1.jpg", desc: "A sleek, black leather minimalist smart wallet concept featuring an integrated digital interface and ambient status lighting curves over a vivid coral backdrop." },
            { title: "Tactical Urban Tech Backpack Concept", tag: "AI Product Design", img: "images/ai2.jpg", desc: "A modern tactical utility backpack rendering showcasing built-in LED monitoring strips, custom status displays, and high-durability composite materials." },
            { title: "Custom Matte Dark Green Sport Motorcycle", tag: "AI Vehicle Design", img: "images/ai3.png", desc: "A high-performance aerodynamic sports motorcycle conceptual layout featuring a deep emerald green metallic profile and an aggressive carbon fiber exhaust design." },
            { title: "Chibi Hijab Mascot - Translucent Amber Concept", tag: "AI Character Design", img: "images/ai4.png", desc: "A warm, translucent amber-toned miniature clay doll mascot showcasing detailed geometric patterned fabric drapes and a clean, glossy soft-textured aesthetic." },
            { title: "Kuala Lumpur Night Street Felt Character Art", tag: "AI Character Design", img: "images/ai5.png", desc: "A highly stylized, textured felt character modeling illustration featuring a gentleman standing under a retro Kuala Lumpur streetlamp layout at night." },
            { title: "Chibi Hijab Mascot - Pink Pastel Soft Clay Concept", tag: "AI Character Design", img: "images/ai6.png", desc: "A highly precise soft clay style character design featuring a charming hijab mascot with round specs, detailed floral embossments, and a clean pastel backdrop alignment." }
        ]
    }
};

// 2. Dynamic Showcase Board Rendering Router Engine
const showcaseGrid = document.getElementById('showcaseGrid');
const boardTitle = document.getElementById('boardTitle');
const boardDesc = document.getElementById('boardDesc');
const tabPills = document.querySelectorAll('.tab-pill');

function loadCategory(catKey) {
    const data = categoryData[catKey];
    if (!data) return;

    boardTitle.textContent = data.title;
    boardDesc.textContent = data.desc;

    showcaseGrid.innerHTML = '';
    
    data.items.forEach(item => {
        const linkAttr = item.link ? `data-link="${item.link}"` : '';
        const ytAttr = item.youtube ? `data-youtube="${item.youtube}"` : '';
        const hasAction = item.link || item.youtube;
        const iconMarkup = hasAction ? `<div class="card-link-icon"><i class="ph-bold ph-arrow-square-out"></i></div>` : '';
        
        const cardMarkup = `
            <div class="grid-showcase-card" data-title="${item.title}" data-desc="${item.desc}" data-tag="${item.tag}" data-img="${item.img}" ${linkAttr} ${ytAttr}>
                ${iconMarkup}
                <img src="${item.img}" alt="${item.title}">
                <div class="grid-card-info">
                    <span>${item.tag}</span>
                    <h4>${item.title}</h4>
                </div>
            </div>
        `;
        showcaseGrid.insertAdjacentHTML('beforeend', cardMarkup);
    });

    bindGridWorkspaceActions();
    if (typeof bindCursorHoverEvents === 'function') bindCursorHoverEvents();
}

function bindGridWorkspaceActions() {
    const cards = showcaseGrid.querySelectorAll('.grid-showcase-card');
    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const link = card.getAttribute('data-link');
            const ytId = card.getAttribute('data-youtube');
            const title = card.getAttribute('data-title');
            const desc = card.getAttribute('data-desc');
            const imgUrl = card.getAttribute('data-img');

            if (link) {
                window.open(link, '_blank');
                return;
            }

            const modal = document.getElementById('projectModal');
            const modalTitle = document.getElementById('modalTitle');
            const modalDesc = document.getElementById('modalDesc');
            const modalVideoContainer = document.getElementById('modalVideoContainer');
            const modalVideo = document.getElementById('modalVideo');
            const modalLinksContainer = document.getElementById('modalLinksContainer');
            const modalGalleryContainer = document.getElementById('modalGalleryContainer');

            modalTitle.textContent = title;
            modalDesc.textContent = desc;
            
            modalVideoContainer.style.display = 'none';
            modalVideo.src = '';
            modalLinksContainer.style.display = 'none';
            modalGalleryContainer.style.display = 'none';

            if (ytId) {
                modalVideo.src = `https://www.youtube.com/embed/${ytId}?autoplay=1`;
                modalVideoContainer.style.display = 'block';
            } else {
                modalGalleryContainer.innerHTML = `<img src="${imgUrl}" alt="${title}" style="width:100%; border-radius:12px; margin-top:1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.15);">`;
                modalGalleryContainer.style.display = 'block';
            }

            modal.style.display = 'flex';
        });
    });
}

tabPills.forEach(pill => {
    pill.addEventListener('click', function() {
        tabPills.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        loadCategory(this.getAttribute('data-target'));
    });
});

loadCategory('photography');

// 3. Global Interactive Popups Framework Engine Handler (Recent Works & Beyond Academics Manager)
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalVideoContainer = document.getElementById('modalVideoContainer');
const modalVideo = document.getElementById('modalVideo');
const modalLinksContainer = document.getElementById('modalLinksContainer');
const modalTikTokBtn = document.getElementById('modalTikTokBtn');
const modalWebsiteBtn = document.getElementById('modalWebsiteBtn');
const closeModal = document.getElementById('closeModal');
const modalGalleryContainer = document.getElementById('modalGalleryContainer');

// Handlers untuk Recent Works Cards
const workCards = document.querySelectorAll('.work-card');
workCards.forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const title = card.getAttribute('data-title');
        const desc = card.getAttribute('data-desc');
        const cardType = card.getAttribute('data-type');
        const youtubeId = card.getAttribute('data-youtube');
        
        const tiktokLink = card.getAttribute('data-tiktok');
        const websiteLink = card.getAttribute('data-website');
        
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        
        modalVideoContainer.style.display = 'none';
        modalVideo.src = '';
        modalLinksContainer.style.display = 'none';
        
        if (modalGalleryContainer) {
            modalGalleryContainer.innerHTML = '';
            modalGalleryContainer.style.display = 'none';
        }

        if (cardType === 'dual-link') {
            modalTikTokBtn.href = tiktokLink;
            modalWebsiteBtn.href = websiteLink;
            modalLinksContainer.style.display = 'grid';
        } 
        else if (cardType === 'video' && youtubeId) {
            modalVideo.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1`;
            modalVideoContainer.style.display = 'block';
        }
        
        modal.style.display = 'flex';
    });
});

// Handlers untuk Beyond Academics Bento Cards (Interactive Click to Expand Modal)
const commCards = document.querySelectorAll('.bento-comm-card');
commCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const org = card.getAttribute('data-org');
        const desc = card.getAttribute('data-desc');
        const imgUrl = card.getAttribute('data-img');

        modalTitle.textContent = title;
        modalDesc.innerHTML = `<strong style="color:var(--primary-orange); display:block; margin-bottom:0.5rem; font-size:0.9rem;">${org}</strong>${desc}`;

        modalVideoContainer.style.display = 'none';
        modalVideo.src = '';
        modalLinksContainer.style.display = 'none';

        if (modalGalleryContainer) {
            modalGalleryContainer.innerHTML = `<img src="${imgUrl}" alt="${title}" style="width:100%; border-radius:16px; margin-top:1rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2); max-height:70vh; object-fit:contain;">`;
            modalGalleryContainer.style.display = 'block';
        }

        modal.style.display = 'flex';
    });
});

function hideModal() { 
    modal.style.display = 'none'; 
    modalVideo.src = ''; 
    if (modalGalleryContainer) {
        modalGalleryContainer.innerHTML = '';
        modalGalleryContainer.style.display = 'none';
    }
}

if(closeModal) closeModal.addEventListener('click', hideModal);

window.addEventListener('click', (e) => { 
    if (e.target === modal) {
        hideModal();
    } 
});

// 4. Precision Tech Crosshair Cursor Engine (100% Real-Time Responsive)
const techCrosshair = document.getElementById('techCrosshair');

function bindCursorHoverEvents() {
    const interactiveElements = document.querySelectorAll('a, button, .work-card, .bento-comm-card, .grid-showcase-card, .tab-pill');
    interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
        el.addEventListener('mouseenter', addHover);
        el.addEventListener('mouseleave', removeHover);
    });
}

function addHover() { document.body.classList.add('cursor-hover'); }
function removeHover() { document.body.classList.remove('cursor-hover'); }

if (window.innerWidth > 768 && techCrosshair) {
    window.addEventListener('mousemove', (e) => {
        techCrosshair.style.left = `${e.clientX}px`;
        techCrosshair.style.top = `${e.clientY}px`;

        if (!document.body.classList.contains('has-custom-cursor')) {
            document.body.classList.add('has-custom-cursor');
        }
    });

    bindCursorHoverEvents();
}

// 5. Smooth Scroll Reveal Animation Observer
const revealElements = document.querySelectorAll('section, .work-card, .bento-comm-card, .bento-box');
revealElements.forEach(el => el.classList.add('reveal-element'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));