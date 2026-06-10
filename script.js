document.addEventListener('DOMContentLoaded', () => {
    // --- 1. MEMORY CACHING & INSTANTIATIONS ---
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle?.querySelector('i');
    const sections = Array.from(document.querySelectorAll('section'));
    const revealElements = Array.from(document.querySelectorAll('.scroll-reveal'));

    if (!hamburger || !navMenu || !themeToggle || !themeIcon) return;

    // --- 2. ACCESSIBLE RESPONSIVE OVERLAY MENU HANDLERS ---
    const toggleMobileMenu = () => {
        const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isOpen);
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        if (!isOpen && window.innerWidth <= 768) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    hamburger.addEventListener('click', toggleMobileMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });

    // --- 3. RUNTIME EXTENDED PERSISTENT THEMING MATRIX ---
    const fetchSavedThemeConfig = () => {
        const savedFileLocal = localStorage.getItem('theme-persistence');
        if (savedFileLocal) return savedFileLocal;
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    };

    const applySystemVisualTheme = (targetTheme) => {
        document.documentElement.setAttribute('data-theme', targetTheme);
        themeIcon.className = targetTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('theme-persistence', targetTheme);
    };

    applySystemVisualTheme(fetchSavedThemeConfig());

    themeToggle.addEventListener('click', () => {
        const currentActiveState = document.documentElement.getAttribute('data-theme');
        applySystemVisualTheme(currentActiveState === 'dark' ? 'light' : 'dark');
    });

    // --- 4. OPTIMIZED ACTIVE VIEWPORT TRACKING MECHANISM ---
    const intersectionObserverOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "-80px 0px 0px 0px"
    };

    const sectionTrackingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetNodeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    const routingHash = link.getAttribute('href')?.substring(1);
                    if (routingHash === targetNodeId) {
                        link.classList.add('active');
                        link.setAttribute('aria-current', 'page');
                    } else {
                        link.classList.remove('active');
                        link.removeAttribute('aria-current');
                    }
                });
            }
        });
    }, intersectionObserverOptions);

    sections.forEach(sec => {
        if (sec.getAttribute('id')) {
            sectionTrackingObserver.observe(sec);
        }
    });

    // --- 5. HIGH-PERFORMANCE ANIMATION LAYER ENGINE ---
    const motionObserverOptions = {
        root: null,
        threshold: 0.05,
        rootMargin: "0px 0px -40px 0px"
    };

    const visualMotionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, motionObserverOptions);

    revealElements.forEach(elem => {
        visualMotionObserver.observe(elem);
    });
});
