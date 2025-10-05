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







const bogolanTranslations = {
    fr: {
        oeuvre_title: "Bogolan du Mali",
        image_caption: "Tissu traditionnel, Mali",
        audio_title: "Description Audio",
        audio_unsupported: "Votre navigateur ne supporte pas l'élément audio.",
        audio_play: "Lecture",
        audio_pause: "Pause",
        qr_title: "En savoir plus",
        qr_description: "Scannez pour voir la video",
        description_title: "Description Culturelle",
        description_paragraph1: "Le Bogolan du Mali est un tissu artisanal africain ancestral, un symbole d'identité culturelle, fait de coton tissé puis teint avec une boue fermentée et des décoctions végétales. Caractérisé par ses couleurs terreuses et ses motifs géométriques aux symboliques fortes, il était autrefois réservé à des usages rituels et vestimentaires. Aujourd'hui, il connaît un regain d'intérêt chez les créateurs de mode et est aussi utilisé pour la décoration.",
        details_title: "Fabrication et caractéristiques",
        detail_material1: "Tissu de base:",
        detail_material1_value: "Le bogolan est fabriqué à partir d'un tissu de coton blanc, filé et tissé à la main en bandes.",
        detail_material2: "Teinture:",
        detail_material2_value: "La teinture se fait avec une boue riche en oxyde de fer, qui lui donne ses couleurs naturelles et terreuses.",
        detail_material3: "Motifs:",
        detail_material3_value: "Les motifs sont appliqués avec des décoctions végétales ou par le biais de la boue, créant des dessins géométriques aux formes audacieuses.",
        detail_material4: "Symbolique:",
        detail_material4_value: "Chaque motif a une signification culturelle et symbolique, racontant des histoires ou des messages transmis au sein des communautés."
    },
    en: {
        oeuvre_title: "Bogolan from Mali",
        image_caption: "Traditional fabric, Mali",
        audio_title: "Audio Description",
        audio_unsupported: "Your browser does not support the audio element.",
        audio_play: "Play",
        audio_pause: "Pause",
        qr_title: "Learn More",
        qr_description: "Scan to see the video",
        description_title: "Cultural Description",
        description_paragraph1: "Bogolan from Mali is an ancestral African artisanal fabric, a symbol of cultural identity, made from woven cotton then dyed with fermented mud and plant decoctions. Characterized by its earthy colors and geometric patterns with strong symbolism, it was once reserved for ritual and clothing purposes. Today, it is experiencing renewed interest among fashion designers and is also used for decoration.",
        details_title: "Manufacturing and Characteristics",
        detail_material1: "Base fabric:",
        detail_material1_value: "Bogolan is made from white cotton fabric, spun and woven by hand into strips.",
        detail_material2: "Dyeing:",
        detail_material2_value: "The dyeing is done with mud rich in iron oxide, which gives it its natural, earthy colors.",
        detail_material3: "Patterns:",
        detail_material3_value: "Patterns are applied with plant decoctions or through mud, creating geometric designs with bold shapes.",
        detail_material4: "Symbolism:",
        detail_material4_value: "Each pattern has cultural and symbolic meaning, telling stories or messages transmitted within communities."
    },
    ar: {
        oeuvre_title: "بوجولان من مالي",
        image_caption: "نسيج تقليدي، مالي",
        audio_title: "وصف صوتي",
        audio_unsupported: "متصفحك لا يدعم عنصر الصوت.",
        audio_play: "تشغيل",
        audio_pause: "إيقاف",
        qr_title: "لمعرفة المزيد",
        qr_description: "امسح ضوئيًا لرؤية الفيديو",
        description_title: "الوصف الثقافي",
        description_paragraph1: "بوجولان من مالي هو نسيج أفريقي حرفي قديم، رمز للهوية الثقافية، مصنوع من القطن المنسوج ثم المصبوغ بالطين المخمر ومستخلصات النباتات. يتميز بألوانه الترابية ورسومه الهندسية ذات الرمزية القوية، كان في الماضي محجوزًا للاستخدامات الطقوسية والملابس. اليوم، يشهد اهتمامًا متجددًا بين مصممي الأزياء ويُستخدم أيضًا للديكور.",
        details_title: "التصنيع والخصائص",
        detail_material1: "النسيج الأساسي:",
        detail_material1_value: "يصنع البوجولان من نسيج قطني أبيض، يتم غزله ونسجه يدويًا على شكل شرائط.",
        detail_material2: "الصباغة:",
        detail_material2_value: "يتم الصباغة بالطين الغني بأكسيد الحديد، مما يمنحه ألوانه الطبيعية الترابية.",
        detail_material3: "النقوش:",
        detail_material3_value: "يتم تطبيق النقوش بمستخلصات النباتات أو عبر الطين، مما يخلق رسومًا هندسية بأشجار جريئة.",
        detail_material4: "الرمزية:",
        detail_material4_value: "كل نقش له معنى ثقافي ورمزي، يروي قصصًا أو رسائل تنتقل داخل المجتمعات."
    }
};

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
        if (savedLang && bogolanTranslations[savedLang]) {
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
            
            document.body.insertBefore(selector, document.body.firstChild);
        }
    }
    
    changeLanguage(lang) {
        if (bogolanTranslations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('preferredLanguage', lang);
            this.updateContent();
            this.updateTextDirection(lang);
        }
    }
    
    updateContent() {
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (bogolanTranslations[this.currentLang][key]) {
                element.textContent = bogolanTranslations[this.currentLang][key];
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

document.addEventListener('DOMContentLoaded', function() {
    const languageManager = new LanguageManager();
    const audioManager = new AudioManager();
    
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
    
    const animatedElements = document.querySelectorAll('.oeuvre-img, .audio-section, .qr-section, .oeuvre-description');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});