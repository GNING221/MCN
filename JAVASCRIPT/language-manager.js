



// Translations for the artwork section
const artworkTranslations = {
    fr: {
        oeuvre_title: "Masque Ciwara",
        image_caption: "Masque Cimier Ciwara, Bamana, Mali",
        audio_title: "Description Audio",
        audio_unsupported: "Votre navigateur ne supporte pas l'élément audio.",
        audio_duration: "Durée : 1:14",
        qr_title: "En savoir plus",
        qr_description: "Scannez pour voir la video",
        description_title: "Description de l'Œuvre",
        description_paragraph1: "Le masque Ciwara, ou encore Tyi wara, de son nom complet Tyi wara kun est un masque-cimier rituel en forme d'antilope-cheval que l'on rencontre dans la culture Bambara. C'est l'une des pièces les plus connues de l'art africain. Le ciwara récompense, en milieu bambara, les plus grands travailleurs dans tous les domaines de la vie active.",
        description_paragraph2: "Ce masque-cimier est utilisé lors des rites de la société ciwara, l'une des six institutions secrètes qui organisent la société bambara. Il est fixé sur la tête des danseurs, appartenant tous à la société ciwara, grâce à un bonnet en vannerie. Les danses de la société ciwara sont liées aux rites agraires et donc à l'idée de fertilité, de fécondité, d'ensemencement.",
        description_paragraph3: "Lors de ces cérémonies rituelles, le masque devenait l'attribut d'un danseur costumé qui lui donnait vie et parole. Au travers du mouvement, et du porteur plus particulièrement, le masque trouve son sens. Les ciwaras dansaient généralement en couple."
    },
    en: {
        oeuvre_title: "Ciwara Mask",
        image_caption: "Ciwara Headdress Mask, Bamana, Mali",
        audio_title: "Audio Description",
        audio_unsupported: "Your browser does not support the audio element.",
        audio_duration: "Duration: 1:14",
        qr_title: "Learn More",
        qr_description: "Scan to see the video",
        description_title: "Artwork Description",
        description_paragraph1: "The Ciwara mask, also called Tyi wara, with its full name Tyi wara kun, is a ritual crest mask in the shape of an antelope-horse found in Bambara culture. It is one of the most well-known pieces of African art. In Bambara society, the ciwara rewards the hardest workers in all areas of active life.",
        description_paragraph2: "This crest mask is used during the rituals of the ciwara society, one of the six secret institutions that organize Bambara society. It is fixed on the heads of dancers, all belonging to the ciwara society, by means of a basketry cap. The dances of the ciwara society are linked to agrarian rites and thus to the idea of fertility, fecundity, and sowing.",
        description_paragraph3: "During these ritual ceremonies, the mask became the attribute of a costumed dancer who gave it life and speech. Through movement, and particularly through the wearer, the mask finds its meaning. The ciwaras usually danced in pairs."
    },
    ar: {
        oeuvre_title: "قناع سيوارا",
        image_caption: "قناع سيوارا، بامانا، مالي",
        audio_title: "وصف صوتي",
        audio_unsupported: "متصفحك لا يدعم عنصر الصوت.",
        audio_duration: "المدة: ٢:٤٥",
        qr_title: "لمعرفة المزيد",
        qr_description: "امسح ضوئيًا لرؤية الفيديو",
        description_title: "وصف العمل الفني",
        description_paragraph1: "قناع سيوارا، أو تيي وارا، باسمه الكامل تيي وارا كون، هو قناع طقوسي على شكل ظبي-حصان يوجد في ثقافة البامبارا. إنها واحدة من أشهر قطع الفن الأفريقي. يكافئ السيوارا في مجتمع البامبارا أعظم العمال في جميع مجالات الحياة النشطة.",
        description_paragraph2: "يستخدم هذا القناع خلال طقوس جمعية سيوارا، إحدى المؤسسات السرية الست التي تنظم مجتمع البامبارا. يتم تثبيته على رؤوس الراقصين، الذين ينتمون جميعاً إلى جمعية سيوارا، بواسطة طاقيم من السلال. ترتبط رقصات جمعية سيوارا بالطقوس الزراعية وبالتالي بفكرة الخصوبة والإنجاب والبذر.",
        description_paragraph3: "خلال هذه الطقوس الاحتفالية، أصبح القناع سمة لراقٍ متنكر يمنحه الحياة والكلام. من خلال الحركة، وبالخصوص من خلال حامله، يجد القناع معناه. عادة ما كان راقصو السيوارا يرقصون في أزواج."
    }
};

// Function to update content based on selected language
function updateArtworkContent(langData) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (langData[key]) {
            element.textContent = langData[key];
        }
    });
}

// Function to set language preference
function setLanguagePreference(lang) {
    localStorage.setItem('language', lang);
}

// Function to change language
function changeArtworkLanguage(lang) {
    setLanguagePreference(lang);
    const langData = artworkTranslations[lang];
    updateArtworkContent(langData);
    
    // Update direction for Arabic
    if (lang === 'ar') {
        document.body.setAttribute('dir', 'rtl');
    } else {
        document.body.setAttribute('dir', 'ltr');
    }
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    const userPreferredLanguage = localStorage.getItem('language') || 'fr';
    changeArtworkLanguage(userPreferredLanguage);
});