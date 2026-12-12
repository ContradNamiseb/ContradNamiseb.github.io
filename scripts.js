(() => {
    'use strict';

    const root = document.documentElement;
    const header = document.querySelector('[data-header]');
    const themeToggle = document.querySelector('[data-theme-toggle]');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const nav = document.getElementById('site-nav');
    const progressBar = document.querySelector('[data-scroll-progress]');
    const navLinks = Array.from(document.querySelectorAll('.site-nav > a'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* -----------------------------------------
       Theme
       ----------------------------------------- */
    const currentTheme = () => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

    const applyTheme = (theme, persist) => {
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
        } else {
            root.removeAttribute('data-theme');
        }

        if (persist) {
            try {
                localStorage.setItem('theme', theme);
            } catch (error) {
                /* localStorage can be unavailable; the theme still changes. */
            }
        }

        if (themeMeta) {
            themeMeta.setAttribute('content', theme === 'light' ? '#f4f7fb' : '#050816');
        }

        if (themeToggle) {
            const nextTheme = theme === 'light' ? 'dark' : 'light';
            const label = `Switch to ${nextTheme} theme`;
            themeToggle.setAttribute('aria-label', label);
            themeToggle.setAttribute('title', label);
        }
    };

    applyTheme(currentTheme(), false);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            applyTheme(currentTheme() === 'light' ? 'dark' : 'light', true);
        });
    }

    /* -----------------------------------------
       Mobile navigation
       ----------------------------------------- */
    const isMenuOpen = () => Boolean(nav && nav.classList.contains('is-open'));

    const setMenu = (open) => {
        if (!nav || !menuToggle) {
            return;
        }

        nav.classList.toggle('is-open', open);
        document.body.classList.toggle('menu-open', open);
        header?.classList.toggle('menu-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');

        if (open) {
            const firstLink = nav.querySelector('a');
            if (firstLink) {
                window.setTimeout(() => firstLink.focus(), 80);
            }
        }
    };

    menuToggle?.addEventListener('click', () => setMenu(!isMenuOpen()));

    nav?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isMenuOpen()) {
            setMenu(false);
            menuToggle?.focus();
        }
    });

    window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
        if (event.matches) {
            setMenu(false);
        }
    });

    /* -----------------------------------------
       Scroll: header state + progress bar
       ----------------------------------------- */
    let scrollTicking = false;

    const updateScrollState = () => {
        const scrollY = window.scrollY;

        header?.classList.toggle('is-scrolled', scrollY > 12);

        if (progressBar) {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const percentage = scrollable > 0 ? Math.min(100, (scrollY / scrollable) * 100) : 0;
            progressBar.style.width = `${percentage}%`;
        }

        scrollTicking = false;
    };

    const requestScrollUpdate = () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateScrollState);
            scrollTicking = true;
        }
    };

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });
    updateScrollState();

    /* -----------------------------------------
       Active section in the navigation
       ----------------------------------------- */
    const observedSections = navLinks
        .map((link) => {
            const id = link.getAttribute('href');
            return id && id.startsWith('#') ? document.querySelector(id) : null;
        })
        .filter(Boolean);

    if ('IntersectionObserver' in window && observedSections.length > 0) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const activeId = `#${entry.target.id}`;
                navLinks.forEach((link) => {
                    const isActive = link.getAttribute('href') === activeId;
                    link.classList.toggle('is-active', isActive);
                    if (isActive) {
                        link.setAttribute('aria-current', 'location');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            });
        }, {
            rootMargin: '-32% 0px -58% 0px',
            threshold: 0
        });

        observedSections.forEach((section) => sectionObserver.observe(section));
    }

    /* -----------------------------------------
       Copy email
       ----------------------------------------- */
    const fallbackCopy = (text) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch (error) {
            copied = false;
        }
        textarea.remove();
        return copied;
    };

    document.querySelectorAll('[data-copy-email]').forEach((button) => {
        button.addEventListener('click', async () => {
            const email = button.getAttribute('data-copy-email') || '';
            let copied = false;

            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(email);
                    copied = true;
                } catch (error) {
                    copied = fallbackCopy(email);
                }
            } else {
                copied = fallbackCopy(email);
            }

            const feedback = button.querySelector('.copy-feedback');
            if (copied) {
                button.classList.add('is-copied');
                button.setAttribute('aria-label', 'Email copied to clipboard');
                button.setAttribute('title', 'Email copied');
                if (feedback) {
                    feedback.textContent = 'Copied';
                }

                window.setTimeout(() => {
                    button.classList.remove('is-copied');
                    button.setAttribute('aria-label', 'Copy email address');
                    button.setAttribute('title', 'Copy email address');
                    if (feedback) {
                        feedback.textContent = '';
                    }
                }, 2200);
            } else if (feedback) {
                feedback.textContent = 'Press Ctrl+C';
            }
        });
    });

    /* -----------------------------------------
       Live Windhoek time
       ----------------------------------------- */
    const timeElements = document.querySelectorAll('[data-local-time]');

    if (timeElements.length > 0) {
        const formatter = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Africa/Windhoek',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });

        const updateTime = () => {
            const time = formatter.format(new Date());
            timeElements.forEach((element) => {
                element.textContent = `Windhoek ${time}`;
            });
        };

        updateTime();
        window.setInterval(updateTime, 30000);
    }

    /* -----------------------------------------
       Footer year
       ----------------------------------------- */
    document.querySelectorAll('[data-year]').forEach((element) => {
        element.textContent = String(new Date().getFullYear());
    });

    /* -----------------------------------------
       Project card spotlight
       ----------------------------------------- */
    if (!prefersReducedMotion.matches) {
        document.querySelectorAll('.project').forEach((card) => {
            card.addEventListener('pointermove', (event) => {
                if (event.pointerType === 'touch') {
                    return;
                }

                const bounds = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
                card.style.setProperty('--my', `${event.clientY - bounds.top}px`);
            });
        });
    }
})();
