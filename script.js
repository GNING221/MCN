// =============================================
// SYSTÈME DE NAVIGATION COMPLET
// =============================================

class NavigationManager {
    constructor() {
        this.hamburger = null;
        this.navMenu = null;
        this.navLinks = null;
        this.languageSelect = null;
        this.isMenuOpen = false;
        
        this.init();
    }
    
    init() {
        this.cacheDOM();
        this.setupEventListeners();
        this.injectStyles();
        this.setupLanguageSystem();
        
        console.log('NavigationManager initialized');
    }
    
    cacheDOM() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.languageSelect = document.getElementById('languageSelect');
        
        if (!this.hamburger || !this.navMenu) {
            console.warn('Navigation elements not found');
        }
    }
    
    setupEventListeners() {
        // Menu hamburger
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
        }
        
        // Fermer le menu en cliquant sur les liens
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
        
        // Fermer le menu en cliquant à l'extérieur
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
        
        // Gestion du changement de langue
        if (this.languageSelect) {
            this.languageSelect.addEventListener('change', (e) => this.handleLanguageChange(e));
        }
        
        // Gestion de la touche Échap
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
    }
    
    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        
        // Basculer les classes active
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        
        // Animer les liens du menu
        this.animateMenuLinks();
        
        // Empêcher le défilement du body quand le menu est ouvert
        document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
        
        console.log('Menu toggled:', this.isMenuOpen);
    }
    
    animateMenuLinks() {
        this.navLinks.forEach((link, index) => {
            if (this.isMenuOpen) {
                // Animation d'entrée
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            } else {
                // Animation de sortie
                link.style.animation = `navLinkFadeOut 0.3s ease forwards`;
                
                // Réinitialiser après l'animation
                setTimeout(() => {
                    link.style.animation = '';
                }, 300);
            }
        });
    }
    
    closeMenu() {
        if (this.isMenuOpen) {
            this.isMenuOpen = false;
            this.hamburger.classList.remove('active');
            this.navMenu.classList.remove('active');
            document.body.style.overflow = '';
            
            // Réinitialiser les animations
            this.navLinks.forEach(link => {
                link.style.animation = '';
            });
        }
    }
    
    handleOutsideClick(event) {
        const navContainer = document.querySelector('.nav-container');
        const isClickInsideNav = navContainer?.contains(event.target);
        const isClickOnHamburger = this.hamburger?.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && this.isMenuOpen) {
            this.closeMenu();
        }
    }
    
    handleKeydown(event) {
        // Fermer le menu avec la touche Échap
        if (event.key === 'Escape' && this.isMenuOpen) {
            this.closeMenu();
        }
        
        // Navigation au clavier dans le menu
        if (event.key === 'Tab' && this.isMenuOpen) {
            this.handleKeyboardNavigation(event);
        }
    }
    
    handleKeyboardNavigation(event) {
        const focusedElement = document.activeElement;
        const focusableElements = this.navMenu.querySelectorAll('a, button, select');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        // Gérer le tab looping dans le menu
        if (event.shiftKey && focusedElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && focusedElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }
    
    // =============================================
    // SYSTÈME DE TRADUCTION
    // =============================================
    
    setupLanguageSystem() {
        // Traductions complètes pour la navigation
        this.translations = {
            'fr': {
                'accueil': 'Accueil',
                'collections': 'Collections',
                'expositions': 'Expositions',
                'apropos': 'À Propos',
                'contact': 'Contact',
                'menu': 'Menu'
            },
            'en': {
                'accueil': 'Home',
                'collections': 'Collections',
                'expositions': 'Exhibitions',
                'apropos': 'About',
                'contact': 'Contact',
                'menu': 'Menu'
            },
            'ar': {
                'accueil': 'الرئيسية',
                'collections': 'المجموعات',
                'expositions': 'المعارض',
                'apropos': 'من نحن',
                'contact': 'اتصل بنا',
                'menu': 'القائمة'
            }
        };
        
        // Charger la langue sauvegardée
        this.loadSavedLanguage();
    }
    
    loadSavedLanguage() {
        try {
            const savedLang = localStorage.getItem('preferredLanguage');
            if (savedLang && this.translations[savedLang]) {
                this.updateNavigationLanguage(savedLang);
                if (this.languageSelect) {
                    this.languageSelect.value = savedLang;
                }
            }
        } catch (error) {
            console.warn('Could not load saved language:', error);
        }
    }
    
    handleLanguageChange(event) {
        const selectedLanguage = event.target.value;
        
        // Animation de feedback
        this.animateLanguageChange();
        
        // Mettre à jour les traductions
        this.updateNavigationLanguage(selectedLanguage);
        
        // Sauvegarder la préférence
        this.saveLanguagePreference(selectedLanguage);
        
        // Déclencher un événement personnalisé
        this.dispatchLanguageChangeEvent(selectedLanguage);
        
        console.log('Language changed to:', selectedLanguage);
    }
    
    animateLanguageChange() {
        if (this.languageSelect) {
            this.languageSelect.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.languageSelect.style.transform = 'scale(1)';
            }, 150);
        }
    }
    
    updateNavigationLanguage(lang) {
        const langData = this.translations[lang];
        if (!langData) return;
        
        // Mettre à jour les liens de navigation
        const links = document.querySelectorAll('.nav-link');
        if (links[0]) links[0].textContent = langData.accueil;
        if (links[1]) links[1].textContent = langData.collections;
        if (links[2]) links[2].textContent = langData.expositions;
        if (links[3]) links[3].textContent = langData.apropos;
        if (links[4]) links[4].textContent = langData.contact;
        
        // Mettre à jour le titre du menu hamburger
        const menuTitle = document.querySelector('.menu-title');
        if (menuTitle) {
            menuTitle.textContent = langData.menu;
        }
        
        // Mettre à jour la direction du texte
        this.updateTextDirection(lang);
    }
    
    updateTextDirection(lang) {
        if (lang === 'ar') {
            document.body.setAttribute('dir', 'rtl');
            document.body.classList.add('rtl');
        } else {
            document.body.setAttribute('dir', 'ltr');
            document.body.classList.remove('rtl');
        }
    }
    
    saveLanguagePreference(lang) {
        try {
            localStorage.setItem('preferredLanguage', lang);
        } catch (error) {
            console.warn('Could not save language preference:', error);
        }
    }
    
    dispatchLanguageChangeEvent(lang) {
        const event = new CustomEvent('navigationLanguageChanged', {
            detail: { 
                language: lang,
                timestamp: Date.now()
            }
        });
        document.dispatchEvent(event);
    }
    
    // =============================================
    // INJECTION DES STYLES
    // =============================================
    
    injectStyles() {
        const styles = `
            @keyframes navLinkFade {
                from {
                    opacity: 0;
                    transform: translateX(50px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes navLinkFadeOut {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(50px);
                }
            }
            
            /* Styles pour le support RTL */
            [dir="rtl"] .nav-menu {
                text-align: right;
            }
            
            [dir="rtl"] .nav-link::after {
                left: auto;
                right: 50%;
                transform: translateX(50%);
            }
            
            [dir="rtl"] .hamburger .menu-title {
                margin-left: 0;
                margin-right: 8px;
            }
            
            /* Améliorations d'accessibilité */
            .nav-menu.active {
                z-index: 1000;
            }
            
            .hamburger:focus {
                outline: 2px solid var(--secondary-gold);
                outline-offset: 2px;
            }
            
            .nav-link:focus {
                outline: 2px solid var(--secondary-gold);
                outline-offset: 4px;
                border-radius: 4px;
            }
            
            /* Transition smooth pour le body */
            body {
                transition: overflow 0.3s ease;
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
    
    // =============================================
    // MÉTHODES PUBLIQUES
    // =============================================
    
    // Pour ouvrir le menu programmatiquement
    openMenu() {
        if (!this.isMenuOpen) {
            this.toggleMenu();
        }
    }
    
    // Pour fermer le menu programmatiquement
    closeMenu() {
        if (this.isMenuOpen) {
            this.toggleMenu();
        }
    }
    
    // Changer la langue programmatiquement
    setLanguage(lang) {
        if (this.translations[lang]) {
            if (this.languageSelect) {
                this.languageSelect.value = lang;
            }
            this.handleLanguageChange({ target: { value: lang } });
        }
    }
    
    // Obtenir la langue actuelle
    getCurrentLanguage() {
        return this.languageSelect ? this.languageSelect.value : 'fr';
    }
    
    // Vérifier si le menu est ouvert
    isMenuActive() {
        return this.isMenuOpen;
    }
    
    // Mettre à jour les traductions dynamiquement
    updateTranslations(newTranslations) {
        if (newTranslations && typeof newTranslations === 'object') {
            Object.assign(this.translations, newTranslations);
            this.updateNavigationLanguage(this.getCurrentLanguage());
        }
    }
}

// =============================================
// INITIALISATION AUTOMATIQUE
// =============================================

let navigationManager = null;

function initNavigation() {
    if (!navigationManager) {
        navigationManager = new NavigationManager();
    }
    return navigationManager;
}

// Initialisation quand le DOM est prêt
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
} else {
    initNavigation();
}

// Interface globale pour une utilisation externe
window.NavigationManager = {
    init: initNavigation,
    openMenu: () => navigationManager?.openMenu(),
    closeMenu: () => navigationManager?.closeMenu(),
    setLanguage: (lang) => navigationManager?.setLanguage(lang),
    getCurrentLanguage: () => navigationManager?.getCurrentLanguage() || 'fr',
    updateTranslations: (translations) => navigationManager?.updateTranslations(translations),
    isMenuActive: () => navigationManager?.isMenuActive() || false
};

// Export pour les modules ES6
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NavigationManager, initNavigation };
}

// =============================================
// GESTION DES ERREURS ET OBSERVATEUR DE MUTATION
// =============================================

// Observer les changements du DOM pour réinitialiser si nécessaire
const domObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
            // Vérifier si les éléments de navigation ont été modifiés
            const navElementsChanged = Array.from(mutation.addedNodes).some(node => 
                node.nodeType === 1 && 
                (node.classList?.contains('nav-menu') || 
                 node.classList?.contains('hamburger') ||
                 node.id === 'languageSelect')
            );
            
            if (navElementsChanged && navigationManager) {
                console.log('Navigation elements changed, reinitializing...');
                navigationManager.init();
            }
        }
    });
});

// Démarrer l'observation
domObserver.observe(document.body, {
    childList: true,
    subtree: true
});

// Gestion des erreurs globales
window.addEventListener('error', (event) => {
    console.error('Navigation error:', event.error);
});

// Gestion des promesses non catchées
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection in navigation:', event.reason);
});


// =============================================
// SYSTÈME DE TRADUCTION - SECTION ACCUEIL
// =============================================

// Traductions complètes pour la section d'accueil
const homeTranslations = {
    fr: {
        welcome: "Bienvenue au Musée des Civilisations Noires",
        platform: "Plateforme numérique de découverte culturelle",
        explore_collections: "Explorer nos collections",
        discover_exhibitions: "Découvrir nos expositions"
    },
    en: {
        welcome: "Welcome to the Museum of Black Civilizations", 
        platform: "Digital platform for cultural discovery",
        explore_collections: "Explore our collections",
        discover_exhibitions: "Discover our exhibitions"
    },
    ar: {
        welcome: "مرحبا بكم في متحف الحضارات السوداء",
        platform: "منصة رقمية للاكتشاف الثقافي",
        explore_collections: "استكشف مجموعاتنا",
        discover_exhibitions: "اكتشف معارضنا"
    }
};

// =============================================
// GESTIONNAIRE DE LANGUE POUR L'ACCUEIL
// =============================================

class HomeLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.isInitialized = false;
        this.init();
    }
    
    init() {
        if (this.isInitialized) return;
        
        this.loadLanguagePreference();
        this.setupLanguageSelector();
        this.updateContent();
        this.isInitialized = true;
        
        console.log('HomeLanguageManager initialized with language:', this.currentLang);
    }
    
    loadLanguagePreference() {
        try {
            const savedLang = localStorage.getItem('preferredLanguage');
            if (savedLang && homeTranslations[savedLang]) {
                this.currentLang = savedLang;
            } else {
                // Fallback basé sur la langue du navigateur
                const browserLang = navigator.language.split('-')[0];
                if (homeTranslations[browserLang]) {
                    this.currentLang = browserLang;
                }
            }
        } catch (error) {
            console.warn('Could not load language preference:', error);
        }
    }
    
    setupLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        
        if (languageSelect) {
            // Définir la langue actuelle dans le sélecteur
            languageSelect.value = this.currentLang;
            
            // Écouter les changements
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
            
            console.log('Language selector connected successfully');
        } else {
            console.warn('Language selector (#languageSelect) not found, creating fallback');
            this.createFallbackLanguageSelector();
        }
    }
    
    createFallbackLanguageSelector() {
        // Créer un sélecteur de langue de secours
        const existingSelector = document.querySelector('.lang-select');
        if (!existingSelector) {
            const selector = document.createElement('select');
            selector.id = 'languageSelect';
            selector.className = 'lang-select';
            selector.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 1000;
                padding: 8px 12px;
                border-radius: 5px;
                background: var(--primary-brown, #8B4513);
                color: white;
                border: 2px solid var(--secondary-gold, #D4AF37);
            `;
            selector.innerHTML = `
                <option value="fr">🇫🇷 FR</option>
                <option value="en">🇬🇧 EN</option>
                <option value="ar">🇸🇦 AR</option>
            `;
            selector.value = this.currentLang;
            selector.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
            
            document.body.appendChild(selector);
        }
    }
    
    changeLanguage(lang) {
        if (!homeTranslations[lang]) {
            console.error('Unsupported language:', lang);
            return;
        }
        
        console.log('Changing language to:', lang);
        this.currentLang = lang;
        
        try {
            localStorage.setItem('preferredLanguage', lang);
        } catch (error) {
            console.warn('Could not save language preference:', error);
        }
        
        this.updateContent();
        this.updateTextDirection(lang);
        this.triggerContentAnimation();
        
        // Déclencher un événement personnalisé pour d'autres composants
        this.dispatchLanguageChangeEvent(lang);
    }
    
    updateContent() {
        const elements = document.querySelectorAll('[data-lang]');
        let updatedCount = 0;
        
        elements.forEach(element => {
            const key = element.getAttribute('data-lang');
            if (homeTranslations[this.currentLang] && homeTranslations[this.currentLang][key]) {
                element.textContent = homeTranslations[this.currentLang][key];
                updatedCount++;
            } else {
                console.warn('Translation key not found:', key, 'for language:', this.currentLang);
            }
        });
        
        console.log(`Updated ${updatedCount} elements for language: ${this.currentLang}`);
        
        // Mettre à jour également les attributs alt et title si nécessaire
        this.updateAccessibilityTexts();
    }
    
    updateAccessibilityTexts() {
        // Mettre à jour les textes d'accessibilité si nécessaire
        const buttons = document.querySelectorAll('.hero-btn');
        buttons.forEach(button => {
            const key = button.getAttribute('data-lang');
            if (key && homeTranslations[this.currentLang] && homeTranslations[this.currentLang][key]) {
                button.setAttribute('aria-label', homeTranslations[this.currentLang][key]);
            }
        });
    }
    
    updateTextDirection(lang) {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            if (lang === 'ar') {
                document.body.setAttribute('dir', 'rtl');
                heroContent.style.textAlign = 'right';
                heroContent.style.direction = 'rtl';
            } else {
                document.body.setAttribute('dir', 'ltr');
                heroContent.style.textAlign = 'center';
                heroContent.style.direction = 'ltr';
            }
        }
    }
    
    triggerContentAnimation() {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            // Réinitialiser l'animation
            heroContent.style.animation = 'none';
            void heroContent.offsetWidth; // Déclencher le reflow
            heroContent.style.animation = 'fadeInUp 0.8s ease-out';
        }
    }
    
    dispatchLanguageChangeEvent(lang) {
        const event = new CustomEvent('homeLanguageChanged', {
            detail: { 
                language: lang,
                timestamp: Date.now()
            }
        });
        document.dispatchEvent(event);
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
}

// =============================================
// GESTIONNAIRE D'ANIMATIONS POUR L'ACCUEIL
// =============================================

class HomeAnimationManager {
    constructor() {
        this.observer = null;
        this.init();
    }
    
    init() {
        this.setupScrollAnimations();
        this.setupButtonAnimations();
        this.setupIntersectionObserver();
    }
    
    setupIntersectionObserver() {
        const options = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, options);
        
        // Observer les éléments de la section hero
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
        heroElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            this.observer.observe(el);
        });
    }
    
    animateElement(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Animation séquentielle pour les boutons
        if (element.classList.contains('hero-buttons')) {
            const buttons = element.querySelectorAll('.hero-btn');
            buttons.forEach((button, index) => {
                button.style.animationDelay = `${index * 0.2}s`;
                button.style.animation = 'fadeInUp 0.6s ease-out forwards';
            });
        }
    }
    
    setupScrollAnimations() {
        let ticking = false;
        
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero-section');
            
            if (heroSection) {
                const speed = 0.5;
                heroSection.style.transform = `translateY(${scrolled * speed}px)`;
            }
            
            ticking = false;
        };
        
        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestTick, { passive: true });
    }
    
    setupButtonAnimations() {
        const buttons = document.querySelectorAll('.hero-btn');
        
        buttons.forEach(button => {
            // Animation au survol
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-3px) scale(1.05)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
            });
            
            // Animation au clic
            button.addEventListener('mousedown', () => {
                button.style.transform = 'translateY(-1px) scale(0.98)';
            });
            
            button.addEventListener('mouseup', () => {
                button.style.transform = 'translateY(-3px) scale(1.05)';
            });
        });
    }
}

// =============================================
// GESTIONNAIRE D'INTERACTIONS POUR L'ACCUEIL
// =============================================

class HomeInteractionManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupButtonInteractions();
        this.setupKeyboardNavigation();
        this.setupTouchInteractions();
    }
    
    setupButtonInteractions() {
        const buttons = document.querySelectorAll('.hero-btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleButtonClick(e, button);
            });
        });
    }
    
    handleButtonClick(event, button) {
        event.preventDefault();
        
        // Animation de feedback
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        // Récupérer la cible du lien
        const target = button.getAttribute('href');
        if (target && target.startsWith('#')) {
            this.smoothScrollTo(target);
        } else if (target) {
            // Navigation normale
            window.location.href = target;
        }
    }
    
    smoothScrollTo(targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            const buttons = document.querySelectorAll('.hero-btn');
            
            if (e.key === 'Tab' && document.activeElement.classList.contains('hero-btn')) {
                // Animation pour le focus au clavier
                document.activeElement.style.outline = '2px solid var(--secondary-gold)';
            }
        });
    }
    
    setupTouchInteractions() {
        // Optimisation pour les appareils tactiles
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.addEventListener('touchstart', () => {}, { passive: true });
        }
    }
}

// =============================================
// GESTIONNAIRE PRINCIPAL DE LA SECTION ACCUEIL
// =============================================

class HomeSectionManager {
    constructor() {
        this.languageManager = null;
        this.animationManager = null;
        this.interactionManager = null;
        this.init();
    }
    
    init() {
        try {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.initializeManagers());
            } else {
                this.initializeManagers();
            }
        } catch (error) {
            console.error('Error initializing HomeSectionManager:', error);
            this.initializeManagers(); // Tentative de récupération
        }
    }
    
    initializeManagers() {
        // Initialiser dans l'ordre
        this.languageManager = new HomeLanguageManager();
        this.animationManager = new HomeAnimationManager();
        this.interactionManager = new HomeInteractionManager();
        
        this.setupErrorHandling();
        this.setupPerformanceMonitoring();
        
        console.log('HomeSectionManager fully initialized');
        
        // Déclencher un événement de chargement complet
        this.dispatchHomeReadyEvent();
    }
    
    setupErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Global error in Home section:', event.error);
        });
    }
    
    setupPerformanceMonitoring() {
        // Mesurer le temps de chargement
        if (window.performance) {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Home section loaded in ${loadTime}ms`);
        }
    }
    
    dispatchHomeReadyEvent() {
        const event = new CustomEvent('homeSectionReady', {
            detail: {
                timestamp: Date.now(),
                language: this.languageManager.getCurrentLanguage()
            }
        });
        document.dispatchEvent(event);
    }
    
    // Méthodes publiques
    changeLanguage(lang) {
        if (this.languageManager) {
            this.languageManager.changeLanguage(lang);
        }
    }
    
    getCurrentLanguage() {
        return this.languageManager ? this.languageManager.getCurrentLanguage() : 'fr';
    }
    
    refreshAnimations() {
        if (this.animationManager) {
            this.animationManager.init();
        }
    }
}

// =============================================
// INSTANCIATION ET EXPORT
// =============================================

// Instance globale
let homeSectionManager = null;

// Fonction d'initialisation sécurisée
function initHomeSection() {
    if (!homeSectionManager) {
        homeSectionManager = new HomeSectionManager();
    }
    return homeSectionManager;
}

// Initialisation automatique
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeSection);
} else {
    initHomeSection();
}

// Interface globale
window.HomeSection = {
    init: initHomeSection,
    changeLanguage: (lang) => homeSectionManager?.changeLanguage(lang),
    getCurrentLanguage: () => homeSectionManager?.getCurrentLanguage() || 'fr',
    refresh: () => homeSectionManager?.refreshAnimations()
};

// Export pour les modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        HomeSectionManager,
        HomeLanguageManager,
        HomeAnimationManager,
        HomeInteractionManager,
        homeTranslations,
        initHomeSection
    };
}



// SECTION COLLECTIONS

// Système de traduction multilingue pour la bannière collections
const collectionsTranslations = {
    fr: {
        collections_title: "Collections du Musée",
        collections_intro: "Découvrez la richesse et la diversité de notre patrimoine culturel à travers des œuvres exceptionnelles qui racontent l'histoire des civilisations noires. Chaque pièce est un témoignage unique de créativité, de spiritualité et d'innovation."
    },
    en: {
        collections_title: "Museum Collections",
        collections_intro: "Discover the richness and diversity of our cultural heritage through exceptional works that tell the story of Black civilizations. Each piece is a unique testimony to creativity, spirituality, and innovation."
    },
    ar: {
        collections_title: "مجموعات المتحف",
        collections_intro: "اكتشف ثراء وتنوع تراثنا الثقافي من خلال أعمال استثنائية تحكي قصة الحضارات السوداء. كل قطعة هي شهادة فريدة على الإبداع والروحانية والابتكار."
    }
};

// Fonction pour changer la langue des collections
function changeCollectionsLanguage(lang) {
    // Mettre à jour tous les éléments avec data-lang dans la bannière
    document.querySelectorAll('.collections-banner [data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (collectionsTranslations[lang] && collectionsTranslations[lang][key]) {
            element.textContent = collectionsTranslations[lang][key];
        }
    });
    
    // Gestion de la direction du texte pour l'arabe
    if (lang === 'ar') {
        document.querySelector('.banner-content').setAttribute('dir', 'rtl');
    } else {
        document.querySelector('.banner-content').setAttribute('dir', 'ltr');
    }
    
    // Animation de feedback
    const bannerContent = document.querySelector('.banner-content');
    bannerContent.style.animation = 'none';
    setTimeout(() => {
        bannerContent.style.animation = 'fadeInUp 0.8s ease-out';
    }, 10);
}

// Intégration avec le sélecteur de langue existant
document.addEventListener('DOMContentLoaded', function() {
    const languageSelect = document.getElementById('languageSelect');
    
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            changeCollectionsLanguage(e.target.value);
        });
        
        // Appliquer la langue courante au chargement
        changeCollectionsLanguage(languageSelect.value);
    } else {
        // Fallback si le sélecteur n'existe pas
        changeCollectionsLanguage('fr');
    }
});

// Optimisation du chargement de l'image de fond :cite[10]
function preloadBackgroundImage() {
    const img = new Image();
    img.src = 'images/collections-background.jpg';
    
    img.onload = function() {
        document.querySelector('.collections-banner').style.backgroundImage = `url('${img.src}')`;
    };
}

// Précharger l'image au chargement de la page
window.addEventListener('load', preloadBackgroundImage);



// SECTION OEUVRES

// Système de traduction multilingue
const oeuvresTranslations = {
    fr: {
        works_title: "Œuvres du Musée",
        filter_all: "Tous",
        filter_west: "Afrique de l'Ouest",
        filter_central: "Afrique Centrale",
        filter_east: "Afrique de l'Est",
        filter_diaspora: "Diaspora",
        btn_read: "Lire",
        work1_title: "Masque Ciwara",
        work1_desc: "Masque cérémoniel bambara du Mali, symbolisant l'antilope et utilisé dans les rites agricoles.",
        work2_title: "Statue Royale Kuba",
        work2_desc: "Figure d'autorité du Royaume Kuba, représentant la puissance et la sagesse traditionnelle.",
        work3_title: "Parures Massaï",
        work3_desc: "Colliers de perles traditionnelles des guerriers Massaï, symboles de statut social.",
        work4_title: "Renaissance Afro",
        work4_desc: "Œuvre contemporaine explorant l'identité africaine dans la diaspora moderne.",
        work5_title: "Bogolan du Mali",
        work5_desc: "Tissu traditionnel teint à l'argile, porteur de symboles et d'histoires ancestrales.",
        work6_title: "Tambour Rituel",
        work6_desc: "Instrument de communication sacré utilisé dans les cérémonies traditionnelles."
    },
    en: {
        works_title: "Museum Works",
        filter_all: "All",
        filter_west: "West Africa",
        filter_central: "Central Africa",
        filter_east: "East Africa",
        filter_diaspora: "Diaspora",
        btn_read: "Read",
        work1_title: "Ciwara Mask",
        work1_desc: "Bambara ceremonial mask from Mali, symbolizing the antelope and used in agricultural rites.",
        work2_title: "Kuba Royal Statue",
        work2_desc: "Authority figure from the Kuba Kingdom, representing power and traditional wisdom.",
        work3_title: "Maasai Adornments",
        work3_desc: "Traditional bead necklaces of Maasai warriors, symbols of social status.",
        work4_title: "Afro Renaissance",
        work4_desc: "Contemporary work exploring African identity in the modern diaspora.",
        work5_title: "Malian Bogolan",
        work5_desc: "Traditional cloth dyed with clay, carrying symbols and ancestral stories.",
        work6_title: "Ritual Drum",
        work6_desc: "Sacred communication instrument used in traditional ceremonies."
    },
    ar: {
        works_title: "أعمال المتحف",
        filter_all: "الكل",
        filter_west: "غرب أفريقيا",
        filter_central: "وسط أفريقيا",
        filter_east: "شرق أفريقيا",
        filter_diaspora: "الشتات",
        btn_read: "اقرأ",
        work1_title: "قناع سيوارا",
        work1_desc: "قناع طقوسي من البامبارا في مالي، يرمز للظبي ويستخدم في الطقوس الزراعية.",
        work2_title: "تمثال كوبا الملكي",
        work2_desc: "شخصية سلطة من مملكة كوبا، تمثل القوة والحكمة التقليدية.",
        work3_title: "حلي الماساي",
        work3_desc: "قلادات خرزية تقليدية لمحاربي الماساي، رموز للمكانة الاجتماعية.",
        work4_title: "نهضة أفرو",
        work4_desc: "عمل معاصر يستكشف الهوية الأفريقية في الشتات الحديث.",
        work5_title: "بوجولان مالي",
        work5_desc: "قماش تقليدي مصبوغ بالطين، يحمل رموزاً وقصصاً أصلية.",
        work6_title: "طبل طقوسي",
        work6_desc: "آلة اتصال مقدسة تستخدم في الاحتفالات التقليدية."
    }
};

// Gestionnaire de changement de langue
function changeOeuvresLanguage(lang) {
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (oeuvresTranslations[lang] && oeuvresTranslations[lang][key]) {
            element.textContent = oeuvresTranslations[lang][key];
        }
    });

    // Gestion de la direction RTL pour l'arabe
    const container = document.querySelector('.container');
    if (lang === 'ar') {
        container.setAttribute('dir', 'rtl');
    } else {
        container.setAttribute('dir', 'ltr');
    }
}

// Système de filtrage des œuvres
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const oeuvreCards = document.querySelectorAll('.oeuvre-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filtrer les cartes
            oeuvreCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// Intégration avec le sélecteur de langue existant
document.addEventListener('DOMContentLoaded', function() {
    const languageSelect = document.getElementById('languageSelect');
    
    // Initialiser les filtres
    initFilters();
    
    if (languageSelect) {
        // Appliquer la langue au chargement
        changeOeuvresLanguage(languageSelect.value);
        
        // Écouter les changements de langue
        languageSelect.addEventListener('change', (e) => {
            changeOeuvresLanguage(e.target.value);
        });
    } else {
        // Fallback si le sélecteur n'existe pas
        changeOeuvresLanguage('fr');
    }
});

// Animation au défilement
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.oeuvre-card').forEach(card => {
        observer.observe(card);
    });
}

// Initialiser les animations au chargement
window.addEventListener('load', initScrollAnimations);






// SECTION EXPOSITIONS


// =============================================
// SYSTÈME DE TRADUCTION UNIFIÉ - SECTION EXPOSITIONS
// =============================================

// Traductions complètes pour la section expositions
const expositionsTranslations = {
    fr: {
        // Bannière expositions
        expositions_title: "Expositions du Musée",
        expositions_intro: "Découvrez la richesse et la diversité de notre patrimoine culturel à travers des expositions exceptionnelles qui racontent l'histoire des civilisations noires. Chaque exposition est une immersion unique dans la créativité, la spiritualité et l'innovation africaine.",
        
        // Section week-end spécial
        weekend_title: "Week-end du Musée",
        event_dates: "Les 11 et 12 Octobre de 10h à 17h",
        guided_tours: "Visites Guidées",
        guided_desc: "Découvrez nos collections avec nos experts passionnés",
        animations: "Animations",
        animations_desc: "Ateliers interactifs pour toute la famille",
        thematic_tours: "Parcours à Thème",
        thematic_desc: "Exploration thématique des œuvres majeures",
        readings: "Lectures",
        readings_desc: "Textes et histoires autour des œuvres exposées",
        featured_works: "Œuvres Présentées",
        artwork1_title: "Masque Ciwara",
        artwork2_title: "Statue Royale Kuba",
        artwork3_title: "Parures Massaï",
        artwork4_title: "Bogolan du Mali",
        artwork5_title: "Tambour Rituel",
        artwork6_title: "Sculpture Yoruba",
        reserve_button: "Réserver Maintenant",
        reservation_note: "Places limitées - Réservation obligatoire"
    },
    en: {
        // Banner exhibitions
        expositions_title: "Museum Exhibitions", 
        expositions_intro: "Discover the richness and diversity of our cultural heritage through exceptional exhibitions that tell the story of Black civilizations. Each exhibition is a unique immersion into African creativity, spirituality, and innovation.",
        
        // Special weekend section
        weekend_title: "Museum Weekend",
        event_dates: "October 11th and 12th from 10am to 5pm",
        guided_tours: "Guided Tours",
        guided_desc: "Discover our collections with our passionate experts",
        animations: "Animations",
        animations_desc: "Interactive workshops for the whole family",
        thematic_tours: "Thematic Tours",
        thematic_desc: "Thematic exploration of major works",
        readings: "Readings",
        readings_desc: "Texts and stories around the exhibited works",
        featured_works: "Featured Works",
        artwork1_title: "Ciwara Mask",
        artwork2_title: "Royal Kuba Statue",
        artwork3_title: "Maasai Adornments",
        artwork4_title: "Bogolan from Mali",
        artwork5_title: "Ritual Drum",
        artwork6_title: "Yoruba Sculpture",
        reserve_button: "Book Now",
        reservation_note: "Limited seats - Reservation required"
    },
    ar: {
        // لافتة المعارض
        expositions_title: "معارض المتحف",
        expositions_intro: "اكتشف ثراء وتنوع تراثنا الثقافي من خلال معارض استثنائية تحكي قصة الحضارات السوداء. كل معرض هو غمرة فريدة في الإبداع والروحانية والابتكار الأفريقي.",
        
        // قسم نهاية الأسبوع الخاص
        weekend_title: "عطلة نهاية الأسبوع في المتحف",
        event_dates: "١١ و١٢ أكتوبر من ١٠ صباحاً إلى ٥ مساءً",
        guided_tours: "جولات إرشادية",
        guided_desc: "اكتشف مجموعاتنا مع خبرائنا المتحمسين",
        animations: "عروض حية",
        animations_desc: "ورش عمل تفاعلية لجميع أفراد العائلة",
        thematic_tours: "جولات موضوعية",
        thematic_desc: "استكشاف موضوعي لأهم الأعمال",
        readings: "قراءات",
        readings_desc: "نصوص وقصص حول الأعمال المعروضة",
        featured_works: "الأعمال المعروضة",
        artwork1_title: "قناع سيوارا",
        artwork2_title: "تمثال كوبا الملكي",
        artwork3_title: "حلي الماساي",
        artwork4_title: "بوجولان من مالي",
        artwork5_title: "طبل الطقوس",
        artwork6_title: "منحوتة يوربا",
        reserve_button: "احجز الآن",
        reservation_note: "مقاعد محدودة - الحجز إلزامي"
    }
};

// =============================================
// GESTIONNAIRE DE LANGUE AMÉLIORÉ - EXPOSITIONS
// =============================================

class ExpositionsLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.isInitialized = false;
        this.init();
    }
    
    init() {
        if (this.isInitialized) return;
        
        this.loadLanguagePreference();
        this.setupLanguageSelector();
        this.setupDOMObserver();
        this.updateContent();
        this.isInitialized = true;
        
        console.log('ExpositionsLanguageManager initialized with language:', this.currentLang);
    }
    
    loadLanguagePreference() {
        try {
            const savedLang = localStorage.getItem('preferredLanguage');
            if (savedLang && expositionsTranslations[savedLang]) {
                this.currentLang = savedLang;
            } else {
                // Fallback basé sur la langue du navigateur
                const browserLang = navigator.language.split('-')[0];
                if (expositionsTranslations[browserLang]) {
                    this.currentLang = browserLang;
                }
            }
        } catch (error) {
            console.warn('Could not load language preference:', error);
        }
    }
    
    setupLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        
        if (languageSelect) {
            languageSelect.value = this.currentLang;
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        } else {
            console.warn('Language selector (#languageSelect) not found');
            this.createFallbackLanguageSelector();
        }
    }
    
    createFallbackLanguageSelector() {
        const existingSelector = document.querySelector('.lang-select');
        if (!existingSelector) {
            const selector = document.createElement('select');
            selector.className = 'lang-select';
            selector.innerHTML = `
                <option value="fr">🇫🇷 FR</option>
                <option value="en">🇬🇧 EN</option>
                <option value="ar">🇸🇦 AR</option>
            `;
            selector.value = this.currentLang;
            selector.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
            
            // Ajouter au début du body
            document.body.insertBefore(selector, document.body.firstChild);
        }
    }
    
    setupDOMObserver() {
        // Observer les changements du DOM pour les éléments ajoutés dynamiquement
        const observer = new MutationObserver((mutations) => {
            let shouldUpdate = false;
            
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === 1 && node.querySelector && node.querySelector('[data-lang]')) {
                            shouldUpdate = true;
                        }
                    });
                }
            });
            
            if (shouldUpdate) {
                this.updateContent();
            }
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    changeLanguage(lang) {
        if (!expositionsTranslations[lang]) {
            console.error('Unsupported language:', lang);
            return;
        }
        
        this.currentLang = lang;
        
        try {
            localStorage.setItem('preferredLanguage', lang);
        } catch (error) {
            console.warn('Could not save language preference:', error);
        }
        
        this.updateContent();
        this.updateTextDirection(lang);
        this.dispatchLanguageChangeEvent(lang);
    }
    
    updateContent() {
        const elements = document.querySelectorAll('[data-lang]');
        let updatedCount = 0;
        
        elements.forEach(element => {
            const key = element.getAttribute('data-lang');
            if (expositionsTranslations[this.currentLang] && expositionsTranslations[this.currentLang][key]) {
                element.textContent = expositionsTranslations[this.currentLang][key];
                updatedCount++;
            } else {
                console.warn('Translation key not found:', key, 'for language:', this.currentLang);
            }
        });
        
        console.log(`Updated ${updatedCount} elements for language: ${this.currentLang}`);
    }
    
    updateTextDirection(lang) {
        if (lang === 'ar') {
            document.body.setAttribute('dir', 'rtl');
            document.body.style.textAlign = 'right';
        } else {
            document.body.setAttribute('dir', 'ltr');
            document.body.style.textAlign = 'left';
        }
    }
    
    dispatchLanguageChangeEvent(lang) {
        const event = new CustomEvent('languageChanged', {
            detail: { language: lang }
        });
        document.dispatchEvent(event);
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    // Méthode pour mettre à jour les traductions dynamiquement
    updateTranslations(newTranslations) {
        if (newTranslations && typeof newTranslations === 'object') {
            Object.assign(expositionsTranslations, newTranslations);
            this.updateContent();
        }
    }
}

// =============================================
// GESTIONNAIRE D'ANIMATIONS - EXPOSITIONS
// =============================================

class ExpositionsAnimationManager {
    constructor() {
        this.observer = null;
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupReservationAnimations();
    }
    
    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateIn(entry.target);
                }
            });
        }, options);
        
        // Observer les éléments à animer
        const animatedElements = document.querySelectorAll('.activity-card, .artwork-card, .reservation-section, .weekend-event');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            this.observer.observe(el);
        });
    }
    
    animateIn(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Retirer l'élément de l'observer une fois animé
        this.observer.unobserve(element);
    }
    
    setupScrollAnimations() {
        let ticking = false;
        
        const updateAnimation = () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.expositions-banner');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
            
            ticking = false;
        };
        
        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateAnimation);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestTick, { passive: true });
    }
    
    setupReservationAnimations() {
        const reservationBtn = document.querySelector('.reservation-btn');
        if (reservationBtn) {
            reservationBtn.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Animation de feedback
                this.animateButtonClick(reservationBtn);
                
                // Redirection vers la page de réservation
                setTimeout(() => {
                    window.location.href = reservationBtn.getAttribute('href');
                }, 300);
            });
        }
    }
    
    animateButtonClick(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    }
}

// =============================================
// GESTIONNAIRE D'INTERACTIONS - EXPOSITIONS
// =============================================

class ExpositionsInteractionManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupActivityCardInteractions();
        this.setupArtworkInteractions();
        this.setupSmoothScrolling();
        this.setupReservationSystem();
    }
    
    setupActivityCardInteractions() {
        const activityCards = document.querySelectorAll('.activity-card');
        
        activityCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px) scale(1.02)';
                card.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            });
            
            card.addEventListener('click', () => {
                this.toggleActivityDetails(card);
            });
        });
    }
    
    toggleActivityDetails(card) {
        card.classList.toggle('expanded');
    }
    
    setupArtworkInteractions() {
        const artworkCards = document.querySelectorAll('.artwork-card');
        
        artworkCards.forEach(card => {
            card.addEventListener('click', () => {
                this.showArtworkDetails(card);
            });
        });
    }
    
    showArtworkDetails(card) {
        // Implémentation pour afficher les détails de l'œuvre
        const artworkId = card.getAttribute('data-artwork-id');
        console.log('Showing details for artwork:', artworkId);
        
        // Animation de focus
        card.style.transform = 'scale(1.05)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 300);
    }
    
    setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    setupReservationSystem() {
        const reservationForm = document.querySelector('.reservation-form');
        if (reservationForm) {
            reservationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleReservationSubmit(reservationForm);
            });
        }
    }
    
    handleReservationSubmit(form) {
        const formData = new FormData(form);
        console.log('Reservation data:', Object.fromEntries(formData));
        
        // Simulation de traitement de réservation
        setTimeout(() => {
            alert('Réservation enregistrée avec succès!');
            form.reset();
        }, 1000);
    }
}

// =============================================
// INITIALISATION PRINCIPALE - EXPOSITIONS
// =============================================

class ExpositionsSectionManager {
    constructor() {
        this.languageManager = null;
        this.animationManager = null;
        this.interactionManager = null;
        this.init();
    }
    
    init() {
        try {
            // Attendre que le DOM soit complètement chargé
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.initializeManagers());
            } else {
                this.initializeManagers();
            }
        } catch (error) {
            console.error('Error initializing ExpositionsSectionManager:', error);
        }
    }
    
    initializeManagers() {
        // Initialiser dans l'ordre
        this.languageManager = new ExpositionsLanguageManager();
        this.animationManager = new ExpositionsAnimationManager();
        this.interactionManager = new ExpositionsInteractionManager();
        
        this.setupErrorHandling();
        this.setupPerformanceMonitoring();
        
        console.log('ExpositionsSectionManager fully initialized');
    }
    
    setupErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Global error in Expositions section:', event.error);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection in Expositions section:', event.reason);
        });
    }
    
    setupPerformanceMonitoring() {
        // Surveiller les performances de la section
        const observer = new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                if (entry.entryType === 'measure') {
                    console.log(`Performance: ${entry.name} took ${entry.duration}ms`);
                }
            });
        });
        
        observer.observe({ entryTypes: ['measure'] });
    }
    
    // Méthodes publiques pour l'interaction externe
    changeLanguage(lang) {
        if (this.languageManager) {
            this.languageManager.changeLanguage(lang);
        }
    }
    
    getCurrentLanguage() {
        return this.languageManager ? this.languageManager.getCurrentLanguage() : 'fr';
    }
    
    refreshAnimations() {
        if (this.animationManager) {
            this.animationManager.init();
        }
    }
    
    // Méthode spécifique aux expositions
    loadExpositionDetails(expositionId) {
        // Charger les détails d'une exposition spécifique
        console.log('Loading exposition details for:', expositionId);
    }
}

// =============================================
// INSTANCIATION ET EXPORT
// =============================================

// Créer une instance globale
let expositionsSectionManager = null;

// Fonction d'initialisation sécurisée
function initExpositionsSection() {
    if (!expositionsSectionManager) {
        expositionsSectionManager = new ExpositionsSectionManager();
    }
    return expositionsSectionManager;
}

// Initialisation automatique
document.addEventListener('DOMContentLoaded', () => {
    expositionsSectionManager = initExpositionsSection();
});

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ExpositionsSectionManager,
        ExpositionsLanguageManager,
        ExpositionsAnimationManager,
        ExpositionsInteractionManager,
        expositionsTranslations,
        initExpositionsSection
    };
}

// Interface globale pour une utilisation facile
window.ExpositionsSection = {
    init: initExpositionsSection,
    changeLanguage: (lang) => expositionsSectionManager?.changeLanguage(lang),
    getCurrentLanguage: () => expositionsSectionManager?.getCurrentLanguage() || 'fr',
    refresh: () => expositionsSectionManager?.refreshAnimations(),
    loadExposition: (id) => expositionsSectionManager?.loadExpositionDetails(id)
};





// SECTION A PROPOS

// =============================================
// SYSTÈME DE TRADUCTION UNIFIÉ - SECTION À PROPOS
// =============================================

// Traductions complètes et corrigées
const aboutTranslations = {
    fr: {
        // Bannière principale
        about_title: "À Propos du Musée",
        about_intro: "Le Musée des Civilisations Noires s'affirme comme une institution culturelle majeure à l'échelle internationale. Notre vocation est la préservation, l'étude et la valorisation des patrimoines matériels et immatériels des civilisations noires à travers le monde.",
        
        // Missions fondamentales
        mission_title: "Mission Fondamentale et Objectifs Stratégiques",
        mission_science: "Mission scientifique",
        mission_science_desc: "Recherche, conservation et étude des collections selon les standards internationaux. Mise en valeur de la contribution de l'Afrique au patrimoine culturel et scientifique mondial.",
        mission_pedago: "Mission pédagogique",
        mission_pedago_desc: "Transmission des connaissances vers tous les publics, de la scholarisation à l'université. Programmes éducatifs et visites guidées adaptées.",
        mission_culture: "Mission culturelle",
        mission_culture_desc: "Valorisation de la créativité contemporaine et dialogue entre traditions et modernité. Intégration d'œuvres contemporaines aux collections historiques.",
        mission_diplo: "Mission diplomatique",
        mission_diplo_desc: "Construction de ponts culturels entre l'Afrique et le reste du monde. Partenariats internationaux et participation au débat sur la restitution du patrimoine.",
        
        // Historique
        history_title: "Historique et Genèse du Projet",
        history_origins: "Origines du projet",
        history_origins_desc: "Le projet est imaginé par Léopold Sédar Senghor au sortir du premier Festival mondial des arts nègres de 1966. Il est approfondi dans les années 1970 mais n'aboutit pas initialement.",
        history_process: "Processus de conception",
        history_process_desc: "Annoncé en 2009 par le président Abdoulaye Wade qui pose la première pierre en 2011. Le projet aboutit grâce à un financement chinois et est réalisé par Shanghai Construction Group.",
        history_actors: "Acteurs majeurs",
        history_actors_desc: "Porté par Léopold Sédar Senghor, le musée est dirigé par Hamady Bocoum, puis par Mouhamed Abdallah Ly, socio-linguiste et chercheur.",
        
        // Timeline
        timeline_date1: "1966",
        timeline_desc1: "Léopold Sédar Senghor imagine le projet",
        timeline_date2: "2009", 
        timeline_desc2: "Annonce du projet par Abdoulaye Wade",
        timeline_date3: "2011",
        timeline_desc3: "Pose de la première pierre",
        timeline_date4: "2018",
        timeline_desc4: "Inauguration le 6 décembre",
        
        // Architecture
        archi_title: "Architecture et Bâtiment",
        archi_concept: "Concept architectural",
        archi_concept_desc: "Bâtiment rond de 13 785 m² sur 4 niveaux, inspiré des cases à impluvium de Casamance, conçu par l'Institut d'architecture de Pékin.",
        archi_tech: "Caractéristiques techniques",
        archi_tech_desc: "Superficie de 13 785 m² sur 4 niveaux. Comprend salles d'expositions, auditorium de 150 places, ateliers et réserves.",
        
        // Collections
        collections_title: "Collections et Domaines d'Excellence",
        collection_domains: "Domaines de spécialisation",
        collection_domains_desc: "Archéologie, ethnographie, art contemporain. Couvre les civilisations anciennes jusqu'à la création actuelle.",
        collection_areas: "Aires géographiques",
        collection_areas_desc: "Afrique subsaharienne, diaspora africaine, civilisations nubiennes. Ouvert aux autres cultures dans une perspective comparative.",
        collection_masterpieces: "Collections emblématiques",
        collection_masterpieces_desc: "Collections variées mettant en valeur la richesse du patrimoine africain à travers des pièces majeures et représentatives."
    },
    en: {
        // Main banner
        about_title: "About the Museum",
        about_intro: "The Museum of Black Civilizations asserts itself as a major cultural institution on an international scale. Our mission is the preservation, study, and enhancement of the material and intangible heritage of Black civilizations worldwide.",
        
        // Fundamental missions
        mission_title: "Fundamental Mission and Strategic Objectives",
        mission_science: "Scientific mission",
        mission_science_desc: "Research, conservation and study of collections according to international standards. Highlighting Africa's contribution to world cultural and scientific heritage.",
        mission_pedago: "Educational mission", 
        mission_pedago_desc: "Knowledge transmission to all audiences, from school education to university. Adapted educational programs and guided tours.",
        mission_culture: "Cultural mission",
        mission_culture_desc: "Promotion of contemporary creativity and dialogue between traditions and modernity. Integration of contemporary works with historical collections.",
        mission_diplo: "Diplomatic mission",
        mission_diplo_desc: "Building cultural bridges between Africa and the rest of the world. International partnerships and participation in the heritage restitution debate.",
        
        // History
        history_title: "History and Genesis of the Project",
        history_origins: "Origins of the project",
        history_origins_desc: "The project was imagined by Léopold Sédar Senghor following the first World Festival of Negro Arts in 1966. It was developed in the 1970s but did not initially come to fruition.",
        history_process: "Design process",
        history_process_desc: "Announced in 2009 by President Abdoulaye Wade, who laid the foundation stone in 2011. The project was completed with Chinese funding and built by Shanghai Construction Group.",
        history_actors: "Key players", 
        history_actors_desc: "Spearheaded by Léopold Sédar Senghor, the museum was directed by Hamady Bocoum, then by Mouhamed Abdallah Ly, a socio-linguist and researcher.",
        
        // Timeline
        timeline_date1: "1966",
        timeline_desc1: "Léopold Sédar Senghor conceives the project",
        timeline_date2: "2009",
        timeline_desc2: "Project announced by Abdoulaye Wade", 
        timeline_date3: "2011",
        timeline_desc3: "Foundation stone laid",
        timeline_date4: "2018", 
        timeline_desc4: "Inauguration on December 6th",
        
        // Architecture
        archi_title: "Architecture and Building",
        archi_concept: "Architectural concept",
        archi_concept_desc: "Round building of 13,785 m² over 4 levels, inspired by Casamance impluvium huts, designed by the Beijing Institute of Architectural Design.",
        archi_tech: "Technical characteristics", 
        archi_tech_desc: "Area of 13,785 m² over 4 levels. Includes exhibition halls, 150-seat auditorium, workshops and reserves.",
        
        // Collections
        collections_title: "Collections and Areas of Excellence", 
        collection_domains: "Specialization domains",
        collection_domains_desc: "Archaeology, ethnography, contemporary art. Covers ancient civilizations to current creation.",
        collection_areas: "Geographical areas",
        collection_areas_desc: "Sub-Saharan Africa, African diaspora, Nubian civilizations. Open to other cultures in a comparative perspective.",
        collection_masterpieces: "Iconic collections",
        collection_masterpieces_desc: "Diverse collections showcasing the richness of African heritage through major and representative pieces."
    },
    ar: {
        // البانر الرئيسي
        about_title: "عن المتحف",
        about_intro: "يؤكد متحف الحضارات السوداء مكانته كمؤسسة ثقافية رائدة على المستوى الدولي. تتمثل رسالتنا في الحفاظ على التراث المادي وغير المادي للحضارات السوداء حول العالم ودراسته وتعزيزه.",
        
        // المهام الأساسية
        mission_title: "المهمة الأساسية والأهداف الاستراتيجية",
        mission_science: "المهمة العلمية",
        mission_science_desc: "البحث والحفظ ودراسة المجموعات وفقاً للمعايير الدولية. إبراز مساهمة أفريقيا في التراث الثقافي والعلمي العالمي.",
        mission_pedago: "المهمة التربوية",
        mission_pedago_desc: "نقل المعرفة إلى جميع الجمهور، من التمدرس إلى الجامعة. برامج تعليمية مكيفة وجولات إرشادية.",
        mission_culture: "المهمة الثقافية",
        mission_culture_desc: "تعزيز الإبداع المعاصر والحوار بين التقاليد والحداثة. دمج الأعمال المعاصرة مع المجموعات التاريخية.",
        mission_diplo: "المهمة الدبلوماسية",
        mission_diplo_desc: "بناء جسور ثقافية بين أفريقيا وبقية العالم. شراكات دولية والمشاركة في نقاش استعادة التراث.",
        
        // التاريخ
        history_title: "التاريخ ونشأة المشروع",
        history_origins: "أصول المشروع",
        history_origins_desc: "تم تصور المشروع من قبل ليوبولد سيدار سينغور بعد المهرجان العالمي الأول للفنون الزنجية عام 1966. تم تطويره في السبعينيات لكنه لم يتحقق في البداية.",
        history_process: "عملية التصميم",
        history_process_desc: "أعلن الرئيس عبد الله واد عن المشروع في 2009، ووضع حجر الأساس في 2011. اكتمل المشروع بتمويل صيني وبنته شركة شانغهاي للإنشاءات.",
        history_actors: "الفاعلون الرئيسيون",
        history_actors_desc: "بقادة ليوبولد سيدار سينغور، أدار المتحف حامادي بوكوم، ثم محمد عبد الله لي، عالم اجتماع لغوي وباحث.",
        
        // الجدول الزمني
        timeline_date1: "1966",
        timeline_desc1: "ليوبولد سيدار سينغور يتصور المشروع",
        timeline_date2: "2009",
        timeline_desc2: "إعلان المشروع من قبل عبد الله واد",
        timeline_date3: "2011",
        timeline_desc3: "وضع حجر الأساس",
        timeline_date4: "2018", 
        timeline_desc4: "الافتتاح في 6 ديسمبر",
        
        // العمارة
        archi_title: "العمارة والمبنى",
        archi_concept: "المفهوم المعماري",
        archi_concept_desc: "مبنى دائري مساحته 13785 م² على 4 مستويات، مستوحى من أكواس كازامانس، صمم من قبل معهد بكين للهندسة المعمارية.",
        archi_tech: "المواصفات التقنية",
        archi_tech_desc: "مساحة 13785 م² على 4 مستويات. يشمل قاعات عرض، قاعة محاضرات 150 مقعداً، ورش ومخازن.",
        
        // المجموعات
        collections_title: "المجموعات ومجالات التميز",
        collection_domains: "مجالات التخصص",
        collection_domains_desc: "علم الآثار، الإثنوغرافيا، الفن المعاصر. يغطي الحضارات القديمة حتى الإبداع الحالي.",
        collection_areas: "المناطق الجغرافية",
        collection_areas_desc: "أفريقيا جنوب الصحراء، الشتات الأفريقي، الحضارات النوبية. منفتح على ثقافات أخرى في منظور مقارن.",
        collection_masterpieces: "المجموعات الرمزية",
        collection_masterpieces_desc: "مجموعات متنوعة تبرز ثراء التراث الأفريقي من خلال قطع رئيسية وتمثيلية."
    }
};

// =============================================
// GESTIONNAIRE DE LANGUE AMÉLIORÉ
// =============================================

class AboutLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.isInitialized = false;
        this.init();
    }
    
    init() {
        if (this.isInitialized) return;
        
        this.loadLanguagePreference();
        this.setupLanguageSelector();
        this.setupDOMObserver();
        this.updateContent();
        this.isInitialized = true;
        
        console.log('AboutLanguageManager initialized with language:', this.currentLang);
    }
    
    loadLanguagePreference() {
        try {
            const savedLang = localStorage.getItem('preferredLanguage');
            if (savedLang && aboutTranslations[savedLang]) {
                this.currentLang = savedLang;
            } else {
                // Fallback basé sur la langue du navigateur
                const browserLang = navigator.language.split('-')[0];
                if (aboutTranslations[browserLang]) {
                    this.currentLang = browserLang;
                }
            }
        } catch (error) {
            console.warn('Could not load language preference:', error);
        }
    }
    
    setupLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        
        if (languageSelect) {
            languageSelect.value = this.currentLang;
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        } else {
            console.warn('Language selector (#languageSelect) not found');
            this.createFallbackLanguageSelector();
        }
    }
    
    createFallbackLanguageSelector() {
        const existingSelector = document.querySelector('.lang-select');
        if (!existingSelector) {
            const selector = document.createElement('select');
            selector.className = 'lang-select';
            selector.innerHTML = `
                <option value="fr">🇫🇷 FR</option>
                <option value="en">🇬🇧 EN</option>
                <option value="ar">🇸🇦 AR</option>
            `;
            selector.value = this.currentLang;
            selector.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
            
            // Ajouter au début du body
            document.body.insertBefore(selector, document.body.firstChild);
        }
    }
    
    setupDOMObserver() {
        // Observer les changements du DOM pour les éléments ajoutés dynamiquement
        const observer = new MutationObserver((mutations) => {
            let shouldUpdate = false;
            
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === 1 && node.querySelector && node.querySelector('[data-lang]')) {
                            shouldUpdate = true;
                        }
                    });
                }
            });
            
            if (shouldUpdate) {
                this.updateContent();
            }
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    changeLanguage(lang) {
        if (!aboutTranslations[lang]) {
            console.error('Unsupported language:', lang);
            return;
        }
        
        this.currentLang = lang;
        
        try {
            localStorage.setItem('preferredLanguage', lang);
        } catch (error) {
            console.warn('Could not save language preference:', error);
        }
        
        this.updateContent();
        this.updateTextDirection(lang);
        this.dispatchLanguageChangeEvent(lang);
    }
    
    updateContent() {
        const elements = document.querySelectorAll('[data-lang]');
        let updatedCount = 0;
        
        elements.forEach(element => {
            const key = element.getAttribute('data-lang');
            if (aboutTranslations[this.currentLang] && aboutTranslations[this.currentLang][key]) {
                element.textContent = aboutTranslations[this.currentLang][key];
                updatedCount++;
            } else {
                console.warn('Translation key not found:', key, 'for language:', this.currentLang);
            }
        });
        
        console.log(`Updated ${updatedCount} elements for language: ${this.currentLang}`);
    }
    
    updateTextDirection(lang) {
        if (lang === 'ar') {
            document.body.setAttribute('dir', 'rtl');
            document.body.style.textAlign = 'right';
        } else {
            document.body.setAttribute('dir', 'ltr');
            document.body.style.textAlign = 'left';
        }
    }
    
    dispatchLanguageChangeEvent(lang) {
        const event = new CustomEvent('languageChanged', {
            detail: { language: lang }
        });
        document.dispatchEvent(event);
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    // Méthode pour mettre à jour les traductions dynamiquement
    updateTranslations(newTranslations) {
        if (newTranslations && typeof newTranslations === 'object') {
            Object.assign(aboutTranslations, newTranslations);
            this.updateContent();
        }
    }
}

// =============================================
// GESTIONNAIRE D'ANIMATIONS
// =============================================

class AboutAnimationManager {
    constructor() {
        this.observer = null;
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
    }
    
    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateIn(entry.target);
                }
            });
        }, options);
        
        // Observer les éléments à animer
        const animatedElements = document.querySelectorAll('.mission-card, .history-content, .archi-content, .collection-item, .timeline-item');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            this.observer.observe(el);
        });
    }
    
    animateIn(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Retirer l'élément de l'observer une fois animé
        this.observer.unobserve(element);
    }
    
    setupScrollAnimations() {
        let ticking = false;
        
        const updateAnimation = () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.about-banner');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
            
            ticking = false;
        };
        
        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateAnimation);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestTick, { passive: true });
    }
}

// =============================================
// GESTIONNAIRE D'INTERACTIONS
// =============================================

class AboutInteractionManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupMissionCardInteractions();
        this.setupTimelineInteractions();
        this.setupSmoothScrolling();
    }
    
    setupMissionCardInteractions() {
        const missionCards = document.querySelectorAll('.mission-card');
        
        missionCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
            
            card.addEventListener('click', () => {
                this.toggleMissionDetails(card);
            });
        });
    }
    
    toggleMissionDetails(card) {
        card.classList.toggle('expanded');
    }
    
    setupTimelineInteractions() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach(item => {
            item.addEventListener('click', () => {
                timelineItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }
    
    setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// =============================================
// INITIALISATION PRINCIPALE
// =============================================

class AboutSectionManager {
    constructor() {
        this.languageManager = null;
        this.animationManager = null;
        this.interactionManager = null;
        this.init();
    }
    
    init() {
        try {
            // Attendre que le DOM soit complètement chargé
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.initializeManagers());
            } else {
                this.initializeManagers();
            }
        } catch (error) {
            console.error('Error initializing AboutSectionManager:', error);
        }
    }
    
    initializeManagers() {
        // Initialiser dans l'ordre
        this.languageManager = new AboutLanguageManager();
        this.animationManager = new AboutAnimationManager();
        this.interactionManager = new AboutInteractionManager();
        
        this.setupErrorHandling();
        this.setupPerformanceMonitoring();
        
        console.log('AboutSectionManager fully initialized');
    }
    
    setupErrorHandling() {
        window.addEventListener('error', (event) => {
            console.error('Global error in About section:', event.error);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection in About section:', event.reason);
        });
    }
    
    setupPerformanceMonitoring() {
        // Surveiller les performances de la section
        const observer = new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                if (entry.entryType === 'measure') {
                    console.log(`Performance: ${entry.name} took ${entry.duration}ms`);
                }
            });
        });
        
        observer.observe({ entryTypes: ['measure'] });
    }
    
    // Méthodes publiques pour l'interaction externe
    changeLanguage(lang) {
        if (this.languageManager) {
            this.languageManager.changeLanguage(lang);
        }
    }
    
    getCurrentLanguage() {
        return this.languageManager ? this.languageManager.getCurrentLanguage() : 'fr';
    }
    
    refreshAnimations() {
        if (this.animationManager) {
            this.animationManager.init();
        }
    }
}

// =============================================
// INSTANCIATION ET EXPORT
// =============================================

// Créer une instance globale
let aboutSectionManager = null;

// Fonction d'initialisation sécurisée
function initAboutSection() {
    if (!aboutSectionManager) {
        aboutSectionManager = new AboutSectionManager();
    }
    return aboutSectionManager;
}

// Initialisation automatique
document.addEventListener('DOMContentLoaded', () => {
    aboutSectionManager = initAboutSection();
});

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AboutSectionManager,
        AboutLanguageManager,
        AboutAnimationManager,
        AboutInteractionManager,
        aboutTranslations,
        initAboutSection
    };
}

// Interface globale pour une utilisation facile
window.AboutSection = {
    init: initAboutSection,
    changeLanguage: (lang) => aboutSectionManager?.changeLanguage(lang),
    getCurrentLanguage: () => aboutSectionManager?.getCurrentLanguage() || 'fr',
    refresh: () => aboutSectionManager?.refreshAnimations()
};




/* SECTION CONTACT*/

// Système de traduction pour la bannière de contact
const contactTranslations = {
    fr: {
        contact_title: "Contact Musée",
        contact_header: "Nous Contacter",
        welcome_message: "Nous sommes ravis de vous accueillir ! Que vous soyez visiteur, chercheur, partenaire ou simplement curieux, notre équipe est à votre écoute pour répondre à toutes vos questions et échanger avec vous.",
        introduction_text: "Le dialogue avec nos différents publics est au cœur de notre mission. Chaque échange est précieux et contribue à enrichir notre communauté culturelle."
    },
    en: {
        contact_title: "Contact Museum",
        contact_header: "Contact Us", 
        welcome_message: "We are delighted to welcome you! Whether you are a visitor, researcher, partner, or simply curious, our team is here to answer all your questions and engage with you.",
        introduction_text: "Dialogue with our diverse audiences is at the heart of our mission. Every exchange is valuable and helps enrich our cultural community."
    },
    ar: {
        contact_title: "اتصال المتحف",
        contact_header: "اتصل بنا",
        welcome_message: "يسعدنا أن نرحب بكم! سواء كنت زائراً، باحثاً، شريكاً، أو simplement فضولياً، فريقنا في متناولكم للإجابة على جميع أسئلتكم والتفاعل معكم.",
        introduction_text: "الحوار مع جماهيرنا المتنوعة هو في صميم مهمتنا. كل تبادل ثمين ويساهم في إثراء مجتمعنا الثقافي."
    }
};

// Gestionnaire de langue
class ContactLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.init();
    }
    
    init() {
        this.loadLanguagePreference();
        this.setupLanguageSelector();
        this.updateContent();
    }
    
    loadLanguagePreference() {
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && contactTranslations[savedLang]) {
            this.currentLang = savedLang;
        }
    }
    
    setupLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.value = this.currentLang;
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        }
    }
    
    changeLanguage(lang) {
        if (!contactTranslations[lang]) return;
        
        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        this.updateContent();
        this.updateTextDirection(lang);
    }
    
    updateContent() {
        const elements = document.querySelectorAll('[data-lang]');
        elements.forEach(element => {
            const key = element.getAttribute('data-lang');
            if (contactTranslations[this.currentLang][key]) {
                element.textContent = contactTranslations[this.currentLang][key];
            }
        });
    }
    
    updateTextDirection(lang) {
        if (lang === 'ar') {
            document.body.setAttribute('dir', 'rtl');
            document.body.style.textAlign = 'right';
        } else {
            document.body.setAttribute('dir', 'ltr');
            document.body.style.textAlign = 'left';
        }
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    new ContactLanguageManager();
});




/* SECTION FORMULAIRE CONTACT */

// Système de traduction pour le formulaire de contact
const formTranslations = {
    fr: {
        // En-têtes et titres
        form_title: "Formulaire de Contact",
        form_subtitle: "Entrez en contact avec notre équipe",
        contact_header: "Nous Contacter",
        welcome_message: "Nous sommes ravis de vous accueillir ! Notre équipe est à votre écoute pour répondre à toutes vos questions.",
        
        // Labels des champs
        full_name: "Nom complet *",
        email_address: "Adresse mail *",
        subject: "Sujet de votre message *",
        message: "Message *",
        
        // Options du menu déroulant
        select_placeholder: "Choisissez...",
        option_inquiry: "Renseignement",
        option_reservation: "Réservation", 
        option_partnership: "Partenariat",
        option_press: "Presse",
        option_complaint: "Réclamation",
        option_suggestion: "Suggestion",
        
        // Bouton
        submit_btn: "Envoyer le message"
    },
    en: {
        // Headers and titles
        form_title: "Contact Form",
        form_subtitle: "Get in touch with our team", 
        contact_header: "Contact Us",
        welcome_message: "We are delighted to welcome you! Our team is here to answer all your questions.",
        
        // Field labels
        full_name: "Full Name *",
        email_address: "Email Address *",
        subject: "Subject of your message *", 
        message: "Message *",
        
        // Dropdown options
        select_placeholder: "Choose...",
        option_inquiry: "Inquiry",
        option_reservation: "Reservation",
        option_partnership: "Partnership", 
        option_press: "Press",
        option_complaint: "Complaint",
        option_suggestion: "Suggestion",
        
        // Button
        submit_btn: "Send Message"
    },
    ar: {
        // العناوين والعناوين الرئيسية
        form_title: "نموذج الاتصال",
        form_subtitle: "تواصل مع فريقنا",
        contact_header: "اتصل بنا",
        welcome_message: "يسعدنا أن نرحب بكم! فريقنا في متناولكم للإجابة على جميع أسئلتكم.",
        
        // تسميات الحقول
        full_name: "الاسم الكامل *",
        email_address: "البريد الإلكتروني *",
        subject: "موضوع رسالتك *",
        message: "الرسالة *",
        
        // خيارات القائمة المنسدلة
        select_placeholder: "اختر...",
        option_inquiry: "استعلام",
        option_reservation: "حجز",
        option_partnership: "شراكة",
        option_press: "صحافة", 
        option_complaint: "شكوى",
        option_suggestion: "اقتراح",
        
        // زر
        submit_btn: "إرسال الرسالة"
    }
};

// Gestionnaire de langue pour le formulaire
class FormLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.init();
    }
    
    init() {
        this.loadLanguagePreference();
        this.setupLanguageSelector();
        this.updateContent();
    }
    
    loadLanguagePreference() {
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && formTranslations[savedLang]) {
            this.currentLang = savedLang;
        }
    }
    
    setupLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.value = this.currentLang;
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        }
    }
    
    changeLanguage(lang) {
        if (!formTranslations[lang]) return;
        
        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        this.updateContent();
        this.updateTextDirection(lang);
    }
    
    updateContent() {
        // Mettre à jour tous les éléments avec data-lang
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (formTranslations[this.currentLang][key]) {
                element.textContent = formTranslations[this.currentLang][key];
            }
        });
        
        // Mettre à jour les placeholders des options du select
        const select = document.getElementById('subject');
        if (select) {
            const options = select.querySelectorAll('option');
            options.forEach(option => {
                const key = option.getAttribute('data-lang');
                if (key && formTranslations[this.currentLang][key]) {
                    option.textContent = formTranslations[this.currentLang][key];
                }
            });
        }
    }
    
    updateTextDirection(lang) {
        const body = document.body;
        if (lang === 'ar') {
            body.setAttribute('dir', 'rtl');
            body.style.textAlign = 'right';
        } else {
            body.setAttribute('dir', 'ltr');
            body.style.textAlign = 'left';
        }
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    new FormLanguageManager();
});





/* SECTION INFORMATION */

// Système de traduction pour la section information
const infoTranslations = {
    fr: {
        // Titres
        info_title: "Informations Pratiques",
        about_title: "À Propos du Lieu",
        hours_title: "Horaires d'Ouverture",
        contact_title: "Contact",
        itinerary_title: "Itinéraire",
        social_title: "Réseaux Sociaux",
        
        // Description
        about_description: "Place pittoresque située en bord d'océan, avec un vaste espace d'exposition et un remarquable monument représentant l'Afrique.",
        
        // Jours de la semaine
        sunday: "Dimanche",
        monday: "Lundi", 
        tuesday: "Mardi",
        wednesday: "Mercredi",
        thursday: "Jeudi",
        friday: "Vendredi",
        saturday: "Samedi",
        
        // Statut d'ouverture
        open_24h: "Ouvert 24h/24",
        
        // Adresse
        address: "Rue Corniche Ouest, X Rue FN 20, Dakar",
        
        // Lien carte
        view_larger: "Voir en plus grand"
    },
    en: {
        // Titles
        info_title: "Practical Information",
        about_title: "About the Place",
        hours_title: "Opening Hours", 
        contact_title: "Contact",
        itinerary_title: "Itinerary",
        social_title: "Social Networks",
        
        // Description
        about_description: "Picturesque place located by the ocean, with a vast exhibition space and a remarkable monument representing Africa.",
        
        // Days of the week
        sunday: "Sunday",
        monday: "Monday",
        tuesday: "Tuesday", 
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
        
        // Opening status
        open_24h: "Open 24/7",
        
        // Address
        address: "West Corniche Street, X FN 20 Street, Dakar",
        
        // Map link
        view_larger: "View larger"
    },
    ar: {
        // العناوين
        info_title: "معلومات عملية",
        about_title: "عن المكان",
        hours_title: "أوقات العمل",
        contact_title: "اتصال",
        itinerary_title: "مسار",
        social_title: "الشبكات الاجتماعية",
        
        // الوصف
        about_description: "مكان خلاق يقع على حافة المحيط، مع مساحة عرض واسعة ونصب تذكاري رائع يمثل أفريقيا.",
        
        // أيام الأسبوع
        sunday: "الأحد",
        monday: "الاثنين",
        tuesday: "الثلاثاء",
        wednesday: "الأربعاء",
        thursday: "الخميس",
        friday: "الجمعة",
        saturday: "السبت",
        
        // حالة الفتح
        open_24h: "مفتوح 24 ساعة",
        
        // العنوان
        address: "شارع كورنيش الغربي، شارع أف أن 20، داكار",
        
        // رابط الخريطة
        view_larger: "عرض أكبر"
    }
};

// Gestionnaire de langue pour la section information
class InfoLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.init();
    }
    
    init() {
        this.loadLanguagePreference();
        this.setupLanguageSelector();
        this.updateContent();
    }
    
    loadLanguagePreference() {
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && infoTranslations[savedLang]) {
            this.currentLang = savedLang;
        }
    }
    
    setupLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.value = this.currentLang;
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        }
    }
    
    changeLanguage(lang) {
        if (!infoTranslations[lang]) return;
        
        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        this.updateContent();
        this.updateTextDirection(lang);
    }
    
    updateContent() {
        // Mettre à jour tous les éléments avec data-lang
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (infoTranslations[this.currentLang][key]) {
                element.textContent = infoTranslations[this.currentLang][key];
            }
        });
    }
    
    updateTextDirection(lang) {
        const body = document.body;
        if (lang === 'ar') {
            body.setAttribute('dir', 'rtl');
            body.style.textAlign = 'right';
        } else {
            body.setAttribute('dir', 'ltr');
            body.style.textAlign = 'left';
        }
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    new InfoLanguageManager();
});





// Système de traduction pour le footer - Logique cohérente avec les sections précédentes
const footerTranslations = {
    fr: {
        // Navigation
        quick_links: "Liens Rapides",
        home: "Accueil",
        collections: "Collections",
        exhibitions: "Expositions",
        about: "À propos",
        contact: "Contact",
        
        // Newsletter
        stay_informed: "Rester informé",
        newsletter_desc: "Abonnez-vous à notre newsletter pour recevoir les dernières actualités",
        email_placeholder: "Votre adresse mail",
        subscribe: "S'abonner",
        
        // Copyright
        copyright: "&copy; 2025 MCN. Tous droits réservés."
    },
    en: {
        // Navigation
        quick_links: "Quick Links",
        home: "Home",
        collections: "Collections",
        exhibitions: "Exhibitions",
        about: "About",
        contact: "Contact",
        
        // Newsletter
        stay_informed: "Stay Informed",
        newsletter_desc: "Subscribe to our newsletter to receive the latest news",
        email_placeholder: "Your email address",
        subscribe: "Subscribe",
        
        // Copyright
        copyright: "&copy; 2025 MCN. All rights reserved."
    },
    ar: {
        // Navigation
        quick_links: "روابط سريعة",
        home: "الرئيسية",
        collections: "المجموعات",
        exhibitions: "المعارض",
        about: "من نحن",
        contact: "اتصال",
        
        // Newsletter
        stay_informed: "ابق على اطلاع",
        newsletter_desc: "اشترك في نشرتنا الإخبارية لتلقي آخر الأخبار",
        email_placeholder: "عنوان بريدك الإلكتروني",
        subscribe: "اشتراك",
        
        // Copyright
        copyright: "&copy; 2025 MCN. جميع الحقوق محفوظة."
    }
};

// Gestionnaire de langue cohérent avec les sections précédentes
class FooterLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.init();
    }
    
    init() {
        this.loadLanguagePreference();
        this.updateContent();
    }
    
    loadLanguagePreference() {
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && footerTranslations[savedLang]) {
            this.currentLang = savedLang;
        }
    }
    
    updateContent() {
        // Mettre à jour tous les éléments avec data-lang
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (footerTranslations[this.currentLang][key]) {
                element.innerHTML = footerTranslations[this.currentLang][key];
            }
        });
        
        // Mettre à jour les placeholders
        document.querySelectorAll('[data-placeholder]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (footerTranslations[this.currentLang][key]) {
                element.placeholder = footerTranslations[this.currentLang][key];
            }
        });
        
        this.updateTextDirection(this.currentLang);
    }
    
    updateTextDirection(lang) {
        const body = document.body;
        if (lang === 'ar') {
            body.setAttribute('dir', 'rtl');
            body.style.textAlign = 'right';
        } else {
            body.setAttribute('dir', 'ltr');
            body.style.textAlign = 'left';
        }
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    new FooterLanguageManager();
});

// Écouteur pour les changements de langue depuis d'autres sections
document.addEventListener('languageChanged', function(event) {
    const languageManager = new FooterLanguageManager();
    languageManager.currentLang = event.detail.language;
    languageManager.updateContent();
});






// Système de traduction pour la galerie
const galleryTranslations = {
    fr: {
        // Titres
        gallery_title: "Galerie des Œuvres",
        gallery_subtitle: "Découvrez la richesse de notre patrimoine culturel",
        
        // Descriptions des œuvres
        artwork1_alt: "Masque traditionnel africain - Artisanat ancestral",
        artwork2_alt: "Sculpture en bois - Patrimoine culturel",
        artwork3_alt: "Textile africain - Motifs traditionnels",
        artwork4_alt: "Potterie ancienne - Techniques ancestrales",
        artwork5_alt: "Statue royale - Symbolique africaine",
        artwork6_alt: "Parures Massaï - Traditions pastorales"
    },
    en: {
        // Titles
        gallery_title: "Artworks Gallery",
        gallery_subtitle: "Discover the richness of our cultural heritage",
        
        // Artworks descriptions
        artwork1_alt: "Traditional African mask - Ancestral craftsmanship",
        artwork2_alt: "Wooden sculpture - Cultural heritage",
        artwork3_alt: "African textile - Traditional patterns",
        artwork4_alt: "Ancient pottery - Ancestral techniques",
        artwork5_alt: "Royal statue - African symbolism",
        artwork6_alt: "Maasai adornments - Pastoral traditions"
    },
    ar: {
        // العناوين
        gallery_title: "معرض الأعمال الفنية",
        gallery_subtitle: "اكتشف ثراء تراثنا الثقافي",
        
        // أوصاف الأعمال الفنية
        artwork1_alt: "قناع أفريقي تقليدي - حرفية ancestral",
        artwork2_alt: "نحت خشبي - التراث الثقافي",
        artwork3_alt: "نسيج أفريقي - أنماط تقليدية",
        artwork4_alt: "فخار قديم - تقنيات ancestral",
        artwork5_alt: "تمثال ملكي - الرمزية الأفريقية",
        artwork6_alt: "حلي الماساي - التقاليد الرعوية"
    }
};

// Gestionnaire de langue pour la galerie
class GalleryLanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.init();
    }
    
    init() {
        this.loadLanguagePreference();
        this.setupLanguageSelector();
        this.updateContent();
    }
    
    loadLanguagePreference() {
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && galleryTranslations[savedLang]) {
            this.currentLang = savedLang;
        }
    }
    
    setupLanguageSelector() {
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.value = this.currentLang;
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        }
    }
    
    changeLanguage(lang) {
        if (!galleryTranslations[lang]) return;
        
        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        this.updateContent();
        this.updateTextDirection(lang);
    }
    
    updateContent() {
        // Mettre à jour tous les éléments avec data-lang
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (galleryTranslations[this.currentLang][key]) {
                if (element.hasAttribute('alt')) {
                    element.alt = galleryTranslations[this.currentLang][key];
                } else {
                    element.textContent = galleryTranslations[this.currentLang][key];
                }
            }
        });
    }
    
    updateTextDirection(lang) {
        const body = document.body;
        if (lang === 'ar') {
            body.setAttribute('dir', 'rtl');
            body.style.textAlign = 'right';
        } else {
            body.setAttribute('dir', 'ltr');
            body.style.textAlign = 'left';
        }
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    new GalleryLanguageManager();
});



class GalleryScroll {
    constructor() {
        this.track = document.querySelector('.gallery-track');
        this.wrapper = document.querySelector('.gallery-wrapper');
        this.isDown = false;
        this.startX = 0;
        this.scrollLeft = 0;
        this.animationPaused = false;
        this.autoScrollDelay = 3000; // Délai avant de relancer le défilement automatique

        this.init();
    }

    init() {
        // Événements souris
        this.track.addEventListener('mousedown', (e) => this.mouseDown(e));
        this.track.addEventListener('mouseleave', () => this.mouseLeave());
        this.track.addEventListener('mouseup', () => this.mouseUp());
        this.track.addEventListener('mousemove', (e) => this.mouseMove(e));

        // Événements toucher
        this.track.addEventListener('touchstart', (e) => this.touchStart(e));
        this.track.addEventListener('touchend', () => this.touchEnd());
        this.track.addEventListener('touchmove', (e) => this.touchMove(e));

        // Réinitialiser l'animation après un délai quand on relâche
        this.resetAutoScroll = this.debounce(() => {
            this.track.classList.remove('paused');
        }, this.autoScrollDelay);
    }

    mouseDown(e) {
        this.isDown = true;
        this.startX = e.pageX - this.track.offsetLeft;
        this.scrollLeft = this.track.scrollLeft;
        this.pauseAnimation();
    }

    mouseLeave() {
        this.isDown = false;
    }

    mouseUp() {
        this.isDown = false;
        this.resetAutoScroll();
    }

    mouseMove(e) {
        if (!this.isDown) return;
        e.preventDefault();
        const x = e.pageX - this.track.offsetLeft;
        const walk = (x - this.startX) * 2; // Multiplicateur pour rendre le défilement plus rapide
        this.track.scrollLeft = this.scrollLeft - walk;
    }

    touchStart(e) {
        this.isDown = true;
        this.startX = e.touches[0].pageX - this.track.offsetLeft;
        this.scrollLeft = this.track.scrollLeft;
        this.pauseAnimation();
    }

    touchEnd() {
        this.isDown = false;
        this.resetAutoScroll();
    }

    touchMove(e) {
        if (!this.isDown) return;
        const x = e.touches[0].pageX - this.track.offsetLeft;
        const walk = (x - this.startX) * 2;
        this.track.scrollLeft = this.scrollLeft - walk;
    }

    pauseAnimation() {
        this.track.classList.add('paused');
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    new GalleryScroll();
});