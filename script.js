/* ==================================================
   عهد صداقة | مؤمن القصاص
   PREMIUM INTERACTIVE EXPERIENCE
   Motion • Sound • Particles • Signature • PNG
================================================== */

"use strict";

/* ===============================
   01 — ELEMENTS & VARIABLES
================================ */

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

let selectedDuration = "";
let isSigned = false;
let soundEnabled = false;
let audioContext = null;

const chapters = {
    intro: "01 / البداية",
    envelopeScene: "02 / الرسالة",
    documentScene: "03 / كتابة العهد",
    fingerprintScene: "04 / التوثيق",
    resultScene: "05 / الذكرى"
};

/* ===============================
   02 — CINEMATIC SOUND SYSTEM
================================ */

function playTone(
    frequency = 520,
    duration = 0.15,
    type = "sine",
    volume = 0.035
) {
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

        oscillator.frequency.setValueAtTime(
            frequency,
            audioContext.currentTime
        );

        gain.gain.setValueAtTime(
            volume,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(
            audioContext.currentTime + duration
        );

    } catch (error) {
        console.warn("Audio error:", error);
    }
}

function playChime() {
    playTone(523, 0.2);
    setTimeout(() => playTone(659, 0.25), 120);
    setTimeout(() => playTone(784, 0.35), 240);
}

$("#soundButton").addEventListener("click", async () => {

    soundEnabled = !soundEnabled;

    $("#soundButton").setAttribute(
        "aria-pressed",
        String(soundEnabled)
    );

    $("#soundLabel").textContent =
        soundEnabled ? "كتم الصوت" : "تشغيل الصوت";

    if (soundEnabled) {

        audioContext ||= new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        await audioContext.resume();

        playChime();
    }
});


/* ===============================
   03 — SCENE TRANSITIONS
================================ */

function showScene(id) {

    const current = $(".scene.active");
    const next = document.getElementById(id);

    if (!next || current === next) return;

    $("#chapterLabel").textContent =
        chapters[id] || "";

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ||
        !window.gsap
    ) {
        current?.classList.remove("active");
        next.classList.add("active");

        animateScene(id);
        return;
    }

    gsap.to(current, {

        autoAlpha: 0,
        y: -25,
        filter: "blur(8px)",

        duration: 0.45,
        ease: "power2.in",

        onComplete: () => {

            current.classList.remove("active");

            gsap.set(current, {
                clearProps: "all"
            });

            next.classList.add("active");

            gsap.fromTo(
                next,

                {
                    autoAlpha: 0,
                    y: 35,
                    filter: "blur(10px)"
                },

                {
                    autoAlpha: 1,
                    y: 0,
                    filter: "blur(0px)",

                    duration: 0.9,
                    ease: "power3.out",

                    onComplete: () => {
                        gsap.set(next, {
                            clearProps: "filter"
                        });
                    }
                }
            );

            animateScene(id);
        }
    });
}


/* ===============================
   04 — SCENE ANIMATIONS
================================ */

function animateScene(id) {

    if (!window.gsap) return;

    if (id === "envelopeScene") {

        gsap.fromTo(
            ".envelope",

            {
                y: 50,
                rotationX: 18,
                scale: 0.85
            },

            {
                y: 0,
                rotationX: 0,
                scale: 1,

                duration: 1.3,
                ease: "back.out(1.6)"
            }
        );

        gsap.from(
            ".section-heading > *",

            {
                y: 20,
                opacity: 0,
                stagger: 0.15,
                duration: 0.7
            }
        );
    }

    if (id === "documentScene") {

        gsap.fromTo(
            ".parchment-sheet",

            {
                y: 55,
                rotationX: 12,
                scale: 0.92
            },

            {
                y: 0,
                rotationX: 0,
                scale: 1,

                duration: 1.2,
                ease: "power3.out"
            }
        );

        gsap.from(
            ".write-field",

            {
                y: 12,
                opacity: 0,
                stagger: 0.12,
                delay: 0.35,
                duration: 0.5
            }
        );
    }

    if (id === "fingerprintScene") {

        gsap.fromTo(
            ".fingerprint-button",

            {
                scale: 0.65,
                rotation: 12
            },

            {
                scale: 1,
                rotation: 0,

                duration: 1.2,
                ease: "elastic.out(1,0.5)"
            }
        );
    }

    if (id === "resultScene") {

        gsap.fromTo(
            ".certificate",

            {
                y: 45,
                scale: 0.92,
                rotationX: 8
            },

            {
                y: 0,
                scale: 1,
                rotationX: 0,

                duration: 1.2,
                ease: "power3.out"
            }
        );

        gsap.from(
            ".result-buttons button",

            {
                y: 15,
                opacity: 0,
                stagger: 0.15,
                delay: 0.5
            }
        );

        playChime();
    }
}


/* ===============================
   05 — START EXPERIENCE
================================ */

$("#startButton").addEventListener("click", () => {

    if (navigator.vibrate) {
        navigator.vibrate(45);
    }

    playTone(440, 0.16);

    showScene("envelopeScene");
});


/* ===============================
   06 — ENVELOPE OPENING
================================ */

$("#envelopeButton").addEventListener("click", () => {

    const button = $("#envelopeButton");

    if (button.classList.contains("opened")) return;

    button.classList.add("opened");

    if (navigator.vibrate) {
        navigator.vibrate([35, 25, 55]);
    }

    playTone(330, 0.18, "triangle");

    setTimeout(() => {
        playTone(490, 0.22);
    }, 150);

    releasePetals();

    if (window.gsap) {
        gsap.to(".tap-caption", {
            opacity: 0,
            duration: 0.3
        });
    }

    setTimeout(() => {
        showScene("documentScene");
    }, 1500);
});


/* ===============================
   07 — FALLING ROSE PETALS
================================ */

function releasePetals() {

    const layer = $("#petalLayer");

    const symbols = [
        "✿",
        "❀",
        "✽",
        "❁"
    ];

    for (let i = 0; i < 35; i++) {

        const petal = document.createElement("span");

        petal.className = "petal";

        petal.textContent =
            symbols[i % symbols.length];

        petal.style.left =
            Math.random() * 100 + "%";

        petal.style.top =
            20 + Math.random() * 40 + "%";

        petal.style.fontSize =
            14 + Math.random() * 17 + "px";

        layer.appendChild(petal);

        const endX =
            (Math.random() - 0.5) * 350;

        const endY =
            window.innerHeight * 0.8 +
            Math.random() * 150;

        if (window.gsap) {

            gsap.fromTo(
                petal,

                {
                    x: 0,
                    y: 0,
                    opacity: 0,
                    rotation: 0,
                    scale: 0.4
                },

                {
                    x: endX,
                    y: endY,

                    opacity: 0.9,

                    rotation:
                        450 + Math.random() * 450,

                    scale: 0.8 + Math.random() * 0.5,

                    duration:
                        3 + Math.random() * 2,

                    ease: "power1.out",

                    onComplete: () => petal.remove()
                }
            );

        } else {

            petal.animate(
                [
                    {
                        transform: "translateY(0)",
                        opacity: 0
                    },
                    {
                        transform:
                            `translate(${endX}px,${endY}px) rotate(360deg)`,
                        opacity: 1
                    }
                ],
                {
                    duration: 3500,
                    fill: "forwards"
                }
            ).onfinish = () => petal.remove();
        }
    }
}


/* ===============================
   08 — FRIENDSHIP DURATION
================================ */

const durationReplies = {

    "سنة واحدة":
        "سنة بس؟ إنت متأكد يا غالي؟ ❤️",

    "خمس سنوات":
        "خمس سنين من الود.. ولسه الحكاية مكملة.",

    "عشر سنوات":
        "عشر سنين؟ ده إحنا لسه بنبدأ!",

    "إلى الأبد":
        "قرار حكيم يا غالي.. بعض العهود لا تنتهي."
};


$$(".duration-list button").forEach(button => {

    button.addEventListener("click", () => {

        selectedDuration = button.dataset.duration;

        $$(".duration-list button").forEach(item => {

            item.classList.toggle(
                "selected",
                item === button
            );
        });

        $("#durationReply").textContent =
            durationReplies[selectedDuration];

        if (window.gsap) {

            gsap.fromTo(
                "#durationReply",

                {
                    opacity: 0,
                    y: 8
                },

                {
                    opacity: 1,
                    y: 0,
                    duration: 0.45
                }
            );
        }

        playTone(620, 0.1);

        if (navigator.vibrate) {
            navigator.vibrate(20);
        }
    });
});


/* ===============================
   09 — FORM VALIDATION
================================ */

function shakeElement(element) {

    if (!window.gsap) return;

    gsap.fromTo(
        element,

        {
            x: -6
        },

        {
            x: 6,
            duration: 0.07,
            repeat: 5,
            yoyo: true,
            clearProps: "x"
        }
    );
}


$("#continueButton").addEventListener("click", () => {

    const nameInput = $("#friendName");

    if (!nameInput.value.trim()) {

        shakeElement(nameInput);

        nameInput.focus();

        return;
    }

    if (!selectedDuration) {

        shakeElement($(".duration-list"));

        return;
    }

    showScene("fingerprintScene");
});


/* ===============================
   10 — FINGERPRINT SIGNATURE
================================ */

$("#fingerprintButton").addEventListener("click", () => {

    if (isSigned) return;

    isSigned = true;

    if (navigator.vibrate) {
        navigator.vibrate([45, 30, 90]);
    }

    playChime();

    $("#fingerprintStatus").textContent =
        "تم توثيق العهد بالمحبة ❤️";

    if (window.gsap) {

        gsap.timeline()

            .to(".fingerprint-button", {
                scale: 1.12,
                filter: "brightness(1.7)",
                duration: 0.25
            })

            .to(".fingerprint-button", {
                scale: 1,
                filter: "brightness(1)",
                duration: 0.45
            })

            .to(".fingerprint-status", {
                scale: 1.08,
                color: "#f7e5b3",
                duration: 0.3,
                yoyo: true,
                repeat: 1
            });
    }

    /* Collect friendship information */

    const name =
        $("#friendName").value.trim();

    const message =
        $("#friendMessage").value.trim();

    /* Certificate name */

    $("#certificateName").textContent =
        name;

    /* Certificate message */

    $("#certificateMessage").textContent =
        message ||
        "شكرًا على وجودك، وربنا يديم بينا الود والمحبة.";

    /* Duration */

    $("#certificateDuration").textContent =
        `مدة العهد: ${selectedDuration}`;

    /* Date */

    const date = new Intl.DateTimeFormat(
        "ar-EG",
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    ).format(new Date());

    $("#certificateDate").textContent =
        `تاريخ التوثيق: ${date}`;

    /* Final transition */

    setTimeout(() => {

        showScene("resultScene");

    }, 1100);

});


/* ===============================
   11 — SAVE FRIENDSHIP AS PNG
================================ */

$("#saveButton").addEventListener("click", async () => {

    const button = $("#saveButton");

    const feedback = $("#saveFeedback");

    button.disabled = true;

    feedback.textContent =
        "بنجهّز وثيقتك بجودة عالية...";

    try {

        /* Wait for fonts */

        await document.fonts.ready;

        /* Wait for certificate images */

        const images = [
            ...$("#certificate").querySelectorAll("img")
        ];

        await Promise.all(

            images.map(image => {

                if (
                    image.complete &&
                    image.naturalWidth > 0
                ) {
                    return Promise.resolve();
                }

                return new Promise(resolve => {

                    image.onload = resolve;

                    image.onerror = resolve;

                });
            })
        );

        if (!window.html2canvas) {

            throw new Error(
                "html2canvas library not found"
            );
        }

        /* Render certificate */

        const canvas = await html2canvas(
            $("#certificate"),
            {
                scale: 3,

                useCORS: true,

                allowTaint: false,

                backgroundColor: null,

                logging: false,

                imageTimeout: 15000
            }
        );

        /* Convert to PNG */

        const blob = await new Promise(resolve => {

            canvas.toBlob(
                resolve,
                "image/png"
            );

        });

        if (!blob) {

            throw new Error(
                "PNG creation failed"
            );
        }

        /* Download */

        const url =
            URL.createObjectURL(blob);

        const link =
            document.createElement("a");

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

        feedback.textContent =
            "اتحفظ العهد بنجاح.. خليه ذكرى جميلة ❤️";

        playChime();

    } catch (error) {

        console.error(error);

        feedback.textContent =
            "تعذر الحفظ. تأكد من اتصال الإنترنت وتحميل المكتبات والصور.";

    } finally {

        button.disabled = false;

    }

});


/* ===============================
   12 — RESTART EXPERIENCE
================================ */

$("#restartButton").addEventListener("click", () => {

    location.reload();

});


/* ===============================
   13 — GOLDEN PARTICLES SYSTEM
================================ */

const particleCanvas =
    $("#particles");

const particleContext =
    particleCanvas.getContext("2d");

let particles = [];


function resizeParticles() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    particleCanvas.width =
        innerWidth * ratio;

    particleCanvas.height =
        innerHeight * ratio;

    particleCanvas.style.width =
        innerWidth + "px";

    particleCanvas.style.height =
        innerHeight + "px";

    particleContext.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );

    particles = Array.from(
        { length: 95 },

        () => ({

            x: Math.random() * innerWidth,

            y: Math.random() * innerHeight,

            radius:
                0.5 + Math.random() * 1.5,

            speed:
                0.12 + Math.random() * 0.42,

            alpha:
                0.15 + Math.random() * 0.55,

            phase:
                Math.random() * Math.PI * 2

        })
    );
}


window.addEventListener(
    "resize",
    resizeParticles
);

resizeParticles();


function renderParticles() {

    particleContext.clearRect(
        0,
        0,
        innerWidth,
        innerHeight
    );

    particles.forEach(particle => {

        particle.y -= particle.speed;

        particle.x +=
            Math.sin(
                particle.y * 0.008 +
                particle.phase
            ) * 0.16;

        if (particle.y < -5) {

            particle.y = innerHeight + 5;

            particle.x =
                Math.random() * innerWidth;
        }

        particleContext.beginPath();

        particleContext.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        particleContext.fillStyle =
            `rgba(231,193,112,${particle.alpha})`;

        particleContext.shadowBlur = 9;

        particleContext.shadowColor =
            "#d8b66c";

        particleContext.fill();

    });

    requestAnimationFrame(
        renderParticles
    );
}

renderParticles();


/* ===============================
   14 — INITIALIZATION
================================ */

$("#chapterLabel").textContent =
    chapters.intro;

console.log(
    "%c عهد صداقة | مؤمن القصاص ",
    "background:#111;color:#d5b16a;padding:12px;font-size:16px;"
);

console.log(
    "Friendship experience initialized successfully."
);
