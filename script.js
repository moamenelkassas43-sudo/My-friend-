/* ======================================
   AHED SADAAQA
   MODERN INTERACTIVE EXPERIENCE
====================================== */

"use strict";


/* ELEMENTS */

const $ = selector => document.querySelector(selector);

const $$ = selector => [...document.querySelectorAll(selector)];


/* STATE */

let currentStep = 0;

let selectedDuration = "";

let signed = false;

let soundEnabled = false;

let audioContext = null;


const screens = [
    "hero",
    "envelopeScreen",
    "documentScreen",
    "fingerprintScreen",
    "resultScreen"
];


/* ======================================
   SOUND ENGINE
====================================== */

function sound(frequency = 500, duration = .15, type = "sine") {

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

        oscillator.type = type;

        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            .04,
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

        console.log(error);

    }

}


function successSound() {

    sound(523, .2);

    setTimeout(() => sound(659, .2), 120);

    setTimeout(() => sound(784, .35), 240);

}


/* SOUND BUTTON */

$("#soundButton").addEventListener("click", async () => {

    soundEnabled = !soundEnabled;

    $("#soundText").textContent =
        soundEnabled ? "كتم الصوت" : "الصوت";

    $("#soundIcon").textContent =
        soundEnabled ? "♪" : "♫";

    if (soundEnabled) {

        audioContext ||= new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        await audioContext.resume();

        successSound();

    }

});


/* ======================================
   SCREEN NAVIGATION
====================================== */

function navigateTo(index) {

    if (index < 0 || index >= screens.length) return;

    const current = $("#" + screens[currentStep]);

    const next = $("#" + screens[index]);

    if (current === next) return;

    current.classList.remove("active");

    next.classList.add("active");

    currentStep = index;

    $("#stepNumber").textContent =
        String(index + 1).padStart(2, "0");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (index === 2) {

        const paper = $(".paper");

        paper.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(35px) scale(.95)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0) scale(1)"
                }
            ],
            {
                duration: 950,
                easing: "cubic-bezier(.16,1,.3,1)"
            }
        );

    }

    if (index === 4) {

        successSound();

    }

}


/* ======================================
   START
====================================== */

$("#startButton").addEventListener("click", () => {

    sound(450);

    if (navigator.vibrate) {
        navigator.vibrate(40);
    }

    navigateTo(1);

});


/* ======================================
   ENVELOPE
====================================== */

$("#envelopeButton").addEventListener("click", () => {

    const envelope = $("#envelopeButton");

    if (envelope.classList.contains("opened")) return;

    envelope.classList.add("opened");

    sound(360, .2, "triangle");

    if (navigator.vibrate) {
        navigator.vibrate([35, 30, 60]);
    }

    createPetals();

    setTimeout(() => {

        navigateTo(2);

    }, 1500);

});


/* ======================================
   PETALS
====================================== */

function createPetals() {

    const container = $("#petals");

    const symbols = ["✿", "❀", "❁", "✽"];

    for (let i = 0; i < 35; i++) {

        const petal = document.createElement("span");

        petal.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.position = "absolute";

        petal.style.left =
            Math.random() * 100 + "%";

        petal.style.top =
            Math.random() * 35 + "%";

        petal.style.color = "#d8bc82";

        petal.style.fontSize =
            13 + Math.random() * 15 + "px";

        container.appendChild(petal);

        const animation = petal.animate(

            [

                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 0
                },

                {
                    opacity: 1
                },

                {
                    transform:
                        `translate(${Math.random() * 250 - 125}px,${window.innerHeight}px) rotate(650deg)`,
                    opacity: 0
                }

            ],

            {

                duration: 2500 + Math.random() * 2000,

                easing: "ease-out",

                fill: "forwards"

            }

        );

        animation.onfinish = () => petal.remove();

    }

}


/* ======================================
   DURATION SELECTION
====================================== */

const durationMessages = {

    "سنة واحدة":
        "سنة بس؟ إنت متأكد يا غالي؟ ❤️",

    "خمس سنوات":
        "خمس سنين من الذكريات الجميلة.",

    "عشر سنوات":
        "عشر سنين.. ولسه الود مكمل.",

    "إلى الأبد":
        "قرار حكيم يا غالي.. بعض العهود لا تنتهي."

};


$$(".duration-options button").forEach(button => {

    button.addEventListener("click", () => {

        selectedDuration = button.dataset.duration;

        $$(".duration-options button").forEach(item => {

            item.classList.remove("selected");

        });

        button.classList.add("selected");

        $("#durationMessage").textContent =
            durationMessages[selectedDuration];

        sound(650, .1);

        if (navigator.vibrate) {
            navigator.vibrate(20);
        }

    });

});


/* ======================================
   CONTINUE
====================================== */

$("#continueButton").addEventListener("click", () => {

    const name = $("#friendName").value.trim();

    if (!name) {

        $("#friendName").focus();

        $("#friendName").animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-5px)" },
                { transform: "translateX(5px)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 250
            }
        );

        return;

    }

    if (!selectedDuration) {

        $("#durationMessage").textContent =
            "اختار مدة العهد الأول يا غالي.";

        return;

    }

    sound(550);

    navigateTo(3);

});


/* ======================================
   FINGERPRINT
====================================== */

$("#fingerprintButton").addEventListener("click", () => {

    if (signed) return;

    signed = true;

    if (navigator.vibrate) {
        navigator.vibrate([40, 30, 80]);
    }

    successSound();

    $("#fingerprintStatus").textContent =
        "تم توثيق العهد بنجاح ❤️";

    const fingerprint = $("#fingerprintButton");

    fingerprint.animate(

        [
            {
                transform: "scale(1)",
                filter: "brightness(1)"
            },

            {
                transform: "scale(1.12)",
                filter: "brightness(1.7)"
            },

            {
                transform: "scale(1)",
                filter: "brightness(1)"
            }

        ],

        {
            duration: 650,
            easing: "ease-out"
        }

    );


    /* CERTIFICATE DATA */

    const friendName =
        $("#friendName").value.trim();

    const friendMessage =
        $("#friendMessage").value.trim();

    $("#certificateName").textContent =
        friendName;

    $("#certificateMessage").textContent =
        friendMessage ||
        "شكرًا على وجودك، وربنا يديم بينا الود والمحبة.";

    $("#certificateDuration").textContent =
        "مدة العهد: " + selectedDuration;


    const date = new Intl.DateTimeFormat(
        "ar-EG",
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    ).format(new Date());


    $("#certificateDate").textContent =
        "تاريخ التوثيق: " + date;


    setTimeout(() => {

        navigateTo(4);

    }, 1100);

});


/* ======================================
   SAVE CERTIFICATE PNG
====================================== */

$("#saveButton").addEventListener("click", async () => {

    const button = $("#saveButton");

    const message = $("#saveMessage");

    button.disabled = true;

    message.textContent =
        "جاري تجهيز وثيقة العهد...";

    try {

        if (!window.html2canvas) {

            throw new Error("html2canvas unavailable");

        }

        await document.fonts.ready;

        const certificate = $("#certificate");

        const images = [
            ...certificate.querySelectorAll("img")
        ];

        await Promise.all(

            images.map(img => {

                if (img.complete && img.naturalWidth) {

                    return Promise.resolve();

                }

                return new Promise(resolve => {

                    img.onload = resolve;

                    img.onerror = resolve;

                });

            })

        );


        const canvas = await html2canvas(
            certificate,
            {

                scale: 3,

                useCORS: true,

                allowTaint: false,

                backgroundColor: null,

                logging: false

            }
        );


        const blob = await new Promise(resolve => {

            canvas.toBlob(resolve, "image/png");

        });


        if (!blob) {

            throw new Error("PNG creation failed");

        }


        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        const safeName =
            ($("#friendName").value.trim() || "صديق")
            .replace(/[\\/:*?"<>|]/g, "-");

        link.href = url;

        link.download =
            `عهد-صداقة-${safeName}.png`;

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 2000);


        message.textContent =
            "تم حفظ وثيقة العهد بنجاح ❤️";

        successSound();


    } catch (error) {

        console.error(error);

        message.textContent =
            "تعذر الحفظ. تأكد من اتصال الإنترنت وتحميل الصور والمكتبة.";

    } finally {

        button.disabled = false;

    }

});


/* ======================================
   RESTART
====================================== */

$("#restartButton").addEventListener("click", () => {

    location.reload();

});


/* ======================================
   GOLD PARTICLES
====================================== */

const canvas = $("#particles");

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
        { length: 75 },

        () => ({

            x: Math.random() * innerWidth,

            y: Math.random() * innerHeight,

            size: Math.random() * 1.8 + .4,

            speed: Math.random() * .4 + .1,

            alpha: Math.random() * .5 + .15

        })

    );

}


function drawParticles() {

    ctx.clearRect(
        0,
        0,
        innerWidth,
        innerHeight
    );

    particles.forEach(particle => {

        particle.y -= particle.speed;

        particle.x +=
            Math.sin(particle.y * .01) * .15;

        if (particle.y < 0) {

            particle.y = innerHeight;

            particle.x = Math.random() * innerWidth;

        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(216,188,130,${particle.alpha})`;

        ctx.shadowBlur = 10;

        ctx.shadowColor = "#d8bc82";

        ctx.fill();

    });

    requestAnimationFrame(drawParticles);

}


window.addEventListener("resize", resizeCanvas);

resizeCanvas();

drawParticles();


/* ======================================
   INITIALIZATION
====================================== */

console.log(
    "AHED SADAAQA — MOAMEN ELKASSAS"
);

console.log(
    "Modern experience initialized successfully."
);
