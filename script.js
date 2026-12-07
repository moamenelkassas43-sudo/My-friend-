/* =========================
   FRIENDSHIP COVENANT
   MAIN JAVASCRIPT
========================= */


/* ELEMENTS */

const $ = (id) => document.getElementById(id);

const screens = [
    "loginScreen",
    "welcomeScreen",
    "formScreen",
    "documentScreen"
];

let currentFriend = "";


/* =========================
   SCREEN NAVIGATION
========================= */

function showScreen(screenId) {

    screens.forEach(id => {
        $(id).classList.remove("active");
    });

    $(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   TOAST
========================= */

function showToast(message) {

    const toast = $("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}


/* =========================
   SNOW ANIMATION
========================= */

function createSnow() {

    const container = $("snow-container");

    for (let i = 0; i < 35; i++) {

        const snow = document.createElement("span");

        snow.className = "snowflake";
        snow.innerHTML = "❄";

        snow.style.left = Math.random() * 100 + "%";

        snow.style.fontSize =
            (Math.random() * 12 + 8) + "px";

        snow.style.animationDuration =
            (Math.random() * 10 + 8) + "s";

        snow.style.animationDelay =
            (Math.random() * 10) + "s";

        container.appendChild(snow);

    }

}


/* =========================
   PETALS / FLOWERS
========================= */

function createFlowers() {

    const flowers = ["🌹", "🌸", "❄️", "🌷", "✿"];

    for (let i = 0; i < 30; i++) {

        const flower = document.createElement("div");

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.position = "fixed";
        flower.style.left = Math.random() * 100 + "vw";
        flower.style.top = "-50px";

        flower.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        flower.style.zIndex = "20";
        flower.style.pointerEvents = "none";

        document.body.appendChild(flower);

        const duration = Math.random() * 4000 + 4000;

        flower.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(${window.innerHeight + 100}px) rotate(360deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(() => flower.remove(), duration);

    }

}


/* =========================
   LOGIN
========================= */

$("loginBtn").addEventListener("click", function () {

    const name = $("visitorName").value.trim();

    if (!name) {
        showToast("اكتب اسمك الأول ❤️");
        $("visitorName").focus();
        return;
    }

    currentFriend = name;

    $("welcomeName").textContent = name;
    $("friendName").value = name;

    showScreen("welcomeScreen");

    createFlowers();

});


$("visitorName").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        $("loginBtn").click();
    }

});


/* =========================
   WELCOME
========================= */

$("startBtn").addEventListener("click", function () {

    showScreen("formScreen");

});


/* =========================
   DATE HELPERS
========================= */

function formatDate(dateString) {

    if (!dateString) return "---";

    const date = new Date(dateString + "T12:00:00");

    return new Intl.DateTimeFormat("ar-EG", {
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(date);

}


function addYears(dateString, years) {

    if (!dateString || !years) return "";

    const date = new Date(dateString + "T12:00:00");

    const originalDay = date.getDate();

    date.setFullYear(date.getFullYear() + years);

    // Handle leap day and shorter months.
    if (date.getDate() !== originalDay) {
        date.setDate(0);
    }

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


/* =========================
   INITIAL DATES
========================= */

const today = new Date();

const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

$("agreementDate").value = todayString;
$("startDate").value = todayString;


/* =========================
   DURATION
========================= */

$("duration").addEventListener("change", function () {

    const custom = this.value === "custom";

    $("customDurationBox").classList.toggle(
        "hidden",
        !custom
    );

    calculateEndDate();

});


function getDuration() {

    if ($("duration").value === "custom") {

        const customValue = Number(
            $("customDuration").value
        );

        if (
            !Number.isInteger(customValue) ||
            customValue < 1 ||
            customValue > 50
        ) {
            return null;
        }

        return customValue;

    }

    return Number($("duration").value);

}


function calculateEndDate() {

    const start = $("startDate").value;

    const years = getDuration();

    if (!start || !years) {
        $("endDate").value = "";
        return;
    }

    $("endDate").value = addYears(start, years);

}


$("startDate").addEventListener(
    "change",
    calculateEndDate
);

$("customDuration").addEventListener(
    "input",
    calculateEndDate
);


/* =========================
   CREATE DOCUMENT
========================= */

$("createBtn").addEventListener("click", function () {

    const friend = $("friendName").value.trim();

    const agreementDate = $("agreementDate").value;

    const startDate = $("startDate").value;

    const duration = getDuration();

    if (!friend) {
        showToast("اكتب اسم الصديق ❤️");
        return;
    }

    if (!agreementDate || !startDate) {
        showToast("راجع التواريخ من فضلك");
        return;
    }

    if (agreementDate < startDate) {
        showToast("تاريخ تحرير العهد لا يمكن أن يسبق بدايته");
        return;
    }

    if (!duration) {
        showToast("حدد مدة التجديد بشكل صحيح");
        return;
    }

    currentFriend = friend;

    const endDate = addYears(startDate, duration);

    if (!endDate) {
        showToast("حدث خطأ في حساب التاريخ");
        return;
    }

    $("endDate").value = endDate;

    /* Fill Document */

    $("docFriendName").textContent = friend;

    $("docSignature").textContent = friend;

    $("docDate").textContent =
        formatDate(agreementDate);

    $("docStart").textContent =
        formatDate(startDate);

    $("docEnd").textContent =
        formatDate(endDate);

    $("docDuration").textContent =
        duration + (duration === 1 ? " سنة" : " سنوات");

    $("secondApprovalText").textContent =
        `أوافق أنا ${friend} على تجديد عهد الصداقة.`;

    /* Reset Approvals */

    $("firstApproval").checked = false;
    $("secondApproval").checked = false;

    $("approvalStatus").textContent = "";

    $("documentActions").classList.add("hidden");

    showScreen("documentScreen");

    createFlowers();

});


/* =========================
   APPROVAL
========================= */

$("approveBtn").addEventListener("click", function () {

    const first = $("firstApproval").checked;

    const second = $("secondApproval").checked;

    if (!first || !second) {

        showToast("لازم موافقة الطرفين أولاً ❤️");

        return;

    }

    $("approvalStatus").textContent =
        "تم تأكيد الموافقة على تجديد العهد بنجاح ❤️";

    $("approvalStatus").style.color = "#c8f5df";

    $("documentActions").classList.remove("hidden");

    createFlowers();

    showToast("مبروك! تم تجديد عهد الصداقة 🌹");

});


/* =========================
   DOWNLOAD PNG
========================= */

$("downloadBtn").addEventListener("click", async function () {

    const documentPage = $("documentPage");

    const originalText = this.innerHTML;

    this.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> جاري تجهيز الصورة...';

    this.disabled = true;

    try {

        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

        const canvas = await html2canvas(
            documentPage,
            {
                scale: 3,
                useCORS: true,
                backgroundColor: "#ffffff",
                logging: false
            }
        );

        const link = document.createElement("a");

        link.download =
            "عهد-الصداقة-" + currentFriend + ".png";

        link.href = canvas.toDataURL("image/png");

        link.click();

        showToast("تم تجهيز وثيقة العهد بنجاح ❤️");

    } catch (error) {

        console.error(error);

        showToast("تعذر حفظ الصورة. جرب الطباعة بدلاً منها.");

    }

    this.innerHTML = originalText;
    this.disabled = false;

});


/* =========================
   PRINT
========================= */

$("printBtn").addEventListener("click", function () {

    window.print();

});


/* =========================
   NEW AGREEMENT
========================= */

$("restartBtn").addEventListener("click", function () {

    $("visitorName").value = "";

    $("friendName").value = "";

    $("agreementDate").value = todayString;

    $("startDate").value = todayString;

    $("duration").value = "1";

    $("customDuration").value = "";

    $("customDurationBox").classList.add("hidden");

    calculateEndDate();

    currentFriend = "";

    showScreen("loginScreen");

    showToast("جاهزين لعهد جديد؟ ❤️");

});


/* =========================
   START WEBSITE
========================= */

createSnow();

calculateEndDate();

console.log(
    "Friendship Covenant Website Loaded Successfully ❄️"
);
