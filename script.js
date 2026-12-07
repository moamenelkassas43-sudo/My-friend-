/* =================================
   FRIENDSHIP COVENANT
   VERSION 2.0
================================= */


/* ELEMENTS */

const $ = id => document.getElementById(id);

const pages = [
    "loginPage",
    "welcomePage",
    "formPage",
    "documentPage"
];

let visitor = "";


/* =================================
   NAVIGATION
================================= */

function navigate(pageId) {

    pages.forEach(id => {

        $(id).classList.remove("active");

    });

    $(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =================================
   TOAST
================================= */

function toast(message) {

    const box = $("toast");

    box.textContent = message;

    box.classList.add("show");

    setTimeout(() => {

        box.classList.remove("show");

    }, 3000);

}


/* =================================
   SNOW ANIMATION
================================= */

function startSnow() {

    const container = $("snow");

    for (let i = 0; i < 55; i++) {

        const item = document.createElement("span");

        item.className = "snow";

        item.textContent = "❄";

        item.style.left = Math.random() * 100 + "vw";

        item.style.fontSize =
            (Math.random() * 12 + 6) + "px";

        item.style.opacity =
            Math.random() * .6 + .2;

        item.style.animationDuration =
            (Math.random() * 12 + 7) + "s";

        item.style.animationDelay =
            (Math.random() * 12) + "s";

        container.appendChild(item);

    }

}


/* =================================
   FLOWER ANIMATION
================================= */

function flowerRain() {

    const container = $("petals");

    const flowers = [
        "🌹",
        "🌸",
        "❄️",
        "🌷",
        "✿"
    ];

    for (let i = 0; i < 35; i++) {

        const item = document.createElement("span");

        item.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        item.style.position = "absolute";

        item.style.left = Math.random() * 100 + "vw";

        item.style.top = "-40px";

        item.style.fontSize =
            (Math.random() * 15 + 14) + "px";

        container.appendChild(item);

        const duration =
            Math.random() * 4000 + 3500;

        item.animate(

            [

                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(${innerHeight + 100}px) rotate(400deg)`,
                    opacity: 0
                }

            ],

            {
                duration,
                easing: "linear"
            }

        );

        setTimeout(() => item.remove(), duration);

    }

}


/* =================================
   LOGIN
================================= */

$("loginButton").addEventListener("click", () => {

    const name = $("visitorName").value.trim();

    if (!name) {

        toast("اكتب اسمك الأول ❤️");

        $("visitorName").focus();

        return;

    }

    visitor = name;

    $("welcomeName").textContent = name;

    $("friendName").value = name;

    navigate("welcomePage");

    flowerRain();

});


$("visitorName").addEventListener("keydown", event => {

    if (event.key === "Enter") {

        $("loginButton").click();

    }

});


/* =================================
   WELCOME
================================= */

$("continueButton").addEventListener("click", () => {

    navigate("formPage");

});


/* =================================
   DATE FUNCTIONS
================================= */

function todayDate() {

    const d = new Date();

    const y = d.getFullYear();

    const m = String(d.getMonth() + 1).padStart(2, "0");

    const day = String(d.getDate()).padStart(2, "0");

    return `${y}-${m}-${day}`;

}


function formatDate(value) {

    if (!value) return "---";

    const date = new Date(value + "T12:00:00");

    return new Intl.DateTimeFormat("ar-EG", {

        day: "numeric",

        month: "long",

        year: "numeric"

    }).format(date);

}


function addYears(value, years) {

    const date = new Date(value + "T12:00:00");

    const originalDay = date.getDate();

    date.setFullYear(date.getFullYear() + years);

    if (date.getDate() !== originalDay) {

        date.setDate(0);

    }

    return [

        date.getFullYear(),

        String(date.getMonth() + 1).padStart(2, "0"),

        String(date.getDate()).padStart(2, "0")

    ].join("-");

}


/* =================================
   INITIAL DATES
================================= */

$("agreementDate").value = todayDate();

$("startDate").value = todayDate();


/* =================================
   DURATION
================================= */

$("duration").addEventListener("change", () => {

    const custom =
        $("duration").value === "custom";

    $("customField").classList.toggle(
        "hidden",
        !custom
    );

    calculateEndDate();

});


function selectedYears() {

    if ($("duration").value === "custom") {

        const value = Number($("customYears").value);

        if (
            !Number.isInteger(value) ||
            value < 1 ||
            value > 50
        ) {

            return null;

        }

        return value;

    }

    const value = Number($("duration").value);

    return Number.isInteger(value) && value > 0
        ? value
        : null;

}


function calculateEndDate() {

    const start = $("startDate").value;

    const years = selectedYears();

    if (!start || !years) {

        $("endDate").value = "";

        return;

    }

    $("endDate").value =
        addYears(start, years);

}


$("startDate").addEventListener(
    "change",
    calculateEndDate
);

$("customYears").addEventListener(
    "input",
    calculateEndDate
);


/* =================================
   CREATE CERTIFICATE
================================= */

$("createDocument").addEventListener("click", () => {

    const friend =
        $("friendName").value.trim();

    const agreementDate =
        $("agreementDate").value;

    const startDate =
        $("startDate").value;

    const years =
        selectedYears();

    if (!friend) {

        toast("اكتب اسم صديقك الأول ❤️");

        $("friendName").focus();

        return;

    }

    if (!agreementDate || !startDate) {

        toast("من فضلك حدد التواريخ");

        return;

    }

    if (!years) {

        toast("اختار مدة تجديد صحيحة");

        return;

    }

    if (agreementDate < startDate) {

        toast("تاريخ التحرير لا يسبق بداية العهد");

        return;

    }

    visitor = friend;

    const endDate =
        addYears(startDate, years);

    $("endDate").value = endDate;

    /* Fill Certificate */

    $("certificateFriend").textContent =
        friend;

    $("printFriend").textContent =
        friend;

    $("printDate").textContent =
        formatDate(agreementDate);

    $("printStart").textContent =
        formatDate(startDate);

    $("printEnd").textContent =
        formatDate(endDate);

    $("printDuration").textContent =
        years === 1
            ? "سنة واحدة"
            : years + " سنوات";

    navigate("documentPage");

    flowerRain();

});


/* =================================
   DOWNLOAD PNG
================================= */

$("saveImage").addEventListener("click", async function () {

    const button = this;

    const oldText = button.innerHTML;

    button.disabled = true;

    button.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> جاري تجهيز الشهادة...';

    try {

        if (!window.html2canvas) {

            throw new Error("مكتبة الصور لم يتم تحميلها");

        }

        if (document.fonts && document.fonts.ready) {

            await document.fonts.ready;

        }

        const certificate = $("certificate");

        const canvas = await html2canvas(

            certificate,

            {

                scale: 3,

                backgroundColor: "#f4f9fd",

                useCORS: true,

                allowTaint: false,

                logging: false,

                width: certificate.offsetWidth,

                height: certificate.offsetHeight,

                windowWidth: certificate.offsetWidth,

                windowHeight: certificate.offsetHeight

            }

        );

        const blob = await new Promise(resolve => {

            canvas.toBlob(resolve, "image/png");

        });

        if (!blob) {

            throw new Error("تعذر إنشاء ملف الصورة");

        }

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download =
            "وثيقة-عهد-الصداقة.png";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 3000);

        toast("تم حفظ شهادة الصداقة بنجاح ❤️");

    } catch (error) {

        console.error(error);

        toast("تعذر إنشاء الصورة. تأكد من اتصال الإنترنت وحاول مجددًا.");

    }

    button.disabled = false;

    button.innerHTML = oldText;

});


/* =================================
   PRINT
================================= */

$("printCertificate").addEventListener("click", async () => {

    if (document.fonts && document.fonts.ready) {

        await document.fonts.ready;

    }

    window.print();

});


/* =================================
   NEW AGREEMENT
================================= */

$("newAgreement").addEventListener("click", () => {

    $("visitorName").value = "";

    $("friendName").value = "";

    $("agreementDate").value = todayDate();

    $("startDate").value = todayDate();

    $("duration").selectedIndex = 0;

    $("customYears").value = "";

    $("customField").classList.add("hidden");

    $("endDate").value = "";

    visitor = "";

    navigate("loginPage");

    toast("مستعدين نكتب حكاية جديدة؟ ❄️");

});


/* =================================
   INITIALIZE
================================= */

startSnow();

console.log(
    "Friendship Covenant V2.0 Loaded Successfully"
);
