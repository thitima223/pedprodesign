//slider auto
function setupProjectSlider(trackId, prevBtnId, nextBtnId, dotsContainerId) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const dotsContainer = document.getElementById(dotsContainerId);

    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

    let isDown = false;
    let isDragged = false;
    let startX = 0;
    let scrollLeftStart = 0;

    // card Project .property-card,Design .design-card
    const cardSelector = ".property-card, .design-card";

    function updatePagination() {
        dotsContainer.innerHTML = "";

        const cards = track.querySelectorAll(cardSelector);
        if (cards.length === 0) return;

        const firstCard = cards[0];
        const cardStyle = window.getComputedStyle(track);
        const gap = parseFloat(cardStyle.gap) || 30;
        const cardWidth = firstCard.offsetWidth + gap;
        const maxScroll = track.scrollWidth - track.clientWidth;

        if (maxScroll <= 10) {
            const singleDot = document.createElement("div");
            singleDot.className = "dot active";
            dotsContainer.appendChild(singleDot);
            updateUI(cardWidth);
            return;
        }

        const totalSteps = Math.ceil(maxScroll / cardWidth) + 1;

        for (let i = 0; i < totalSteps; i++) {
            const dot = document.createElement("div");
            dot.className = "dot" + (i === 0 ? " active" : "");

            dot.addEventListener("click", () => {
                const targetScroll = Math.min(i * cardWidth, maxScroll);
                track.scrollTo({ left: targetScroll, behavior: "smooth" });
            });
            dotsContainer.appendChild(dot);
        }

        updateUI(cardWidth);
    }

    function updateUI(stepWidth) {
        const scrollLeft = track.scrollLeft;
        const maxScroll = track.scrollWidth - track.clientWidth;
        const dots = dotsContainer.querySelectorAll(".dot");

        if (dots.length === 0) return;

        const activeIndex = Math.min(
            Math.round(scrollLeft / (stepWidth || 350)),
            dots.length - 1
        );

        dots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === activeIndex);
        });

        prevBtn.disabled = scrollLeft <= 5;
        nextBtn.disabled = scrollLeft >= maxScroll - 5;
    }

    function getScrollStep() {
        const firstCard = track.querySelector(cardSelector);
        if (!firstCard) return track.clientWidth;
        const gap = parseFloat(window.getComputedStyle(track).gap) || 30;
        return firstCard.offsetWidth + gap;
    }

    prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: getScrollStep(), behavior: "smooth" });
    });

    track.addEventListener("scroll", () => {
        updateUI(getScrollStep());
    });

    // Drag to scroll
    track.addEventListener("dragstart", (e) => e.preventDefault());

    track.addEventListener("mousedown", (e) => {
        isDown = true;
        isDragged = false;
        track.classList.add("is-dragging");
        startX = e.pageX - track.offsetLeft;
        scrollLeftStart = track.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
        if (!isDown) return;
        isDown = false;
        track.classList.remove("is-dragging");
    });

    track.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5;
        if (Math.abs(walk) > 5) isDragged = true;
        track.scrollLeft = scrollLeftStart - walk;
    });

    //prevent pressing when scrolling card
    track.addEventListener("click", (e) => {
        if (isDragged) {
            e.preventDefault();
            e.stopPropagation();
            isDragged = false;
        }
    }, true);

    window.addEventListener("resize", updatePagination);
    updatePagination();
}

// change tab Trainee / About Me / Calendar
function switchTab(event, tabId) {
    const tabs = document.querySelectorAll(".tab-btn");
    const panes = document.querySelectorAll(".tab-pane");

    tabs.forEach((tab) => tab.classList.remove("active"));
    panes.forEach((pane) => pane.classList.remove("active"));

    if (event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }
    const activePane = document.getElementById(tabId);
    if (activePane) {
        activePane.classList.add("active");
    }
}

// pop up Workflow / Details style windows
function setupWorkflowModal() {
    const modal = document.getElementById("workflowModal");
    const winBox = document.getElementById("winModalWindow");
    const closeBtn = document.getElementById("winCloseBtn");
    const minBtn = document.getElementById("winMinBtn");
    const maxBtn = document.getElementById("winMaxBtn");

    const triggers = Array.from(document.querySelectorAll(".workflow-trigger"));
    if (!modal || triggers.length === 0) return;

    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };

    const linkIcons = {
        github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
        paper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        miro: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.4 3H14l2.7 4.6L11.5 3H8.1l2.8 5.4L5.7 3H2.3l3 6.3L2.3 21h3.4l5.2-10.2L8.1 21h3.4l5.2-11L14 21h3.4l4.3-11.7L17.4 3z"/></svg>',
        video: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
        web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
        vote: '<img src="https://img.icons8.com/?size=100&id=OobY7Zmv3PD1&format=png&color=000000" alt="vote">',
        scholarships: '<img src="https://img.icons8.com/?size=100&id=EC28PgHksiYI&format=png&color=000000" alt="scholarships">',
        figma: '<img src="https://s3-figma-hubfile-images-production-cdn-cgi.figma.com/cdn-cgi/image/format=auto,quality=85/hub/file/carousel/img/67a137a96705060cfb1681d0c25664d790fb9d4a" alt="figma">',
        miro: '<img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/png/miro.png" alt="miro">',
        roboflow: '<img src="https://pipedream.com/s.v0/app_gKhgD2/logo/orig" alt="roboflow">',
        sheet: '<img src="https://img.icons8.com/?size=100&id=qrAVeBIrsjod&format=png&color=000000" alt="sheet">',
        appscript: '<img src="https://cdn-icons-png.flaticon.com/256/5968/5968494.png" alt="appscript">',
        presentation: '<img src="https://img.icons8.com/?size=100&id=dTCjnKgREI23&format=png&color=000000" alt="presentation">',
        circuit: '<img src="https://img.icons8.com/?size=100&id=26275&format=png&color=000000" alt="circuit">',
        poster: '<img src="https://img.icons8.com/?size=100&id=lDOwb3b6RB8S&format=png&color=000000" alt="poster">',
        colab: '<img src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/google-colab-icon.png" alt="colab">'
    };

    function renderProject(btn) {
        const card = btn.closest(".design-card, .property-card");

        const cardTitle = card ? card.querySelector(".card-project-title, .property-title")?.textContent.replace("↗", "").trim() : "Project";
        const cardImg = card ? card.querySelector(".design-img-box img, .card-image-wrapper img")?.getAttribute("src") : "";
        const cardDesc = card ? card.querySelector(".card-purpose, .property-address")?.textContent.trim() : "";
        const cardAward = card ? card.querySelector(".card-award")?.textContent.trim() : "";

        setText("winModalTitle", btn.dataset.winTitle || cardTitle);
        setText("winModalCategory", btn.dataset.category || "DESIGN WORKFLOW / CASE STUDY");
        setText("winModalHeading", btn.dataset.heading || cardTitle);
        setText("winModalDesc", btn.dataset.desc || cardDesc);
        setText("winModalRole", btn.dataset.role || "UX/UI Designer");
        setText("winModalYear", btn.dataset.year || "2025-2026");
        setText("winModalStatus", btn.dataset.status || cardAward || "Completed");

        // hide box in HTML
        const oldTags = document.getElementById("winModalTags");
        if (oldTags) {
            oldTags.innerHTML = "";
            oldTags.style.display = "none";
        }

        //create link button separate card
        const linksSection = document.getElementById("winLinksSection");
        const linksContainer = document.getElementById("winLinksContainer");
        if (linksSection && linksContainer) {
            linksContainer.innerHTML = "";
            const rawLinks = (btn.dataset.links || "").trim();

            if (!rawLinks) {
                linksSection.style.display = "none";
            } else {
                linksSection.style.display = "block";
                rawLinks.split(";").forEach((entry) => {
                    const parts = entry.split("|").map((item) => item.trim());
                    if (parts.length < 2) return;

                    let type = "web";
                    let label = "";
                    let url = "";

                    if (parts.length >= 3) {
                        type = parts[0].toLowerCase();
                        label = parts[1];
                        url = parts[2];
                    } else {
                        label = parts[0];
                        url = parts[1];
                    }

                    if (!url) return;
                    if (!linkIcons[type]) type = "web";

                    const anchor = document.createElement("a");
                    anchor.href = url;
                    anchor.target = "_blank";
                    anchor.rel = "noopener noreferrer";
                    anchor.className = "win-link-pill";
                    anchor.innerHTML = `
                        <span class="win-link-icon icon-${type}">${linkIcons[type]}</span>
                        <span>${label}</span>
                    `;
                    linksContainer.appendChild(anchor);
                });
            }
        }

        // show image or video left side
        const mediaSrc = btn.dataset.media || cardImg;
        const imgEl = document.getElementById("winModalImg");
        const videoEl = document.getElementById("winModalVideo");
        const badgeEl = document.getElementById("winModalBadge");

        if (imgEl && videoEl && badgeEl) {
            if (mediaSrc && /\.(mp4|webm|ogg)$/i.test(mediaSrc)) {
                imgEl.style.display = "none";
                videoEl.src = mediaSrc;
                videoEl.style.display = "block";
                badgeEl.innerHTML = '<span class="win-rec-dot"></span> AUTOPLAY &bull; MUTED';
            } else {
                videoEl.pause();
                videoEl.style.display = "none";
                imgEl.src = mediaSrc || "";
                imgEl.style.display = mediaSrc ? "block" : "none";
                badgeEl.innerHTML = '<span class="win-rec-dot"></span> WORKFLOW PREVIEW';
            }
        }
    }

    function openModal(btn) {
        renderProject(btn);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (winBox) winBox.classList.remove("is-maximized");
        const videoEl = document.getElementById("winModalVideo");
        if (videoEl) videoEl.pause();
    }

    triggers.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            openModal(btn);
        });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (minBtn) minBtn.addEventListener("click", closeModal);
    if (maxBtn && winBox) {
        maxBtn.addEventListener("click", () => winBox.classList.toggle("is-maximized"));
    }

    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });
}

//access all systems simultaneously from a single point
document.addEventListener("DOMContentLoaded", () => {
    setupProjectSlider("hardwareTrack", "hwPrevBtn", "hwNextBtn", "hwDots");
    setupProjectSlider("softwareTrack", "swPrevBtn", "swNextBtn", "swDots");
    setupProjectSlider("productTrack", "prodPrevBtn", "prodNextBtn", "prodDots");
    setupProjectSlider("monitorTrack", "monPrevBtn", "monNextBtn", "monDots");
    setupWorkflowModal();
});

// snow effect Home
function setupSnowEffect() {
    const canvas = document.getElementById("snowCanvas");
    const homeSection = document.querySelector(".home");
    if (!canvas || !homeSection) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = homeSection.clientWidth;
        height = homeSection.clientHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createFlake() {
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2 + 0.8,      //mini snow 0.8 - 2.8 px
            speedY: Math.random() * 0.4 + 0.2,    // velocity
            speedX: (Math.random() - 0.5) * 0.22, //floating with a slight tilt
            angle: Math.random() * Math.PI * 2,
            swaySpeed: Math.random() * 0.014 + 0.005,
            opacity: Math.random() * 0.3 + 0.12   //faintly transparent (0.12 - 0.42)
        };
    }

    function initFlakes() {
        const count = width < 768 ? 35 : 55; // mobile 35 flakes / desktop 55 flakes
        flakes = Array.from({ length: count }, createFlake);
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (const f of flakes) {
            f.angle += f.swaySpeed;
            f.y += f.speedY;
            f.x += f.speedX + Math.sin(f.angle) * 0.2;

            if (f.y > height + 8) {
                f.y = -8;
                f.x = Math.random() * width;
            }
            if (f.x > width + 8) f.x = -8;
            if (f.x < -8) f.x = width + 8;

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
            ctx.fill();
        }

        requestAnimationFrame(animate);
    }

    resizeCanvas();
    initFlakes();
    animate();

    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            resizeCanvas();
            flakes.forEach((f) => {
                if (f.x > width) f.x = Math.random() * width;
                if (f.y > height) f.y = Math.random() * height;
            });
        }, 150);
    });
}

document.addEventListener("DOMContentLoaded", setupSnowEffect);

function setupMarqueeGallery() {
    const tracks = document.querySelectorAll("#gallery .marquee-track");
    tracks.forEach((track) => {
        const group = track.querySelector(".marquee-group");
        if (!group || track.children.length >= 2) return;

        const clone = group.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
    });
}

document.addEventListener("DOMContentLoaded", setupMarqueeGallery);

/* Theme Toggle: Daylight (Default) / Midnight */
(function setupThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    const toggleText = document.getElementById('themeToggleText');
    const navLogo = document.getElementById('navLogo');
    const homeDecorImg = document.getElementById('homeDecorImg');

    if (!toggleBtn) return;

    const ASSETS = {
        light: {
            label: 'Daylight',
            logo: 'image0128/image0128_38.png',
            decor: 'image0128/image0128_50.png'
        },
        dark: {
            label: 'Midnight',
            logo: 'image0128/image0128_38_2.png',
            decor: 'image0128/image0128_52.png'
        }
    };
//setttttttttt default theme
//preload dark theme images to prevent flickering when switching for the first time.
    new Image().src = ASSETS.light.logo;
    new Image().src = ASSETS.light.decor;

    function applyTheme(isDark) {
        document.body.classList.toggle('dark-theme', isDark);
        const mode = isDark ? ASSETS.dark : ASSETS.light;

        if (toggleText) toggleText.textContent = mode.label;
        toggleBtn.setAttribute('aria-pressed', String(isDark));
        if (navLogo) navLogo.src = mode.logo;
        if (homeDecorImg) homeDecorImg.src = mode.decor;
    }

    // set default theme to Midnight (dark) if never selected
    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    } catch (_) {}
    applyTheme(savedTheme === 'dark');

    toggleBtn.addEventListener('click', () => {
        const nextIsDark = !document.body.classList.contains('dark-theme');
        applyTheme(nextIsDark);
        try {
            localStorage.setItem('portfolio-theme', nextIsDark ? 'dark' : 'light');
        } catch (_) {}
    });
})();

/* Mobile Hamburger Menu */
(function setupMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const header = document.querySelector('header');

    if (!navToggle || !navMenu) return;

    function setMenuOpen(isOpen) {
        navToggle.classList.toggle('is-open', isOpen);
        navMenu.classList.toggle('is-open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    }

    navToggle.addEventListener('click', () => {
        setMenuOpen(!navMenu.classList.contains('is-open'));
    });

    //automatically collapse the menu after clicking a link (does not close when clicking the theme-switching button)
    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    // click outside header to close menu
    document.addEventListener('click', (e) => {
        if (header && !header.contains(e.target) && navMenu.classList.contains('is-open')) {
            setMenuOpen(false);
        }
    });

    //esc close menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
            setMenuOpen(false);
        }
    });

    //expand the screen back to full size and reset the menu state.
    window.addEventListener('resize', () => {
        if (window.innerWidth > 960 && navMenu.classList.contains('is-open')) {
            setMenuOpen(false);
        }
    });
})();

/* Poster Lightbox */
(function setupPosterLightbox() {
    const lightbox = document.getElementById('posterLightbox');
    const lightboxImg = document.getElementById('posterLightboxImg');
    const closeBtn = document.getElementById('posterLightboxClose');
    const cards = document.querySelectorAll('.poster-card[data-poster]');

    if (!lightbox || !lightboxImg || cards.length === 0) return;

    function openLightbox(src, altText) {
        lightboxImg.src = src;
        lightboxImg.alt = altText || 'Poster preview';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');

        const workflowModal = document.getElementById('workflowModal');
        if (!workflowModal || !workflowModal.classList.contains('open')) {
            document.body.classList.remove('modal-open');
        }

        setTimeout(() => {
            if (!lightbox.classList.contains('open')) {
                lightboxImg.src = '';
            }
        }, 250);
    }

    cards.forEach((card) => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img');
            const src = card.getAttribute('data-poster') || (img ? img.src : '');
            const altText = img ? img.alt : 'Poster preview';
            if (src) openLightbox(src, altText);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });
})();
