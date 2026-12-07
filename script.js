const $ = (id) => document.getElementById(id);

const screens = [
  "loginScreen",
  "welcomeScreen",
  "formScreen",
  "messageScreen",
  "certificateScreen"
];

let currentData = {};
let drawing = false;
let hasFingerprint = false;

function showScreen(id) {
  screens.forEach(screenId => {
    $(screenId).classList.remove("active");
  });

  setTimeout(() => {
    $(id).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 100);
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* الثلوج */
function createSnow() {
  const layer = $("snowLayer");

  for (let i = 0; i < 35; i++) {
    const snow = document.createElement("span");
    snow.className = "snowflake";
    snow.textContent = Math.random() > .5 ? "❄" : "·";
    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = (9 + Math.random() * 15) + "px";
    snow.style.animationDuration = (8 + Math.random() * 15) + "s";
    snow.style.animationDelay = (-Math.random() * 15) + "s";
    layer.appendChild(snow);
  }
}

/* ورود وزهور متحركة */
function createFloatingDecor() {
  const layer = $("floatingDecor");
  const flowers = ["❀", "✿", "❁", "♡", "✧"];

  setInterval(() => {
    const item = document.createElement("span");
    item.className = "floating-item";
    item.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = (16 + Math.random() * 23) + "px";
    item.style.color = ["#ffe0ed", "#e4e2ff", "#d8f5fa", "#f7d5e5"][Math.floor(Math.random() * 4)];
    item.style.animationDuration = (7 + Math.random() * 6) + "s";

    layer.appendChild(item);
    setTimeout(() => item.remove(), 14000);
  }, 650);
}

/* اختيار الصياغة المناسبة للاسم */
function detectGender(name) {
  const clean = name.trim().replace(/[أإآ]/g, "ا");

  const femaleNames = [
    "فاطمه", "مريم", "ساره", "سارة", "نور", "ملك", "منه", "منة",
    "يارا", "جنى", "جنه", "جود", "حبيبه", "حبيبة", "رحمه", "رحمة",
    "ندى", "نورا", "رنا", "ريم", "هنا", "هبه", "هبة", "بسمله",
    "بسملة", "روان", "مي", "دينا", "شهد", "آية", "ايه", "اسراء",
    "إسراء", "رانيا", "داليا", "سلمى", "سلمي", "ملك", "فرح",
    "لينا", "ليلى", "ليلي", "جهاد", "دعاء", "امل", "أمل",
    "شيماء", "ياسمين", "اسماء", "أسماء", "زينب", "صفاء"
  ];

  const firstName = clean.split(/\s+/)[0];

  if (femaleNames.some(n => n.replace(/[أإآ]/g, "ا") === firstName)) {
    return "female";
  }

  if (/(ة|اء)$/.test(firstName)) {
    return "female";
  }

  return "male";
}

function getPersonalMessage(name, gender) {
  if (gender === "female") {
    return `إلى ${name}...

يمكن مش كل يوم بنقول للناس اللي في حياتنا هما غاليين قد إيه، وممكن ساعات ننشغل وننسى نعبر عن تقديرنا، لكن الحقيقة إن وجود بعض الأشخاص بيكون له معنى مختلف.

وأنتِ من الأشخاص اللي وجودهم يستحق التقدير، والذكريات الحلوة معاهم تستحق إنها تفضل موجودة مهما عدّت الأيام.

أنا مش بكتب الكلام ده لمجرد تجديد عهد أو الاحتفاظ بورقة، أنا بكتبه علشان أقولك إن الود والاحترام والتقدير حاجات مش مرتبطة بوقت معين، وإن كل لحظة جميلة بتفضل ليها قيمة حتى بعد ما تعدّي.

أتمنى تفضلي دايمًا بخير، وتحققي كل اللي بتتمنيه، وتفضلي محافظة على قلبك الجميل وروحك الطيبة. ولو الأيام أخدت كل واحد في طريق، تفضلي فاكرة إن فيه ذكرى حلوة وعهد اتكتب بكل صدق.

العهد ده مش وعد إن كل حاجة هتفضل زي ما هي، لكنه وعد إننا نحافظ على الاحترام والود، وإن الذكريات الجميلة تفضل دايمًا مصدر ابتسامة.

بكل الود والتقدير،
مؤمن هشام القصاص.`;
  }

  return `إلى ${name}...

مش كل الناس اللي بنقابلها في حياتنا بتسيب أثر، ومش كل العلاقات بتكون مجرد أيام بتعدّي. فيه أشخاص وجودهم بيضيف للحياة معنى، وبيخلّي للذكريات طعم مختلف.

وعشان كده، حبيت إن العهد ده يكون أكتر من مجرد ورقة أو تاريخ؛ يكون رسالة تقدير ووفاء، وتذكار للحظات حلوة تستحق إنها تفضل في الذاكرة.

أتمنى تفضل دايمًا بخير، وتحقق اللي بتسعى له، وتلاقي في طريقك كل خير ونجاح. وخليك فاكر إن أجمل ما في العلاقات مش كثرة الكلام، لكن المواقف الطيبة والاحترام والصدق.

يمكن الأيام تتغير، والظروف تختلف، وكل واحد يكون له طريقه، لكن ده مش معناه إن الذكريات الجميلة تفقد قيمتها. بالعكس، أحيانًا ذكرى واحدة صادقة بتفضل أغلى من كلام كتير.

العهد ده تجديد للود والاحترام والتقدير، وتأكيد إن الأثر الجميل عمره ما بيكون حاجة عابرة.

بكل الود والاحترام،
مؤمن هشام القصاص.`;
}

function formatDate(dateString) {
  if (!dateString) return "غير محدد";

  const date = new Date(dateString + "T12:00:00");

  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function calculateEndDate(startDate, duration) {
  if (duration === "life") return "عهد مفتوح";

  const date = new Date(startDate + "T12:00:00");
  date.setFullYear(date.getFullYear() + Number(duration));

  return formatDate(
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
  );
}

/* بداية الموقع */
$("enterBtn").addEventListener("click", () => {
  const name = $("visitorName").value.trim();

  if (name.length < 2) {
    showToast("اكتب اسمك الأول علشان نبدأ الحكاية.");
    $("visitorName").focus();
    return;
  }

  $("welcomeName").textContent = name;
  $("welcomeMessage").textContent =
    `أهلًا بيك يا ${name}، وجودك هنا بداية لذكرى جديدة. خلينا نصنع حاجة جميلة تفضل فاكرها.`;

  showScreen("welcomeScreen");
});

$("visitorName").addEventListener("keydown", event => {
  if (event.key === "Enter") $("enterBtn").click();
});

$("startBtn").addEventListener("click", () => {
  showScreen("formScreen");
});

/* تعبئة التاريخ */
const today = new Date();
const todayString =
  `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

$("agreementDate").value = todayString;
$("startDate").value = todayString;

/* إنشاء العهد */
$("createBtn").addEventListener("click", () => {
  const friendName = $("friendName").value.trim();
  const agreementDate = $("agreementDate").value;
  const startDate = $("startDate").value;
  const duration = $("duration").value;

  if (friendName.length < 2) {
    showToast("اكتب اسم الصديق أو الصديقة الأول.");
    $("friendName").focus();
    return;
  }

  if (!agreementDate || !startDate) {
    showToast("من فضلك اختار التواريخ المطلوبة.");
    return;
  }

  if (new Date(startDate) < new Date(agreementDate)) {
    showToast("بداية العهد لا يمكن أن تسبق تاريخ تحريره.");
    return;
  }

  const gender = detectGender(friendName);
  const message = getPersonalMessage(friendName, gender);

  currentData = {
    friendName,
    agreementDate,
    startDate,
    duration,
    gender,
    message
  };

  $("messageTitle").textContent =
    gender === "female"
      ? `إلى صديقتنا ${friendName}`
      : `إلى صديقنا ${friendName}`;

  $("personalMessage").textContent = message;

  showScreen("messageScreen");
  createFlowerBurst();
});

$("toCertificateBtn").addEventListener("click", () => {
  fillCertificate();
  showScreen("certificateScreen");
  createFlowerBurst();
});

/* تجهيز الشهادة */
function fillCertificate() {
  const data = currentData;

  $("certFriendName").textContent = data.friendName;
  $("certAgreementDate").textContent = formatDate(data.agreementDate);
  $("certStartDate").textContent = formatDate(data.startDate);
  $("certEndDate").textContent = calculateEndDate(data.startDate, data.duration);

  $("certMessage").textContent = data.message;
}

function createFlowerBurst() {
  const layer = $("floatingDecor");
  const flowers = ["❀", "✿", "❁", "♡", "✧"];

  for (let i = 0; i < 24; i++) {
    const item = document.createElement("span");
    item.className = "floating-item";
    item.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    item.style.left = Math.random() * 100 + "%";
    item.style.bottom = (10 + Math.random() * 25) + "%";
    item.style.fontSize = (20 + Math.random() * 28) + "px";
    item.style.animationDuration = (4 + Math.random() * 4) + "s";
    item.style.color = "#ffe0ee";

    layer.appendChild(item);
    setTimeout(() => item.remove(), 8500);
  }
}

/* البصمة بالرسم */
const canvas = $("fingerprintCanvas");
const ctx = canvas.getContext("2d");

ctx.strokeStyle = "#547b96";
ctx.lineWidth = 2.5;
ctx.lineCap = "round";
ctx.lineJoin = "round";

function getCanvasPosition(event) {
  const rect = canvas.getBoundingClientRect();

  const point = event.touches ? event.touches[0] : event;

  return {
    x: (point.clientX - rect.left) * (canvas.width / rect.width),
    y: (point.clientY - rect.top) * (canvas.height / rect.height)
  };
}

function startDrawing(event) {
  event.preventDefault();
  drawing = true;

  const point = getCanvasPosition(event);
  ctx.beginPath();
  ctx.moveTo(point.x, point.y);
}

function draw(event) {
  if (!drawing) return;
  event.preventDefault();

  const point = getCanvasPosition(event);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();
  hasFingerprint = true;
}

function stopDrawing() {
  drawing = false;
  ctx.beginPath();
}

canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
window.addEventListener("pointerup", stopDrawing);

$("clearFingerprint").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hasFingerprint = false;
  showToast("تقدر ترسم بصمتك من جديد.");
});

/* حفظ الشهادة صورة */
$("saveBtn").addEventListener("click", async () => {
  if (typeof html2canvas === "undefined") {
    showToast("تعذر تحميل أداة حفظ الصورة. تأكد من اتصال الإنترنت.");
    return;
  }

  const button = $("saveBtn");
  button.disabled = true;
  button.textContent = "جاري تجهيز الشهادة...";

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const certificate = $("certificate");

    const canvasImage = await html2canvas(certificate, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
      width: 794,
      height: 1123,
      windowWidth: 1000,
      logging: false
    });

    const blob = await new Promise(resolve => {
      canvasImage.toBlob(resolve, "image/png", 1);
    });

    if (!blob) throw new Error("Image creation failed");

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `عهد-صداقة-${currentData.friendName}.png`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 2000);

    showToast("تم حفظ الشهادة بنجاح ❤️");

  } catch (error) {
    console.error(error);
    showToast("حصلت مشكلة أثناء حفظ الصورة. جرّب مرة تانية.");
  } finally {
    button.disabled = false;
    button.textContent = "حفظ الشهادة صورة PNG";
  }
});

/* الطباعة */
$("printBtn").addEventListener("click", () => {
  window.print();
});

/* بداية عهد جديد */
$("restartBtn").addEventListener("click", () => {
  $("friendName").value = "";
  $("agreementDate").value = todayString;
  $("startDate").value = todayString;
  $("duration").value = "1";

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hasFingerprint = false;
  currentData = {};

  showScreen("loginScreen");
});

/* تشغيل التأثيرات */
createSnow();
createFloatingDecor();
