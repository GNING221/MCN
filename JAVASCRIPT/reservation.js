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







/* SECTION DE RESERVATION */

// Traductions pour la section de réservation
const reservationTranslations = {
    fr: {
        reservation_title: "Réservation",
        full_name: "Nom complet *",
        email_address: "Adresse mail *",
        phone_number: "Numéro de téléphone *",
        number_of_people: "Nombre de personnes *",
        parking_reservation: "Réservation de parking automobile",
        guide_package: "Pack avec guide ou sans guide",
        with_guide: "Avec guide",
        without_guide: "Sans guide",
        promo_code: "Entrez votre code promo pour bénéficier d'une réduction de 15%",
        submit_btn: "Réserver maintenant"
    },
    en: {
        reservation_title: "Reservation",
        full_name: "Full Name *",
        email_address: "Email Address *",
        phone_number: "Phone Number *",
        number_of_people: "Number of People *",
        parking_reservation: "Car Parking Reservation",
        guide_package: "Pack with guide or without guide",
        with_guide: "With guide",
        without_guide: "Without guide",
        promo_code: "Enter your promo code to get 15% off",
        submit_btn: "Book Now"
    },
    ar: {
        reservation_title: "حجز",
        full_name: "الاسم الكامل *",
        email_address: "البريد الإلكتروني *",
        phone_number: "رقم الهاتف *",
        number_of_people: "عدد الأشخاص *",
        parking_reservation: "حجز موقف سيارات",
        guide_package: "باقة مع مرشد أو بدون مرشد",
        with_guide: "مع مرشد",
        without_guide: "بدون مرشد",
        promo_code: "أدخل رمز الترويجي الخاص بك للحصول على خصم 15٪",
        submit_btn: "احجز الآن"
    }
};

// Gestionnaire de langue
class ReservationLanguageManager {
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
        if (savedLang && reservationTranslations[savedLang]) {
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
        if (!reservationTranslations[lang]) return;

        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        this.updateContent();
        this.updateTextDirection(lang);
    }

    updateContent() {
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (reservationTranslations[this.currentLang][key]) {
                element.textContent = reservationTranslations[this.currentLang][key];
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
    new ReservationLanguageManager();
});