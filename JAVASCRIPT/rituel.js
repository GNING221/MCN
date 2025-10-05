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





// Système de traduction multilingue pour le Tambour Rituel
const tambourTranslations = {
    fr: {
        oeuvre_title: "Tambour Rituel",
        image_caption: "Instrument sacré, traditions chamaniques",
        audio_title: "Description Audio",
        audio_unsupported: "Votre navigateur ne supporte pas l'élément audio.",
        audio_play: "Lecture",
        audio_pause: "Pause",
        qr_title: "En savoir plus",
        qr_description: "Scannez pour voir la video",
        description_title: "Description Sacrée",
        description_paragraph1: "Un tambour rituel est un instrument de percussion sacré, principalement utilisé dans les traditions chamaniques et spirituelles pour accompagner les cérémonies, les rituels, la guérison et la connexion avec le monde spirituel. Fabriqué traditionnellement avec des matériaux naturels comme le cuir animal tendu sur un cadre de bois, il symbolise le cercle de la vie et est souvent orné de motifs sacrés, servant de 'monture' au chamane pour voyager entre les mondes.",
        details_title: "Matériaux et Symbolisme",
        detail_material1: "Peau:",
        detail_material1_value: "Issue d'animaux comme le cerf, l'élan ou le bison, symbolisant le lien avec la Terre Mère et l'esprit de l'animal qui collabore avec le chamane.",
        detail_material2: "Cadre en bois:",
        detail_material2_value: "Généralement circulaire, représentant le soleil, la lune ou le cycle de la vie.",
        detail_material3: "Motifs:",
        detail_material3_value: "Des symboles comme des animaux totems, des esprits guides, le soleil, la lune ou les éléments peuvent être peints sur la peau pour renforcer le pouvoir sacré de l'instrument."
    },
    en: {
        oeuvre_title: "Ritual Drum",
        image_caption: "Sacred instrument, shamanic traditions",
        audio_title: "Audio Description",
        audio_unsupported: "Your browser does not support the audio element.",
        audio_play: "Play",
        audio_pause: "Pause",
        qr_title: "Learn More",
        qr_description: "Scan to see the video",
        description_title: "Sacred Description",
        description_paragraph1: "A ritual drum is a sacred percussion instrument, mainly used in shamanic and spiritual traditions to accompany ceremonies, rituals, healing, and connection with the spiritual world. Traditionally made with natural materials like animal leather stretched over a wooden frame, it symbolizes the circle of life and is often adorned with sacred patterns, serving as the shaman's 'mount' to travel between worlds.",
        details_title: "Materials and Symbolism",
        detail_material1: "Skin:",
        detail_material1_value: "From animals like deer, elk or bison, symbolizing the connection with Mother Earth and the spirit of the animal that collaborates with the shaman.",
        detail_material2: "Wooden frame:",
        detail_material2_value: "Generally circular, representing the sun, moon or cycle of life.",
        detail_material3: "Patterns:",
        detail_material3_value: "Symbols like totem animals, spirit guides, the sun, moon or elements can be painted on the skin to reinforce the sacred power of the instrument."
    },
    ar: {
        oeuvre_title: "طبل الطقوس",
        image_caption: "آلة مقدسة، تقاليد شامانية",
        audio_title: "وصف صوتي",
        audio_unsupported: "متصفحك لا يدعم عنصر الصوت.",
        audio_play: "تشغيل",
        audio_pause: "إيقاف",
        qr_title: "لمعرفة المزيد",
        qr_description: "امسح ضوئيًا لرؤية الفيديو",
        description_title: "وصف مقدس",
        description_paragraph1: "الطبل الطقسي هو آلة إيقاعية مقدسة، تُستخدم principalmente في التقاليد الشامانية والروبية لمرافقة الطقوس والاحتفالات والشفاء والاتصال بالعالم الروحي. يصنع تقليدياً من مواد طبيعية مثل جلد الحيوانات المشدود على إطار خشبي، يرمز إلى دائرة الحياة وغالباً ما يُزين بأنماط مقدسة، serving as the shaman's 'mount' to travel between worlds.",
        details_title: "المواد والرمزية",
        detail_material1: "الجلد:",
        detail_material1_value: "من حيوانات مثل الغزال، الأيل أو البيسون، ترمز إلى الاتصال بالأرض الأم وروح الحيوان الذي يتعاون مع الشامان.",
        detail_material2: "الإطار الخشبي:",
        detail_material2_value: "دائري generally، يمثل الشمس، القمر أو دورة الحياة.",
        detail_material3: "النقوش:",
        detail_material3_value: "يمكن رسم رموز مثل الحيوانات الطوطمية، الأرواح المرشدة، الشمس، القمر أو العناصر على الجلد لتعزيز القوة المقدسة للآلة."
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
        if (savedLang && tambourTranslations[savedLang]) {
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
        if (tambourTranslations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('preferredLanguage', lang);
            this.updateContent();
            this.updateTextDirection(lang);
        }
    }
    
    updateContent() {
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (tambourTranslations[this.currentLang][key]) {
                element.textContent = tambourTranslations[this.currentLang][key];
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