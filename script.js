"use strict";

/* =====================================
   AHED SADAAQA
   INTERACTION ENGINE
===================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => [...document.querySelectorAll(selector)];


/* STATE */

let currentScene = "intro";

let selectedDuration = "";

let isSigned = false;

let soundEnabled = false;

let audioContext = null;


/* =====================================
   NAVIGATION
===================================== */

function goTo(sceneId) {

    const current = $("#" + currentScene);

    const next = $("#" + sceneId);

    if (!current || !next || current === next) return;

    current.classList.remove("active");

    next.classList.add("active");

    currentScene = sceneId;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   SOUND ENGINE
===================================== */

function playTone(frequency = 440, duration = .15) {

    if (!soundEnabled) return;

    try {

        audioContext ||= new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            .035,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            .001,
            audioContext.currentTime + duration
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + duration
        );

    } catch (error) {

        console.error(error);

    }

}


function playSuccess() {

    playTone(523, .2);

    setTimeout(() => playTone(659, .2), 140);

    setTimeout(() => playTone(784, .4), 280);

}


/* AUDIO TOGGLE */

$("#audioToggle").addEventListener("click", async () => {

    soundEnabled = !soundEnabled;

    $("#audioToggle").textContent =
        soundEnabled ? "♪" : "♫";

    if (soundEnabled) {

        audioContext ||= new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        await audioContext.resume();

        playSuccess();

    }

});


/* =====================================
   HAPTIC FEEDBACK
===================================== */

function vibrate(pattern = 35) {

    if ("vibrate" in navigator) {

        navigator.vibrate(pattern);

    }

}


/* =====================================
   INTRO
===================================== */

$("#start").addEventListener("click", () => {

    playTone(550);

    vibrate(45);

    goTo("letterScene");

});


/* =====================================
   ENVELOPE
===================================== */

let envelopeOpened = false;

$("#envelope").addEventListener("click", () => {

    if (envelopeOpened) return;

    envelopeOpened = true;

    $("#envelope").classList.add("open");

    playTone(350, .3);

    vibrate([40, 30, 60]);

    makePetals();

    setTimeout(() => {

        goTo("contractScene");

    }, 1900);

});


/* =====================================
   ROSE PETALS
===================================== */

function makePetals() {

    const container = $("#petals");

    const symbols = ["✿", "❀", "❁", "✽"];

    for (let i = 0; i < 40; i++) {

        const petal = document.createElement("span");

        petal.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.position = "absolute";

        petal.style.left =
            Math.random() * 100 + "%";

        petal.style.top = "-30px";

        petal.style.color =
            Math.random() > .5 ? "#d5b77d" : "#a9c9a5";

        petal.style.fontSize =
            10 + Math.random() * 15 + "px";

        container.appendChild(petal);

        const animation = petal.animate(

            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 0
                },
                {
                    opacity: .9
                },
                {
                    transform:
                        `translate(${Math.random() * 180 - 90}px,${window.innerHeight}px) rotate(${Math.random() * 800}deg)`,
                    opacity: 0
                }
            ],

            {
                duration: 2800 + Math.random() * 2500,
                easing: "ease-in-out",
                fill: "forwards"
            }

        );

        animation.onfinish = () => petal.remove();

    }

}


/* =====================================
   DURATION
===================================== */

const durationMessages = {

    "سنة واحدة":
        "سنة بس؟ إنت متأكد؟ ❤️",

    "خمس سنوات":
        "خمس سنين من الذكريات والوفاء.",

    "عشر سنوات":
        "عشر سنين ولسه الود مكمل.",

    "إلى الأبد":
        "قرار حكيم يا غالي.. بعض العهود لا تنتهي."

};


$$(".duration-list button").forEach(button => {

    button.addEventListener("click", () => {

        selectedDuration = button.dataset.value;

        $$(".duration-list button").forEach(item => {

            item.classList.remove("selected");

        });

        button.classList.add("selected");

        $("#durationHint").textContent =
            durationMessages[selectedDuration];

        playTone(650, .1);

        vibrate(20);

    });

});


/* =====================================
   FORM VALIDATION
===================================== */

$("#toFingerprint").addEventListener("click", () => {

    const name = $("#friendName").value.trim();

    const error = $("#formError");

    error.textContent = "";

    if (name.length < 2) {

        error.textContent =
            "اكتب اسمك الأول يا غالي.";

        $("#friendName").focus();

        return;

    }

    if (!selectedDuration) {

        error.textContent =
            "اختار مدة العهد قبل ما تكمل.";

        return;

    }

    playTone(600);

    goTo("signatureScene");

});


/* =====================================
   SIGNATURE
===================================== */

$("#signButton").addEventListener("click", () => {

    if (isSigned) return;

    isSigned = true;

    const status = $("#signStatus");

    status.textContent = "جاري توثيق عهد الصداقة...";

    $("#signButton").animate(

        [
            { transform: "scale(1)" },
            { transform: "scale(1.13)" },
            { transform: "scale(1)" }
        ],

        {
            duration: 700,
            easing: "ease-out"
        }

    );

    vibrate([40, 40, 100]);

    playSuccess();

    setTimeout(() => {

        createCertificate();

        status.textContent =
            "تم توثيق العهد بنجاح ❤️";

    }, 900);

    setTimeout(() => {

        goTo("finalScene");

    }, 1700);

});


/* =====================================
   CREATE CERTIFICATE
===================================== */

function createCertificate() {

    const name = $("#friendName").value.trim();

    const message = $("#friendMessage").value.trim();

    $("#resultName").textContent = name;

    $("#resultMessage").textContent =
        message || "ربنا يديم الود والمحبة بيننا.";

    $("#resultDuration").textContent =
        "مدة العهد: " + selectedDuration;

    const date = new Intl.DateTimeFormat(
        "ar-EG",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    ).format(new Date());

    $("#resultDate").textContent =
        "تاريخ توثيق العهد: " + date;

}


/* =====================================
   SAVE PNG
===================================== */

$("#download").addEventListener("click", async () => {

    const button = $("#download");

    const status = $("#downloadStatus");

    button.disabled = true;

    status.textContent =
        "جاري تجهيز صورة العهد...";

    try {

        if (!window.html2canvas) {

            throw new Error("Export library not loaded");

        }

        await document.fonts.ready;

        const card = $("#finalCard");

        const canvas = await html2canvas(card, {

            scale: 3,

            useCORS: true,

            allowTaint: false,

            backgroundColor: "#ddc9a4",

            logging: false,

            imageTimeout: 15000

        });

        const blob = await new Promise(resolve => {

            canvas.toBlob(resolve, "image/png");

        });

        if (!blob) {

            throw new Error("PNG export failed");

        }

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        const name = $("#friendName").value
            .trim()
            .replace(/[\\/:*?"<>|]/g, "-");

        link.href = url;

        link.download =
            `عهد-صداقة-${name || "صديق"}.png`;

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 3000);

        status.textContent =
            "تم تجهيز صورة العهد بنجاح ❤️";

        playSuccess();

    } catch (error) {

        console.error(error);

        status.textContent =
            "تعذر إنشاء الصورة. تحقق من تحميل مكتبة الحفظ والصور.";

    } finally {

        button.disabled = false;

    }

});


/* =====================================
   RESTART
===================================== */

$("#restart").addEventListener("click", () => {

    window.location.reload();

});


/* =====================================
   PARTICLE ENGINE
===================================== */

const canvas = $("#stars");

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = innerWidth * ratio;

    canvas.height = innerHeight * ratio;

    ctx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );

    particles = Array.from(
        { length: 90 },

        () => ({

            x: Math.random() * innerWidth,

            y: Math.random() * innerHeight,

            size: Math.random() * 1.5 + .3,

            speed: Math.random() * .35 + .08,

            opacity: Math.random() * .5 + .15,

            phase: Math.random() * 6

        })

    );

}


function renderStars() {

    ctx.clearRect(
        0,
        0,
        innerWidth,
        innerHeight
    );

    particles.forEach(p => {

        p.y -= p.speed;

        p.phase += .02;

        if (p.y < 0) {

            p.y = innerHeight;

            p.x = Math.random() * innerWidth;

        }

        const alpha =
            p.opacity * (.7 + Math.sin(p.phase) * .3);

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(213,183,125,${alpha})`;

        ctx.shadowBlur = 8;

        ctx.shadowColor = "#d5b77d";

        ctx.fill();

    });

    requestAnimationFrame(renderStars);

}


window.addEventListener("resize", resizeCanvas);

resizeCanvas();

renderStars();


/* =====================================
   INITIALIZATION
===================================== */

console.log(
    "AHED SADAAQA — MOAMEN ELKASSAS"
);

console.log(
    "All interactive systems initialized."
);
