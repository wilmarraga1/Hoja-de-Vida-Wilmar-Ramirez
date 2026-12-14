/* ==========================================================================
   WILMAR RAMÍREZ — INTERACTIVIDAD CV FUTURISTA (2026)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollEffects();
    initTypingEffect();
    initRevealAndSkills();
    initCertFilters();
    initCopyButtons();
    initPrintButtons();
    initNeuralCanvas();
});

/* 1. Navegación móvil y cierre automático */
function initNavigation() {
    const navToggle = document.getElementById("nav-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!navToggle || !mainNav) return;

    const toggleMenu = (forceClose = false) => {
        const isOpen = forceClose ? false : !mainNav.classList.contains("open");
        mainNav.classList.toggle("open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        const icon = navToggle.querySelector("i");
        if (icon) {
            icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        }
    };

    navToggle.addEventListener("click", () => toggleMenu());

    navLinks.forEach((link) => {
        link.addEventListener("click", () => toggleMenu(true));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mainNav.classList.contains("open")) {
            toggleMenu(true);
        }
    });
}

/* 2. Barra de progreso, estado del header y scroll-spy */
function initScrollEffects() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

        if (progress) {
            progress.style.width = `${percent}%`;
        }

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 24);
        }

        let currentId = "inicio";
        sections.forEach((sec) => {
            const top = sec.offsetTop - 140;
            if (scrollTop >= top) {
                currentId = sec.id;
            }
        });

        navLinks.forEach((link) => {
            const target = link.getAttribute("href");
            link.classList.toggle("active", target === `#${currentId}`);
        });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

/* 3. Efecto sutil de escritura en el rol principal */
function initTypingEffect() {
    const target = document.getElementById("typing-role");
    if (!target) return;

    const roles = [
        "Frontend & React",
        "Python & Ciencia de Datos",
        "Desarrollo Web & Móvil",
        "Soluciones de Inventario y Gestión"
    ];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        target.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    const tick = () => {
        const current = roles[roleIndex];

        if (deleting) {
            charIndex--;
            target.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(tick, 320);
                return;
            }
            setTimeout(tick, 36);
        } else {
            charIndex++;
            target.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(tick, 2100);
                return;
            }
            setTimeout(tick, 68);
        }
    };

    setTimeout(tick, 2200);
}

/* 4. Reveal al hacer scroll y animación de barras de habilidades */
function initRevealAndSkills() {
    const revealEls = document.querySelectorAll(".reveal");
    const skillFills = document.querySelectorAll(".skill-fill");

    if (!("IntersectionObserver" in window)) {
        revealEls.forEach((el) => el.classList.add("visible"));
        skillFills.forEach((bar) => {
            bar.style.width = `${bar.dataset.width || 0}%`;
        });
        return;
    }

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const skillsSection = document.getElementById("habilidades");
    if (skillsSection) {
        const skillObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        skillFills.forEach((bar) => {
                            bar.style.width = `${bar.dataset.width || 0}%`;
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );
        skillObserver.observe(skillsSection);
    }
}

/* 5. Filtros interactivos de certificaciones */
function initCertFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const certCards = document.querySelectorAll(".cert-card");
    const countAll = document.getElementById("count-all");

    if (countAll) {
        countAll.textContent = String(certCards.length);
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });

            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            certCards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !match);
            });
        });
    });
}

/* 6. Copiar datos de contacto con notificación Toast */
function initCopyButtons() {
    const buttons = document.querySelectorAll(".copy-btn");
    const toast = document.getElementById("toast");
    let toastTimer = null;

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2400);
    };

    buttons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.dataset.copy;
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copiado: ${value}`);
            } catch {
                const temp = document.createElement("input");
                temp.value = value;
                document.body.appendChild(temp);
                temp.select();
                document.execCommand("copy");
                document.body.removeChild(temp);
                showToast(`Copiado: ${value}`);
            }
        });
    });
}

/* 7. Botones de impresión / exportación PDF */
function initPrintButtons() {
    const printButtons = [
        document.getElementById("btn-print"),
        document.getElementById("btn-print-hero")
    ].filter(Boolean);

    printButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            window.print();
        });
    });
}

/* 8. Canvas sutil de red neuronal / constelación tecnológica */
function initNeuralCanvas() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: null, y: null };

    const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const count = Math.min(Math.floor((width * height) / 26000), 56);
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.6 + 0.8
        }));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });

    resize();

    const draw = () => {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 229, 255, 0.55)";
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const dist = Math.hypot(dx, dy);

                if (dist < 135) {
                    const alpha = (1 - dist / 135) * 0.16;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }

            if (mouse.x !== null && mouse.y !== null) {
                const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (md < 160) {
                    const alpha = (1 - md / 160) * 0.25;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 0.9;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(draw);
    };

    requestAnimationFrame(draw);
}
