const themeBtn = document.getElementById("theme");
const langBtn = document.getElementById("lang");

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = '🌙';
}
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains('dark');
  themeBtn.textContent = isDark ? "🌙" : "☀";
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

const translations = {
  ar: {
    devTitle: "المطور :",
    name: "محمد ابراهيم محمد حنفي",
    nickTitle: "اللقب :",
    nickname: "سولدر ابراهيم",
    desc: "مؤسس منصة تعليمية لتعلم أساسيات البرمجة وتعلم لغات البرمجة والدول الأخرى",
    goalTitle: "الهدف :",
    goalText: "تعلم اهم لغات في برمجة ولغة الدول لاخري .. منصة عبارة عن فيديوهات من يوتيوب تم تجمعيها من افضل خبراء في برمجة كل فيديو عبارة عن ساعه لاكثر من ساعه لتعلم برمجة ولغة دول الاخرى",
    quote: "خطوة كل يوم = مبرمج محترف غداً",
    contactText: "تكلم معي"
  },
  en: {
    devTitle: "Developer:",
    name: "Mohamed Ibrahim Mohamed Hanafy",
    nickTitle: "Nickname:",
    nickname: "Soldr Ibrahim",
    desc: "Founder of an educational platform for learning programming basics and world languages.",
    goalTitle: "Goal:",
    goalText: "Learn the most important programming and world languages. The platform contains YouTube videos collected from top programming experts, each video lasting from one hour or more.",
    quote: "One step every day = A professional programmer tomorrow.",
    contactText: "Call me 👇"
  }
};

let currentLang = localStorage.getItem('lang') || 'ar';
setLang(currentLang);

langBtn.addEventListener("click", () => {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('lang', currentLang);
  setLang(currentLang);
});

function setLang(lang) {
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  for (let key in t) {
    document.getElementById(key).textContent = t[key];
  }
}