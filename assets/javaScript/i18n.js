

i18next.init({
    lng: "en",

    resources: {
        en: {
            translation: {

            //header
            name:"Dr. Mstafa Zalmi",
            home:"Home",
            biography:"Biography",
            books:"Books",
            contact:"Contact",
            login:"Login",
            signup:"Signup",


            //footer
            faceBook:"FaceBook",
            youtube:"youtube",
            telegram:"Telegram",
            watsApp:"WatsApp",
            email:"Email",

            contactInfo:"Contact Info",
            location:"Location: Erbil",
            copyright:"©2026 Port. Dr. Mustafa Zalmi",

            }
        },

        ku: {

            //header
            translation: {
            name:"د. مستەفا زەلمی",
            home:"سەرەکی",
            biography:"ژیاننامە",
            books:"کتێبەکان",
            contact:"پەیوەندی",
            login:"چوونەژوورەوە",
            signup:"خۆتۆمارکردن",


            //footer
            faceBook:"فەیسبووک",
            youtube:"یوتیوب",
            telegram:"تەلەگرام",
            watsApp:"واتساپ",
            email:"ئیمەیڵ",

            contactInfo:"زانیاری پەیوەندی",
            location:"شوێن: هەولێر",
            copyright:"©2026 پۆرت. د. مستەفا زەلمی",

            }
        },

        ar: {

             //header
           
            translation: {
            name:"د. مصطفى زلمي",
            home:"الرئيسية",
            biography:"السيرة",
            books:"الكتب",
            contact:"تواصل",
            login:"تسجيل الدخول",
            signup:"إنشاء حساب",

            //footer
            faceBook:"فيسبوك",
            youtube:"يوتيوب",
            telegram:"تيليجرام",
            watsApp:"واتساب",
            email:"البريد",

            contactInfo:"معلومات الاتصال",
            location:"الموقع: أربيل",
            copyright:"©2026 بورت. د. مصطفى زلمي",
            }
        }
    }
});

const selector = document.querySelector("#langSelect");

function updateLanguage(lang) {
    i18next.changeLanguage(lang);

    // Translate all elements
    document.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = i18next.t(el.dataset.i18n);
    });

    // RTL for Kurdish and Arabic
    document.documentElement.dir =
        (lang === "ku" || lang === "ar") ? "rtl" : "ltr";
}

// Change language from selector
selector.addEventListener("change", () => {
    updateLanguage(selector.value);
});

// Initial language
updateLanguage("en");
