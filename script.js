let selectedDuration = "";

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

function startJourney() {
    if (navigator.vibrate) navigator.vibrate(100);

    showScreen("envelope-screen");
}

function openLetter() {
    const envelope = document.querySelector(".envelope");

    envelope.classList.add("open");

    setTimeout(() => {
        showScreen("letter-screen");
    }, 1400);
}

function chooseDuration(duration, button) {

    selectedDuration = duration;

    document.querySelectorAll(".duration-options button")
        .forEach(btn => btn.classList.remove("selected"));

    button.classList.add("selected");

    const message = document.getElementById("durationMessage");

    const messages = {
        "سنة واحدة": "سنة بس؟ إنت متأكد يا غالي؟ ❤️",
        "خمس سنوات": "بداية جميلة.. ولسه في حكايات كتير.",
        "عشر سنوات": "عشر سنين؟ ده إحنا لسه بنبدأ!",
        "إلى الأبد": "قرار حكيم يا غالي.. بعض العهود لا تنتهي."
    };

    message.textContent = messages[duration];
}

function goToSeal() {

    const name = document.getElementById("friendName").value.trim();

    if (!name) {
        alert("اكتب اسمك الأول يا غالي ❤️");
        return;
    }

    if (!selectedDuration) {
        alert("اختار مدة العهد الأول.");
        return;
    }

    showScreen("seal-screen");
}

function confirmSeal() {

    if (navigator.vibrate) navigator.vibrate([100, 50, 150]);

    document.getElementById("seal-message").textContent =
        "تم توثيق عهد الصداقة ❤️";

    const name = document.getElementById("friendName").value.trim();

    const message = document.getElementById("friendMessage").value.trim();

    document.getElementById("certificate-name").textContent = name;

    document.getElementById("certificate-message").textContent =
        message || "صداقة جميلة تدوم بالمحبة والوفاء.";

    document.getElementById("certificate-duration").textContent =
        "مدة العهد: " + selectedDuration;

    document.getElementById("certificate-date").textContent =
        "تاريخ توثيق العهد: " + new Date().toLocaleDateString("ar-EG");

    setTimeout(() => {
        showScreen("result-screen");
    }, 1200);
}

async function saveCertificate() {

    const card = document.getElementById("final-card");

    try {

        const canvas = await html2canvas(card, {
            scale: 3,
            useCORS: true,
            backgroundColor: "#f6ebd1"
        });

        const link = document.createElement("a");

        link.download = "عهد-صداقة.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    } catch (error) {

        alert("حدثت مشكلة أثناء حفظ الصورة. حاول مرة أخرى.");

        console.error(error);
    }
}


// الجزيئات الذهبية

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

for (let i = 0; i < 90; i++) {

    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random()
    });

}

function animateParticles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {

        p.y -= p.speed;

        if (p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(231,190,91,${p.opacity})`;

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#d9b65d";

        ctx.fill();

    });

    requestAnimationFrame(animateParticles);
}

animateParticles();
