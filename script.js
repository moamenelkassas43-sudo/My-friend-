const $ = id => document.getElementById(id);

let currentData = null;

const today = new Date();

function toDateInput(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

$("agreementDate").value = toDateInput(today);
$("startDate").value = toDateInput(today);


/* عرض التاريخ بالعربية */

function formatDate(value) {
  const date = new Date(value + "T12:00:00");

  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}


/* استخراج الاسم الأول */

function getFirstName(fullName) {
  return fullName.trim().split(/\s+/)[0];
}


/* حساب نهاية المدة */

function calculateEndDate(start, duration) {

  if (duration === "life") {
    return "عهد مفتوح";
  }

  const date = new Date(start + "T12:00:00");

  date.setFullYear(
    date.getFullYear() + Number(duration)
  );

  return formatDate(toDateInput(date));
}


/* اسم المدة */

function durationText(value) {

  const options = {
    "1": "سنة واحدة",
    "2": "سنتان",
    "3": "ثلاث سنوات",
    "5": "خمس سنوات",
    "10": "عشر سنوات",
    "life": "عهد مفتوح"
  };

  return options[value] || value;
}


/* التنبيه */

function showToast(message) {

  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);

}


/* رسالة العهد */

function createMessage(name) {

  return `إلى ${name}،

العهد ده مش مجرد كلمات مكتوبة في وثيقة، لكنه رسالة تقدير وذكرى جميلة.

سعيد إننا بنوثق مع بعض عهدًا أساسه الود والاحترام والصدق، وإن كل واحد فينا يتمنى للتاني الخير والنجاح.

أتمنى تفضل الأيام شايلة لينا ذكريات طيبة، وتفضل المعاملة الحسنة والتقدير موجودين مهما اختلفت الظروف.

خليك دايمًا فخور بنفسك، ومكمل طريقك نحو كل حاجة جميلة تستحقها.

العهد بينا إننا نحافظ على الود، ونحترم بعض، ونفضل نتمنى الخير لبعض من القلب.

بكل التقدير،
مؤمن هشام القصاص.`;

}


/* إنشاء الوثيقة */

function createCertificate() {

  const fullName = $("friendName").value.trim();
  const firstName = getFirstName(fullName);

  const agreementDate = $("agreementDate").value;
  const startDate = $("startDate").value;
  const duration = $("duration").value;

  if (firstName.length < 2) {
    showToast("من فضلك اكتب اسمك.");
    $("friendName").focus();
    return;
  }

  if (!agreementDate || !startDate) {
    showToast("من فضلك أدخل التواريخ.");
    return;
  }

  if (startDate < agreementDate) {
    showToast("تاريخ بداية العهد لا يسبق تاريخ تحريره.");
    return;
  }

  currentData = {
    firstName,
    agreementDate,
    startDate,
    duration
  };

  $("certificateName").textContent = firstName;
  $("signatureName").textContent = firstName;

  $("certificateMessage").textContent =
    createMessage(firstName);

  $("outputAgreementDate").textContent =
    formatDate(agreementDate);

  $("outputStartDate").textContent =
    formatDate(startDate);

  $("outputDuration").textContent =
    durationText(duration);

  $("outputEndDate").textContent =
    calculateEndDate(startDate, duration);

  $("formScreen").classList.add("hidden");
  $("resultScreen").classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* إنشاء الوثيقة */

$("createBtn").addEventListener("click", createCertificate);


/* العودة للتعديل */

$("editBtn").addEventListener("click", () => {

  $("resultScreen").classList.add("hidden");
  $("formScreen").classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* تجهيز الصورة */

async function generateImage() {

  if (!currentData) {
    throw new Error("No certificate data");
  }

  if (typeof html2canvas === "undefined") {
    throw new Error("html2canvas is not loaded");
  }

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const certificate = $("certificate");

  return await html2canvas(certificate, {
    scale: 2,
    width: 1123,
    height: 794,
    windowWidth: 1200,
    useCORS: true,
    allowTaint: false,
    backgroundColor: "#17243a",
    logging: false
  });

}


/* تنزيل PNG */

async function downloadCertificate() {

  const button = $("downloadBtn");

  button.disabled = true;
  button.textContent = "جاري تجهيز الصورة...";

  try {

    const canvas = await generateImage();

    const blob = await new Promise(resolve => {
      canvas.toBlob(resolve, "image/png");
    });

    if (!blob) {
      throw new Error("Image generation failed");
    }

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `عهد-الصداقة-${currentData.firstName}.png`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 5000);

    showToast("تم حفظ وثيقة العهد بنجاح.");

  } catch (error) {

    console.error(error);

    showToast("تعذر إنشاء الصورة. تحقق من تحميل الخلفية والإنترنت.");

  } finally {

    button.disabled = false;
    button.textContent = "↓ حفظ الوثيقة صورة";

  }

}

$("downloadBtn").addEventListener("click", downloadCertificate);


/* مشاركة الوثيقة */

$("whatsappBtn").addEventListener("click", async () => {

  const button = $("whatsappBtn");

  button.disabled = true;
  button.textContent = "جاري تجهيز المشاركة...";

  try {

    const canvas = await generateImage();

    const blob = await new Promise(resolve => {
      canvas.toBlob(resolve, "image/png");
    });

    if (!blob) {
      throw new Error("Image generation failed");
    }

    const file = new File(
      [blob],
      `عهد-الصداقة-${currentData.firstName}.png`,
      { type: "image/png" }
    );

    const message =
      `السلام عليكم، دي وثيقة تجديد عهد الصداقة الخاصة بي مع مؤمن هشام القصاص.`;

    if (
      navigator.canShare &&
      navigator.canShare({ files: [file] }) &&
      navigator.share
    ) {

      await navigator.share({
        files: [file],
        title: "وثيقة عهد الصداقة",
        text: message
      });

    } else {

      const whatsappURL =
        "https://wa.me/201229430939?text=" +
        encodeURIComponent(message);

      window.open(whatsappURL, "_blank");

      showToast("احفظ صورة الوثيقة ثم أرفقها في محادثة واتساب.");

    }

  } catch (error) {

    if (error.name !== "AbortError") {
      console.error(error);
      showToast("تعذرت المشاركة. جرّب حفظ الصورة أولًا.");
    }

  } finally {

    button.disabled = false;
    button.textContent = "مشاركة عبر واتساب";

  }

});
