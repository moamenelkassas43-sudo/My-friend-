const $ = (id) => document.getElementById(id);

const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

$("agreementDate").value = localToday;
$("startDate").value = localToday;


/* DURATION PHRASES */

const durationData = {
  "1": {
    name: "سنة واحدة",
    phrase: "سنة جديدة، وذكريات أجمل، وعهد يستحق أن يتجدد."
  },

  "2": {
    name: "سنتان",
    phrase: "عامان من الود، والقادم يحمل أجمل الحكايات."
  },

  "3": {
    name: "ثلاث سنوات",
    phrase: "ثلاثة أعوام من التقدير، وما زال للعهد بقية."
  },

  "5": {
    name: "خمس سنوات",
    phrase: "خمس سنوات، وذكريات لا تُقدر بثمن."
  },

  "10": {
    name: "عشر سنوات",
    phrase: "عشر سنوات، والعهد لا يشيخ."
  },

  "open": {
    name: "عهد مفتوح",
    phrase: "اختيار لا تحدّه السنوات، وعهد يمتد للعمر."
  }
};


/* DURATION PREVIEW */

$("duration").addEventListener("change", function () {
  const selected = durationData[this.value];

  $("durationQuote").textContent = selected.phrase;
});


/* DATE HELPERS */

function formatDate(date) {
  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function calculateEndDate(start, duration) {
  if (duration === "open") {
    return "عهد مفتوح";
  }

  const date = new Date(start);
  const originalDay = date.getDate();

  date.setFullYear(date.getFullYear() + Number(duration));

  // معالجة التواريخ مثل 29 فبراير
  if (date.getDate() !== originalDay) {
    date.setDate(0);
  }

  return formatDate(date);
}


/* FIRST NAME */

function getFirstName(fullName) {
  return fullName.trim().split(/\s+/)[0];
}


/* GENERATE CERTIFICATE */

$("promiseForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = $("visitorName").value.trim();
  const firstName = getFirstName(fullName);

  const agreementValue = $("agreementDate").value;
  const startValue = $("startDate").value;

  const duration = $("duration").value;
  const meaning = $("meaning").value.trim();
  const personalMessage = $("personalMessage").value.trim();

  if (!fullName || !agreementValue || !startValue) {
    alert("من فضلك أكمل البيانات المطلوبة.");
    return;
  }

  const agreementDate = parseDate(agreementValue);
  const startDate = parseDate(startValue);

  const selected = durationData[duration];

  $("certVisitor").textContent = firstName;
  $("certSignatureVisitor").textContent = firstName;

  $("certMeaning").textContent = meaning || "كلمات لا تكفي لوصف المكانة";

  $("certPersonalMessage").textContent =
    personalMessage || "تظل بعض الكلمات في القلب حتى وإن لم تُكتب.";

  $("certDuration").textContent = selected.name;
  $("certPhrase").textContent = selected.phrase;

  $("certAgreementDate").textContent = formatDate(agreementDate);
  $("certStartDate").textContent = formatDate(startDate);

  $("certEndDate").textContent = calculateEndDate(startDate, duration);

  $("resultSection").classList.remove("hidden");

  $("formSection").classList.add("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


/* EDIT */

$("editBtn").addEventListener("click", function () {
  $("resultSection").classList.add("hidden");
  $("formSection").classList.remove("hidden");

  window.scrollTo({
    top: $("formSection").offsetTop - 20,
    behavior: "smooth"
  });
});


/* CERTIFICATE IMAGE */

async function createCertificateImage() {
  const certificate = $("certificate");

  if (typeof html2canvas === "undefined") {
    throw new Error("مكتبة إنشاء الصور لم يتم تحميلها.");
  }

  const canvas = await html2canvas(certificate, {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    backgroundColor: "#14243b",
    logging: false,
    imageTimeout: 20000
  });

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("تعذر إنشاء صورة الشهادة."));
        return;
      }

      resolve(blob);
    }, "image/png");
  });
}


/* DOWNLOAD PNG */

$("downloadBtn").addEventListener("click", async function () {
  const button = this;

  try {
    button.disabled = true;
    button.textContent = "جاري تجهيز الوثيقة...";

    const blob = await createCertificateImage();

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "عهد-جديد-سنة-جديدة.png";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

  } catch (error) {
    console.error(error);
    alert("تعذر حفظ الصورة. تأكد من تحميل الخلفية والاتصال بالإنترنت.");

  } finally {
    button.disabled = false;
    button.innerHTML = "<span>↓</span> حفظ الوثيقة PNG";
  }
});


/* WHATSAPP SHARE */

$("whatsappBtn").addEventListener("click", async function () {
  const button = this;

  const whatsappMessage = "عهد جديد || سنة جديدة ✨\n\nوثيقة عهد صداقة جديدة، تحمل الود والتقدير والذكريات الجميلة.";

  try {
    button.disabled = true;
    button.textContent = "جاري تجهيز المشاركة...";

    const blob = await createCertificateImage();

    const file = new File(
      [blob],
      "عهد-جديد-سنة-جديدة.png",
      { type: "image/png" }
    );

    if (
      navigator.canShare &&
      navigator.canShare({ files: [file] }) &&
      navigator.share
    ) {
      await navigator.share({
        title: "عهد جديد || سنة جديدة",
        text: whatsappMessage,
        files: [file]
      });

    } else {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "عهد-جديد-سنة-جديدة.png";
      link.click();

      URL.revokeObjectURL(url);

      const whatsappURL =
        "https://wa.me/201229430939?text=" +
        encodeURIComponent(whatsappMessage);

      window.open(whatsappURL, "_blank");

      alert("تم حفظ صورة الوثيقة. أرفق الصورة في محادثة واتساب قبل الإرسال.");
    }

  } catch (error) {
    if (error.name !== "AbortError") {
      console.error(error);
      alert("تعذرت المشاركة. جرّب حفظ الوثيقة أولًا.");
    }

  } finally {
    button.disabled = false;
    button.innerHTML = "<span>↗</span> مشاركة عبر واتساب";
  }
});


/* SNOW GENERATOR */

function createSnow() {
  const layer = $("snowLayer");
  const snowSymbols = ["•", "❄", "✧"];

  for (let i = 0; i < 55; i++) {
    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = snowSymbols[
      Math.floor(Math.random() * snowSymbols.length)
    ];

    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = (5 + Math.random() * 10) + "px";
    snow.style.animationDuration = (9 + Math.random() * 15) + "s";
    snow.style.animationDelay = (Math.random() * -20) + "s";

    layer.appendChild(snow);
  }
}


/* ROSE PETALS GENERATOR */

function createPetals() {
  const layer = $("petalLayer");

  for (let i = 0; i < 13; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = "✿";

    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = (9 + Math.random() * 9) + "px";
    petal.style.animationDuration = (14 + Math.random() * 14) + "s";
    petal.style.animationDelay = (Math.random() * -20) + "s";

    layer.appendChild(petal);
  }
}


createSnow();
createPetals();
