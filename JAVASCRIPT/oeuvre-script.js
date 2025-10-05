// Gestion du menu hamburger
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animation des liens du menu
    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
});

// Fermer le menu quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        navLinks.forEach(link => {
            link.style.animation = '';
        });
    });
});

// Gestion du changement de langue
const languageSelect = document.getElementById('languageSelect');

languageSelect.addEventListener('change', (e) => {
    const selectedLanguage = e.target.value;
    
    // Animation de feedback
    languageSelect.style.transform = 'scale(0.95)';
    setTimeout(() => {
        languageSelect.style.transform = 'scale(1)';
    }, 150);
    
    // Ici vous ajouterez la logique de changement de langue
    console.log(`Langue sélectionnée: ${selectedLanguage}`);
    
    // Exemple de traduction (à étendre)
    const translations = {
        'fr': {
            'accueil': 'Accueil',
            'collections': 'Collections',
            'expositions': 'Expositions',
            'apropos': 'À Propos',
            'contact': 'Contact'
        },
        'en': {
            'accueil': 'Home',
            'collections': 'Collections',
            'expositions': 'Exhibitions',
            'apropos': 'About',
            'contact': 'Contact'
        },
        'ar': {
            'accueil': 'الرئيسية',
            'collections': 'المجموعات',
            'expositions': 'المعارض',
            'apropos': 'من نحن',
            'contact': 'اتصل بنا'
        }
    };
    
    // Mettre à jour les textes des liens
    if (translations[selectedLanguage]) {
        const links = document.querySelectorAll('.nav-link');
        links[0].textContent = translations[selectedLanguage].accueil;
        links[1].textContent = translations[selectedLanguage].collections;
        links[2].textContent = translations[selectedLanguage].expositions;
        links[3].textContent = translations[selectedLanguage].apropos;
        links[4].textContent = translations[selectedLanguage].contact;
    }
});

// Fermer le menu si on clique en dehors
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        navLinks.forEach(link => {
            link.style.animation = '';
        });
    }
});

// Ajouter du CSS pour l'animation des liens
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);




// Script spécifique pour la section œuvre
document.addEventListener('DOMContentLoaded', function() {
    // Intégration avec le sélecteur de langue global
    const languageSelect = document.getElementById('languageSelect');
    
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            changeArtworkLanguage(e.target.value);
        });
    }
    
    // Animation d'entrée pour les éléments
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.oeuvre-img, .audio-section, .qr-section, .oeuvre-description');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});