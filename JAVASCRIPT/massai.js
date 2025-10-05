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





// Système de traduction multilingue pour les Parures Massaï
const massaiTranslations = {
    fr: {
        oeuvre_title: "Parures Massaï",
        image_caption: "Ornements traditionnels, Kenya/Tanzanie",
        audio_title: "Description Audio",
        audio_unsupported: "Votre navigateur ne supporte pas l'élément audio.",
        audio_play: "Lecture",
        audio_pause: "Pause",
        qr_title: "En savoir plus",
        qr_description: "Scannez pour voir la video",
        description_title: "Description Culturelle",
        description_paragraph1: "Les parures massaï sont des ornements corporels traditionnels, composés principalement de bijoux en perles de verre colorées et de vêtements en tissu rouge vif appelés 'shukas'. Ces parures sont utilisées pour exprimer le statut social, l'âge, l'appartenance clanique, et même la valeur de l'individu.",
        description_paragraph2: "La couleur rouge, symbolisant l'ocre et le sang, est omniprésente. Les colliers, bracelets et autres ornements sont finement confectionnés par les femmes, souvent avec des perles bleues, noires, blanches et multicolores.",
        details_title: "Composition et Matériaux",
        detail_material1: "Perles de verre colorées:",
        detail_material1_value: "Élément principal des bijoux massaï, autrefois introduites par les échanges, proviennent des pays européens, notamment de la République tchèque.",
        detail_material2: "Fil de fer:",
        detail_material2_value: "Utilisé pour enfiler les perles, formant les colliers et bracelets.",
        detail_material3: "Tissu rouge:",
        detail_material3_value: "La shuka est un drapé de tissu rouge vif porté par les Massaï, symbolisant leur culture et leurs valeurs."
    },
    en: {
        oeuvre_title: "Maasai Adornments",
        image_caption: "Traditional ornaments, Kenya/Tanzania",
        audio_title: "Audio Description",
        audio_unsupported: "Your browser does not support the audio element.",
        audio_play: "Play",
        audio_pause: "Pause",
        qr_title: "Learn More",
        qr_description: "Scan to see the video",
        description_title: "Cultural Description",
        description_paragraph1: "Maasai adornments are traditional body ornaments, mainly composed of colorful glass bead jewelry and bright red fabric garments called 'shukas'. These adornments are used to express social status, age, clan affiliation, and even the individual's value.",
        description_paragraph2: "The color red, symbolizing ochre and blood, is omnipresent. Necklaces, bracelets and other ornaments are finely crafted by women, often with blue, black, white and multicolored beads.",
        details_title: "Composition and Materials",
        detail_material1: "Colored glass beads:",
        detail_material1_value: "Main element of Maasai jewelry, formerly introduced through trade, come from European countries, particularly the Czech Republic.",
        detail_material2: "Wire:",
        detail_material2_value: "Used to string beads, forming necklaces and bracelets.",
        detail_material3: "Red fabric:",
        detail_material3_value: "The shuka is a drape of bright red fabric worn by the Maasai, symbolizing their culture and values."
    },
    ar: {
        oeuvre_title: "حلي الماساي",
        image_caption: "زينات تقليدية، كينيا/تنزانيا",
        audio_title: "وصف صوتي",
        audio_unsupported: "متصفحك لا يدعم عنصر الصوت.",
        audio_play: "تشغيل",
        audio_pause: "إيقاف",
        qr_title: "لمعرفة المزيد",
        qr_description: "امسح ضوئيًا لرؤية الفيديو",
        description_title: "الوصف الثقافي",
        description_paragraph1: "حلي الماساي هي زينات تقليدية للجسم، تتكون principalmente من مجوهرات خرز زجاجي ملون وملابس قماش حمراء زاهية تسمى 'شوكا'. تستخدم هذه الحلي للتعبير عن المكانة الاجتماعية، العمر، الانتماء القبلي، وحتى قيمة الفرد.",
        description_paragraph2: "اللون الأحمر، الذي يرمز إلى الأُخر والدم، موجود في كل مكان. يتم صنع القلائد والأساور والحلي الأخرى بدقة من قبل النساء، غالبًا بخرز أزرق، أسود، أبيض ومتعدد الألوان.",
        details_title: "التركيب والمواد",
        detail_material1: "خرز زجاجي ملون:",
        detail_material1_value: "العنصر الرئيسي في مجوهرات الماساي، تم إدخالها سابقًا عبر التجارة، تأتي من الدول الأوروبية، particularly جمهورية التشيك.",
        detail_material2: "سلك:",
        detail_material2_value: "يستخدم لخياطة الخرز، مشكلاً القلائد والأساور.",
        detail_material3: "قماش أحمر:",
        detail_material3_value: "الشوكا هي قطعة قماش حمراء زاهية يرتديها شعب الماساي، ترمز إلى ثقافتهم وقيمهم."
    }
};

// Gestionnaire de langue
class LanguageManager {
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
        if (savedLang && massaiTranslations[savedLang]) {
            this.currentLang = savedLang;
        }
    }
    
    setupLanguageSelector() {
        // Intégration avec le sélecteur de langue existant
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.value = this.currentLang;
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        }
        
        // Créer un sélecteur de langue local si aucun n'existe
        this.createLocalLanguageSelector();
    }
    
    createLocalLanguageSelector() {
        const existingSelector = document.getElementById('languageSelect');
        if (!existingSelector) {
            const selector = document.createElement('select');
            selector.id = 'languageSelect';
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
            
            // Ajouter le sélecteur en haut de la page
            document.body.insertBefore(selector, document.body.firstChild);
        }
    }
    
    changeLanguage(lang) {
        if (massaiTranslations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('preferredLanguage', lang);
            this.updateContent();
            this.updateTextDirection(lang);
        }
    }
    
    updateContent() {
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (massaiTranslations[this.currentLang][key]) {
                element.textContent = massaiTranslations[this.currentLang][key];
            }
        });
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
}

// Gestionnaire audio
class AudioManager {
    constructor() {
        this.audioPlayer = document.querySelector('.audio-player');
        this.playBtn = document.querySelector('.audio-btn.play');
        this.pauseBtn = document.querySelector('.audio-btn.pause');
        this.init();
    }
    
    init() {
        if (this.playBtn && this.pauseBtn) {
            this.playBtn.addEventListener('click', () => this.play());
            this.pauseBtn.addEventListener('click', () => this.pause());
        }
    }
    
    play() {
        if (this.audioPlayer) {
            this.audioPlayer.play();
        }
    }
    
    pause() {
        if (this.audioPlayer) {
            this.audioPlayer.pause();
        }
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    const languageManager = new LanguageManager();
    const audioManager = new AudioManager();
    
    // Animation des éléments au défilement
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

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', function() {
    const banner = document.querySelector('.oeuvre-banner');
    if (window.innerWidth <= 968) {
        banner.classList.add('mobile-view');
    } else {
        banner.classList.remove('mobile-view');
    }
});