const $ = id => document.getElementById(id);


/* DEFAULT DATE */

const now = new Date();

const today = new Date(
  now.getTime() - now.getTimezoneOffset() * 60000
).toISOString().slice(0, 10);

$("agreementDate").value = today;
$("startDate").value = today;


/* DURATION DATA */

const durations = {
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
    phrase: "خمس سنوات من الذكريات، وما زال الجميل قادمًا."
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
  $("durationQuote").textContent =
    durations[this.value].phrase;
});


/* DATE FUNCTIONS */

function readDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

function getEndDate(start, duration) {
  if (duration === "open") {
    return "عهد مفتوح";
  }

  const end = new Date(start);
  const originalDay = end.getDate();

  end.setFullYear(
    end.getFullYear() + Number(duration)
  );

  if (end.getDate() !== originalDay) {
    end.setDate(0);
  }

  return formatDate(end);
}

function firstName(fullName) {
  return fullName.trim().split(/\s+/)[0];
}


/* FORM SUBMISSION */

$("promiseForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = $("visitorName").value.trim();
  const agreementValue = $("agreementDate").value;
  const startValue = $("startDate").value;

  if (!fullName || !agreementValue || !startValue) {
    alert("من فضلك أكمل البيانات المطلوبة.");
    return;
  }

  const name = firstName(fullName);
  const agreementDate = readDate(agreementValue);
  const startDate = readDate(startValue);

  const duration = $("duration").value;
  const selected = durations[duration];

  const meaning = $("meaning").value.trim();
  const message = $("personalMessage").value.trim();

  $("certVisitor").textContent = name;
  $("certSignature").textContent = name;

  $("certMeaning").textContent =
    meaning || "مكانة لا تختصرها الكلمات";

  $("certMessage").textContent =
    message || "بعض المشاعر لا تحتاج إلى كلمات.";

  $("certDuration").textContent = selected.name;
  $("certPhrase").textContent = selected.phrase;

  $("certAgreementDate").textContent =
    formatDate(agreementDate);

  $("certStartDate").textContent =
    formatDate(startDate);

  $("certEndDate").textContent =
    getEndDate(startDate, duration);

  $("formSection").classList.add("hidden");
  $("resultSection").classList.remove("hidden");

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


/* CREATE PNG */

async function createImage() {
  if (typeof html2canvas === "undefined") {
    throw new Error("مكتبة الصور غير متاحة.");
  }

  const image = $("certificate").querySelector("img");

  if (!image.complete || !image.naturalWidth) {
    throw new Error("صورة خلفية الشهادة لم يتم تحميلها.");
  }

  const canvas = await html2canvas($("certificate"), {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    backgroundColor: "#17253a",
    logging: false,
    imageTimeout: 20000
  });

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error("فشل إنشاء الصورة."));
    }, "image/png");
  });
}


/* DOWNLOAD */

$("downloadBtn").addEventListener("click", async function () {
  const button = this;

  try {
    button.disabled = true;
    button.textContent = "جاري تجهيز الشهادة...";

    const blob = await createImage();

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "عهد-جديد-سنة-جديدة.png";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 3000);

  } catch (error) {
    console.error(error);

    alert(
      "تعذر حفظ الشهادة. تأكد من تحميل صورة الخلفية، ثم حاول مرة أخرى."
    );

  } finally {
    button.disabled = false;
    button.innerHTML = "<span>↓</span> حفظ الوثيقة";
  }
});


/* WHATSAPP */

$("whatsappBtn").addEventListener("click", async function () {
  const button = this;

  const message =
    "عهد جديد || سنة جديدة ✨\n\n" +
    "وثيقة عهد جديدة، تحمل الود والتقدير والذكريات الجميلة.";

  try {
    button.disabled = true;
    button.textContent = "جاري تجهيز المشاركة...";

    const blob = await createImage();

    const file = new File(
      [blob],
      "عهد-جديد-سنة-جديدة.png",
      { type: "image/png" }
    );

    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: "عهد جديد || سنة جديدة",
        text: message,
        files: [file]
      });

    } else {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "عهد-جديد-سنة-جديدة.png";
      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 3000);

      window.open(
        "https://wa.me/201229430939?text=" +
        encodeURIComponent(message),
        "_blank"
      );

      alert("تم حفظ الشهادة. أرفق الصورة في واتساب قبل إرسال الرسالة.");
    }

  } catch (error) {
    if (error.name !== "AbortError") {
      console.error(error);
      alert("تعذرت المشاركة. حاول حفظ الشهادة أولًا.");
    }

  } finally {
    button.disabled = false;
    button.innerHTML = "<span>↗</span> إرسال عبر واتساب";
  }
});


/* SNOW */

function createSnow() {
  const container = $("snowContainer");
  const symbols = ["❄", "·", "✧"];

  for (let i = 0; i < 55; i++) {
    const element = document.createElement("span");

    element.className = "snow";
    element.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    element.style.left = Math.random() * 100 + "%";
    element.style.fontSize =
      (5 + Math.random() * 11) + "px";

    element.style.animationDuration =
      (10 + Math.random() * 17) + "s";

    element.style.animationDelay =
      (Math.random() * -20) + "s";

    container.appendChild(element);
  }
}


/* ROSE PETALS */

function createPetals() {
  const container = $("petalContainer");

  for (let i = 0; i < 15; i++) {
    const element = document.createElement("span");

    element.className = "petal";
    element.textContent = "✿";

    element.style.left = Math.random() * 100 + "%";
    element.style.fontSize =
      (9 + Math.random() * 9) + "px";

    element.style.animationDuration =
      (14 + Math.random() * 18) + "s";

    element.style.animationDelay =
      (Math.random() * -20) + "s";

    container.appendChild(element);
  }
}


createSnow();
createPetals();
