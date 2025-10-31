
    const themeBtn = document.getElementById("theme");
    
    if(localStorage.getItem('theme') === 'dark'){
        document.body.classList.add('dark');
        themeBtn.textContent = '🌙';
    }

    themeBtn.addEventListener("click", function(){
        document.body.classList.toggle("dark");

        const isDark = document.body.classList.contains('dark');
        this.textContent = isDark ? "🌙" : "☀";

        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

  const langBtn = document.getElementById("lang");
const langMenu = document.getElementById("langMenu");

document.getElementById("beginner-btn").addEventListener("click", function() {
  window.location.href = "beginner-courses.html";
});

document.getElementById("intermediate-btn").addEventListener("click", function() {
  window.location.href = "intermediate-courses.html";
});

document.getElementById("advanced-btn").addEventListener("click", function() {
  window.location.href = "python-courses.html";
});

document.getElementById("developer-btn").addEventListener("click", function() {
  window.location.href = "develper_soldr.html";
});

const appBtn = document.querySelectorAll(".course-card button")[3];
const aiBtn = document.querySelectorAll(".course-card button")[4];
const gameBtn = document.querySelectorAll(".course-card button")[5];

appBtn.addEventListener("click", function() {
  window.location.href = "language-courses.html";
});

aiBtn.addEventListener("click", function() {
  window.location.href = "web-project.html";
});

gameBtn.addEventListener("click", function() {
  window.location.href = "game.html";
});
langBtn.addEventListener("click", () => {
  langMenu.classList.toggle("hidden");
});

const translations = {
  ar: {
    title: "الاساسيات لتعليم البرمجة",
    subtitle: "خطوة كل يوم = مبرمج محترف بكرة",
    beginnerTitle: "تصميم الويب سايت",
    beginnerDesc: "أساسيات HTML / CSS / JS خطوة بخطوة.",
    beginnerBtn: "اتعلم الآن",
    intermediateTitle: "تصميم ابلكشين",
    intermediateDesc: "أساسيات FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "اتعلم الآن",
    advancedTitle: "لغات البرمجة",
    advancedDesc: "C++ / PHP / C# / PYTHON",
    advancedBtn: "اتعلم الآن",
    appTitle: "تعليم اللغات",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "اتعلم الان",
    aiTitle: "بناء مشاريع",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "اتعلم الان",
    gameTitle: "ذكاء اصطناعي",
    gameDesc: "خبيرك الرقمي الشخصي",
    gameBtn: "تكلم معي",
    direction: "rtl",
  },

  en: {
    title: "Programming Learning Platform",
    subtitle: "One step a day = Professional Developer tomorrow",
    beginnerTitle: "Website Design",
    beginnerDesc: "Learn HTML / CSS / JS",
    beginnerBtn: "Learn Now",
    intermediateTitle: "Application Design",
    intermediateDesc: "Basics of FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Learn Now",
    advancedTitle: "Programming Languages",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Learn Now",
    appTitle: "Language Teaching",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Learn Now",
    aiTitle: "Building Website Projects",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Learn Now",
    gameTitle: "Artificial Intelligence",
    gameDesc: "Your personal digital expert",
    gameBtn: "Talk to Me",
    direction: "ltr",
  },

  fr: {
    title: "Plateforme d'apprentissage de la programmation",
    subtitle: "Un pas par jour = Développeur pro demain",
    beginnerTitle: "Conception de site Web",
    beginnerDesc: "Apprenez HTML / CSS / JS étape par étape.",
    beginnerBtn: "Apprends maintenant",
    intermediateTitle: "Conception d'application",
    intermediateDesc: "Bases de FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Apprends maintenant",
    advancedTitle: "Langages de programmation",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Apprends maintenant",
    appTitle: "Enseignement des langues",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Commencer maintenant",
    aiTitle: "Construction de Sites Web",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Apprends maintenant",
    gameTitle: "Intelligence Artificielle",
    gameDesc: "Votre expert numérique personnel",
    gameBtn: "Parlez-moi",
    direction: "ltr",
  },

  pt: {
    title: "Plataforma de Aprendizagem de Programação",
    subtitle: "Um passo por dia = Desenvolvedor profissional amanhã",
    beginnerTitle: "Design de Site",
    beginnerDesc: "Aprenda HTML / CSS / JS passo a passo.",
    beginnerBtn: "Aprenda Agora",
    intermediateTitle: "Design de Aplicações",
    intermediateDesc: "Noções básicas de FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Aprenda Agora",
    advancedTitle: "Linguagens de Programação",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Aprenda Agora",
    appTitle: "Ensino de Idiomas",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Comece Agora",
    aiTitle: "Criação de Projetos Web",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Aprenda Agora",
    gameTitle: "Inteligência Artificial",
    gameDesc: "Seu especialista digital pessoal",
    gameBtn: "Fale comigo",
    direction: "ltr",
  },

  de: {
    title: "Programmier-Lernplattform",
    subtitle: "Ein Schritt pro Tag = Professioneller Entwickler morgen",
    beginnerTitle: "Webseitendesign",
    beginnerDesc: "Lerne HTML / CSS / JS Schritt für Schritt.",
    beginnerBtn: "Jetzt lernen",
    intermediateTitle: "App-Design",
    intermediateDesc: "Grundlagen von FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Jetzt lernen",
    advancedTitle: "Programmiersprachen",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Jetzt lernen",
    appTitle: "Sprachunterricht",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Jetzt starten",
    aiTitle: "Webprojekte Erstellen",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Jetzt lernen",
    gameTitle: "Künstliche Intelligenz",
    gameDesc: "Ihr persönlicher digitaler Experte",
    gameBtn: "Sprich mit mir",
    direction: "ltr",
  },

  ru: {
    title: "Платформа для изучения программирования",
    subtitle: "Шаг в день = Профессиональный разработчик завтра",
    beginnerTitle: "Дизайн веб-сайта",
    beginnerDesc: "Изучите HTML / CSS / JS шаг за шагом.",
    beginnerBtn: "Учись сейчас",
    intermediateTitle: "Дизайн приложений",
    intermediateDesc: "Основы FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Учись сейчас",
    advancedTitle: "Языки программирования",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Учись сейчас",
    appTitle: "Изучение языков",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Начать сейчас",
    aiTitle: "Создание веб-проектов",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Учись сейчас",
    gameTitle: "Искусственный интеллект",
    gameDesc: "Ваш персональный цифровой эксперт",
    gameBtn: "Поговори со мной",
    direction: "ltr",
  },

  "zh-tw": {
    title: "程式設計學習平台",
    subtitle: "每天一步 = 明天成為專業開發人員",
    beginnerTitle: "網站設計",
    beginnerDesc: "逐步學習 HTML / CSS / JS。",
    beginnerBtn: "立即學習",
    intermediateTitle: "應用程式設計",
    intermediateDesc: "FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS 基礎知識",
    intermediateBtn: "立即學習",
    advancedTitle: "程式語言",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "立即學習",
    appTitle: "語言教學",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "立即開始",
    aiTitle: "網站專案建構",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "立即學習",
    gameTitle: "人工智慧",
    gameDesc: "您的個人數位專家",
    gameBtn: "與我交談",
    direction: "ltr",
  },

  ko: {
    title: "프로그래밍 학습 플랫폼",
    subtitle: "하루 한 걸음 = 내일의 전문 개발자",
    beginnerTitle: "웹사이트 디자인",
    beginnerDesc: "HTML / CSS / JS를 단계별로 배우세요.",
    beginnerBtn: "지금 배우기",
    intermediateTitle: "앱 디자인",
    intermediateDesc: "FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS 기초",
    intermediateBtn: "지금 배우기",
    advancedTitle: "프로그래밍 언어",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "지금 배우기",
    appTitle: "언어 교육",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "지금 시작",
    aiTitle: "웹사이트 프로젝트 구축",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "지금 배우기",
    gameTitle: "인공지능",
    gameDesc: "개인 디지털 전문가",
    gameBtn: "나와 대화하기",
    direction: "ltr",
  },

  hi: {
    title: "प्रोग्रामिंग लर्निंग प्लेटफॉर्म",
    subtitle: "एक कदम रोज़ = कल के पेशेवर डेवलपर",
    beginnerTitle: "वेबसाइट डिजाइन",
    beginnerDesc: "एचटीएमएल / सीएसएस / जेएस चरण दर चरण सीखें।",
    beginnerBtn: "अभी सीखो",
    intermediateTitle: "एप्लिकेशन डिज़ाइन",
    intermediateDesc: "FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS की मूल बातें",
    intermediateBtn: "अभी सीखो",
    advancedTitle: "प्रोग्रामिंग भाषाएँ",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "अभी सीखो",
    appTitle: "भाषा शिक्षण",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "अभी शुरू करें",
    aiTitle: "वेबसाइट प्रोजेक्ट्स निर्माण",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "अभी सीखो",
    gameTitle: "कृत्रिम बुद्धिमत्ता",
    gameDesc: "आपके व्यक्तिगत डिजिटल विशेषज्ञ",
    gameBtn: "मुझसे बात करें",
    direction: "ltr",
  },

  ur: {
    title: "پروگرامنگ سیکھنے کا پلیٹ فارم",
    subtitle: "روزانہ ایک قدم = کل کے پیشہ ور ڈویلپر",
    beginnerTitle: "ویب سائٹ ڈیزائن",
    beginnerDesc: "ایچ ٹی ایم ایل / سی ایس ایس / جے ایس مرحلہ وار سیکھیں۔",
    beginnerBtn: "اب سیکھیں",
    intermediateTitle: "ایپلیکیشن ڈیزائن",
    intermediateDesc: "FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS کی بنیادیں",
    intermediateBtn: "اب سیکھیں",
    advancedTitle: "پروگرامنگ کی زبانیں",
    advancedDesc: "C++ / PHP / C# / PYTHON",
    advancedBtn: "اب سیکھیں",
    appTitle: "زبان کی تعلیم",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "اب شروع کریں",
    aiTitle: "ویب سائٹ پروجیکٹس کی تعمیر",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "اب سیکھیں",
    gameTitle: "مصنوعی ذہانت",
    gameDesc: "آپ کے ذاتی ڈیجیٹل ماہر",
    gameBtn: "مجھ سے بات کریں",
    direction: "rtl",
  },

  tr: {
    title: "Programlama Öğrenme Platformu",
    subtitle: "Günde bir adım = Yarının Profesyonel Geliştiricisi",
    beginnerTitle: "Web Sitesi Tasarımı",
    beginnerDesc: "HTML / CSS / JS'yi adım adım öğrenin.",
    beginnerBtn: "Şimdi Öğren",
    intermediateTitle: "Uygulama Tasarımı",
    intermediateDesc: "FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS Temelleri",
    intermediateBtn: "Şimdi Öğren",
    advancedTitle: "Programlama Dilleri",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Şimdi Öğren",
    appTitle: "Dil Eğitimi",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Hemen Başla",
    aiTitle: "Web Sitesi Projeleri Oluşturma",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Şimdi Öğren",
    gameTitle: "Yapay Zeka",
    gameDesc: "Kişisel dijital uzmanınız",
    gameBtn: "Benimle Konuş",
    direction: "ltr",
  },

  el: {
    title: "Πλατφόρμα Εκμάθησης Προγραμματισμού",
    subtitle: "Ένα βήμα την ημέρα = Επαγγελματίας Προγραμματιστής αύριο",
    beginnerTitle: "Σχεδίαση Ιστοσελίδας",
    beginnerDesc: "Μάθετε HTML / CSS / JS βήμα προς βήμα.",
    beginnerBtn: "Μάθε τώρα",
    intermediateTitle: "Σχεδίαση Εφαρμογής",
    intermediateDesc: "Βασικά FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Μάθε τώρα",
    advancedTitle: "Γλώσσες προγραμματισμού",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Μάθε τώρα",
    appTitle: "Διδασκαλία Γλωσσών",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Ξεκίνα τώρα",
    aiTitle: "Κατασκευή Ιστοσελίδων",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Μάθε τώρα",
    gameTitle: "Τεχνητή Νοημοσύνη",
    gameDesc: "Ο προσωπικός σας ψηφιακός εμπειρογνώμονας",
    gameBtn: "Μίλησέ μου",
    direction: "ltr",
  },

  nl: {
    title: "Programmeer Leerplatform",
    subtitle: "Eén stap per dag = Professionele Ontwikkelaar morgen",
    beginnerTitle: "Websiteontwerp",
    beginnerDesc: "Leer HTML / CSS / JS stap voor stap.",
    beginnerBtn: "Leer Nu",
    intermediateTitle: "Applicatieontwerp",
    intermediateDesc: "Basis van FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Leer Nu",
    advancedTitle: "Programmeertalen",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Leer Nu",
    appTitle: "Taalonderwijs",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Begin Nu",
    aiTitle: "Websiteprojecten Bouwen",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Leer Nu",
    gameTitle: "Kunstmatige Intelligentie",
    gameDesc: "Uw persoonlijke digitale expert",
    gameBtn: "Praat met mij",
    direction: "ltr",
  },

  id: {
    title: "Platform Pembelajaran Pemrograman",
    subtitle: "Satu langkah sehari = Pengembang Profesional besok",
    beginnerTitle: "Desain Situs Web",
    beginnerDesc: "Pelajari HTML / CSS / JS langkah demi langkah.",
    beginnerBtn: "Belajar Sekarang",
    intermediateTitle: "Desain Aplikasi",
    intermediateDesc: "Dasar FRONT-END / BACK-END / DATABASE / APLS / DEVOPS / DEPLOYMENT / OPTIONAL EXTRAS",
    intermediateBtn: "Belajar Sekarang",
    advancedTitle: "Bahasa Pemrograman",
    advancedDesc: "C++ / PHP / PYTHON / C#",
    advancedBtn: "Belajar Sekarang",
    appTitle: "Pengajaran Bahasa",
    appDesc: "ENGLISH / FRENCH / ITALIAN / GERMAN",
    appBtn: "Mulai Sekarang",
    aiTitle: "Membangun Proyek Situs Web",
    aiDesc: "PYTHON / JAVA / HTML & CSS & JS",
    aiBtn: "Belajar Sekarang",
    gameTitle: "Kecerdasan Buatan",
    gameDesc: "Ahli digital pribadi Anda",
    gameBtn: "Bicaralah dengan saya",
    direction: "ltr",
  },
};


function getTranslation(lang, key) {
  return translations[lang] ? translations[lang][key] : 'Translation Missing';
}

function getDirection(lang) {
  return translations[lang] ? translations[lang].direction : 'ltr';
}



function applyTranslation(lang) {
    const t = translations[lang];
    if (!t) return;

    document.getElementById("title").textContent = t.title;
    document.getElementById("subtitle").textContent = t.subtitle;
    document.getElementById("beginner-title").textContent = t.beginnerTitle;
    document.getElementById("beginner-desc").textContent = t.beginnerDesc;
    document.getElementById("beginner-btn").textContent = t.beginnerBtn;
    document.getElementById("intermediate-title").textContent = t.intermediateTitle;
    document.getElementById("intermediate-desc").textContent = t.intermediateDesc;
    document.getElementById("intermediate-btn").textContent = t.intermediateBtn;
    document.getElementById("advanced-title").textContent = t.advancedTitle;
    document.getElementById("advanced-desc").textContent = t.advancedDesc;
    document.getElementById("advanced-btn").textContent = t.advancedBtn;

    document.querySelectorAll(".course-card")[3].querySelector("h3").textContent = t.appTitle;
    document.querySelectorAll(".course-card")[3].querySelector("p").textContent = t.appDesc;
    document.querySelectorAll(".course-card")[3].querySelector("button").textContent = t.appBtn;

    document.querySelectorAll(".course-card")[4].querySelector("h3").textContent = t.aiTitle;
    document.querySelectorAll(".course-card")[4].querySelector("p").textContent = t.aiDesc;
    document.querySelectorAll(".course-card")[4].querySelector("button").textContent = t.aiBtn;

    document.querySelectorAll(".course-card")[5].querySelector("h3").textContent = t.gameTitle;
    document.querySelectorAll(".course-card")[5].querySelector("p").textContent = t.gameDesc;
    document.querySelectorAll(".course-card")[5].querySelector("button").textContent = t.gameBtn;

    document.documentElement.setAttribute('dir', t.direction);
    document.documentElement.setAttribute('lang', lang);
    langMenu.classList.add("hidden");
    localStorage.setItem('lang', lang);
}

document.querySelectorAll(".lang-menu button").forEach(btn => {
    btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        applyTranslation(lang);
    });
});

const savedLang = localStorage.getItem('lang') || 'ar';
applyTranslation(savedLang);