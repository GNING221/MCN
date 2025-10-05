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



// Système de traduction multilingue pour la Statue Royale Kuba
const kubaTranslations = {
    fr: {
        oeuvre_title: "Statue Royale Kuba",
        image_caption: "Sculpture Royale, Royaume Kuba, RDC",
        audio_title: "Description Audio",
        audio_unsupported: "Votre navigateur ne supporte pas l'élément audio.",
        audio_play: "Lecture",
        audio_pause: "Pause",
        qr_title: "En savoir plus",
        qr_description: "Scannez pour voir la video",
        description_title: "Description Historique",
        description_paragraph1: "Le Royaume Kuba, ou la confédération Kuba, est une entité étatique et politique, regroupant près de 20 peuples bantous. Il se forme au XVIIe siècle comme une fédération qui se développe à partir de différents États bantous. Le royaume se situe en république démocratique du Congo, dans la province du Kasaï. La capitale est Mushenge.",
        description_paragraph2: "Il développe une organisation politique stable, une riche production artistique et un commerce actif jusqu'à son intégration dans l'État colonial du Congo à la fin du XIXe siècle. Reconnu sous la domination belge puis maintenu après l'indépendance congolaise, il perd progressivement son autonomie politique mais demeure une référence culturelle et historique pour les Bakuba.",
        description_paragraph3: "Le royaume Kuba s'étend dans une zone tropicale dense et forestière, encadrée par les rivières Luluwa, Kasaï et Sankuru. La région est majoritairement peuplée par les Bakuba et parlent le bushong, mais d'autres langues sont également présentes, notamment parmi les groupes twa.",
        // details_title: "Caractéristiques de l'Œuvre",
        // detail_origin: "Origine:",
        // detail_origin_value: "Royaume Kuba, RDC",
        // detail_period: "Période:",
        // detail_period_value: "XVIIe-XIXe siècle",
        // detail_material: "Matériau:",
        // detail_material_value: "Bois sculpté",
        // detail_style: "Style:",
        // detail_style_value: "Art royal Kuba"
    },
    en: {
        oeuvre_title: "Royal Kuba Statue",
        image_caption: "Royal Sculpture, Kuba Kingdom, DRC",
        audio_title: "Audio Description",
        audio_unsupported: "Your browser does not support the audio element.",
        audio_play: "Play",
        audio_pause: "Pause",
        qr_title: "Learn More",
        qr_description: "Scan to see the video",
        description_title: "Historical Description",
        description_paragraph1: "The Kuba Kingdom, or the Kuba Confederation, is a state and political entity bringing together nearly 20 Bantu peoples. It formed in the 17th century as a federation that developed from different Bantu states. The kingdom is located in the Democratic Republic of Congo, in the Kasai province. The capital is Mushenge.",
        description_paragraph2: "It developed a stable political organization, rich artistic production and active trade until its integration into the colonial state of Congo at the end of the 19th century. Recognized under Belgian domination then maintained after Congolese independence, it gradually lost its political autonomy but remains a cultural and historical reference for the Bakuba people.",
        description_paragraph3: "The Kuba kingdom extends in a dense tropical forest area, framed by the Luluwa, Kasai and Sankuru rivers. The region is mainly populated by the Bakuba who speak Bushong, but other languages are also present, particularly among the Twa groups.",
        // details_title: "Artwork Characteristics",
        // detail_origin: "Origin:",
        // detail_origin_value: "Kuba Kingdom, DRC",
        // detail_period: "Period:",
        // detail_period_value: "17th-19th century",
        // detail_material: "Material:",
        // detail_material_value: "Carved wood",
        // detail_style: "Style:",
        // detail_style_value: "Royal Kuba art"
    },
    ar: {
        oeuvre_title: "تمثال كوبا الملكي",
        image_caption: "منحوتة ملكية، مملكة كوبا، جمهورية الكونغو الديمقراطية",
        audio_title: "وصف صوتي",
        audio_unsupported: "متصفحك لا يدعم عنصر الصوت.",
        audio_play: "تشغيل",
        audio_pause: "إيقاف",
        qr_title: "لمعرفة المزيد",
        qr_description: "امسح ضوئيًا لرؤية الفيديو",
        description_title: "الوصف التاريخي",
        description_paragraph1: "مملكة كوبا، أو كونفدرالية كوبا، هي كيان دولة وسياسي يضم ما يقرب من 20 شعبًا من شعب البانتو. تشكلت في القرن السابع عشر كاتحاد تطور من دول البانتو المختلفة. تقع المملكة في جمهورية الكونغو الديمقراطية، في مقاطعة كاساي. العاصمة هي موشينجي.",
        description_paragraph2: "طورت تنظيماً سياسياً مستقراً، وإنتاجاً فنياً غنياً وتجارة نشطة حتى دمجها في دولة الكونغو الاستعمارية في نهاية القرن التاسع عشر. تم الاعتراف بها تحت السيطرة البلجيكية ثم الحفاظ عليها بعد استقلال الكونغو، وفقدت تدريجياً استقلاليتها السياسية ولكنها تظل مرجعاً ثقافياً وتاريخياً لشعب الباكوبا.",
        description_paragraph3: "تمتد مملكة كوبا في منطقة غابات استوائية كثيفة، محاطة بأنهار لولوا، كاساي وسانكورو. المنطقة مأهولة بشكل رئيسي بشعب الباكوبا ويتحدثون لغة البوشونغ، ولكن هناك لغات أخرى موجودة أيضاً، خاصة بين مجموعات التوا.",
        // details_title: "خصائص العمل الفني",
        // detail_origin: "الأصل:",
        // detail_origin_value: "مملكة كوبا، جمهورية الكونغو الديمقراطية",
        // detail_period: "الفترة:",
        // detail_period_value: "القرن 17-19",
        // detail_material: "المادة:",
        // detail_material_value: "خشب منحوت",
        // detail_style: "النمط:",
        // detail_style_value: "فن كوبا الملكي"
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
        if (savedLang && kubaTranslations[savedLang]) {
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
    }
    
    changeLanguage(lang) {
        if (kubaTranslations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('preferredLanguage', lang);
            this.updateContent();
            this.updateTextDirection(lang);
        }
    }
    
    updateContent() {
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (kubaTranslations[this.currentLang][key]) {
                element.textContent = kubaTranslations[this.currentLang][key];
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
    // Réinitialiser les animations si nécessaire
    const banner = document.querySelector('.oeuvre-banner');
    if (window.innerWidth <= 968) {
        banner.classList.add('mobile-view');
    } else {
        banner.classList.remove('mobile-view');
    }
});