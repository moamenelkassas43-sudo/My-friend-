const $ = id => document.getElementById(id);

const screens = [
  "loginScreen",
  "welcomeScreen",
  "detailsScreen",
  "termsScreen",
  "letterScreen",
  "fingerprintScreen",
  "certificateScreen"
];

let agreement = {};
let drawing = false;
let hasFingerprint = false;


/* التنقل بين الصفحات */

function goToScreen(id) {

  screens.forEach(screen => {
    $(screen).classList.remove("active");
  });

  setTimeout(() => {
    $(id).classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 100);
}


/* التنبيهات */

function toast(message) {

  const element = $("toast");

  element.textContent = message;
  element.classList.add("show");

  setTimeout(() => {
    element.classList.remove("show");
  }, 3000);

}


/* النجوم */

function createStars() {

  const container = $("stars");

  for (let i = 0; i < 140; i++) {

    const star = document.createElement("span");

    star.className = "star";

    const size = Math.random() * 2.5 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";

    container.appendChild(star);

  }

}


/* الثلوج */

function createSnow() {

  const container = $("snow");

  for (let i = 0; i < 35; i++) {

    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "%";
    snowflake.style.fontSize = (8 + Math.random() * 12) + "px";

    snowflake.style.animationDuration =
      (9 + Math.random() * 15) + "s";

    snowflake.style.animationDelay =
      (-Math.random() * 15) + "s";

    container.appendChild(snowflake);

  }

}


/* التاريخ */

const now = new Date();

function dateValue(date) {

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");

}

const today = dateValue(now);

$("agreementDate").value = today;
$("startDate").value = today;


function formatDate(value) {

  if (!value) return "غير محدد";

  const date = new Date(value + "T12:00:00");

  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);

}


function calculateEndDate(start, duration) {

  if (duration === "life") {
    return "عهد مفتوح";
  }

  const date = new Date(start + "T12:00:00");

  date.setFullYear(
    date.getFullYear() + Number(duration)
  );

  return formatDate(dateValue(date));

}


/* صياغة الرسالة حسب الاسم */

function detectGender(name) {

  const firstName = name.trim().split(/\s+/)[0];

  const femaleNames = [
    "فاطمة", "مريم", "سارة", "ملك", "منة", "منه",
    "يارا", "جنى", "جنة", "جود", "حبيبة", "رحمة",
    "ندى", "رنا", "ريم", "هنا", "هبة", "بسملة",
    "روان", "دينا", "شهد", "آية", "ايه", "إسراء",
    "رانيا", "داليا", "سلمى", "فرح", "لينا", "ليلى",
    "دعاء", "أمل", "شيماء", "ياسمين", "أسماء", "زينب",
    "صفاء", "نورهان", "ميار", "ملك", "جهاد"
  ];

  const normalized = firstName
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي");

  const matches = femaleNames.some(name => {
    const n = name
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي");

    return n === normalized;
  });

  if (matches) return "female";

  if (/[ة]$/.test(firstName)) return "female";

  return "male";

}


function createLetter(name, gender) {

  if (gender === "female") {

    return `إلى ${name}...

فيه أشخاص وجودهم في حياتنا بيضيف معنى جميل، وفيه ذكريات مهما عدّى عليها الوقت بتفضل محتفظة بمكانتها.

وحبيت إن العهد ده يكون رسالة تقدير ليكي، مش مجرد ورقة أو تاريخ بيتكتب. رسالة تقول إن الود والاحترام والتعامل الطيب حاجات تستحق إننا نحافظ عليها.

أتمنى ليكي أيام مليانة خير ونجاح وراحة بال، وتوصلي لكل حاجة نفسك فيها، وتفضلي دايمًا فخورة بنفسك وبكل خطوة بتاخديها.

يمكن الأيام تتغير، وكل واحد يكون عنده مسؤولياته وطريقه، لكن الذكريات الجميلة بتفضل جزء لطيف من حكايتنا.

وعشان كده العهد ده بيني وبينك قائم على الصدق والاحترام والتقدير، وعلى إن كل واحد يتمنى للتاني الخير من قلبه.

أتمنى تكون الوثيقة دي ذكرى حلوة ترجعي لها بابتسامة، وتفتكري إن فيه لحظة اتكتبت فيها كلمات صادقة بكل تقدير.

بكل الود والتقدير،
مؤمن هشام القصاص.`;

  }

  return `إلى ${name}...

مش كل الناس اللي بنقابلها في حياتنا بتسيب أثر، ومش كل العلاقات بتكون مجرد أيام بتعدّي.

فيه أشخاص وجودهم بيضيف معنى، والذكريات معاهم بتكون ليها قيمة مختلفة.

وحبيت إن العهد ده يكون رسالة تقدير ليك، مش مجرد ورقة أو تاريخ بيتكتب. رسالة تقول إن الود والاحترام والتعامل الطيب حاجات تستحق إننا نحافظ عليها.

أتمنى ليك أيام مليانة خير ونجاح، وتوصل لكل حاجة بتسعى ليها، وتفضل دايمًا فخور بنفسك وبكل خطوة بتاخدها.

يمكن الأيام تتغير، وكل واحد يكون عنده مسؤولياته وطريقه، لكن الذكريات الجميلة بتفضل جزء لطيف من حكايتنا.

وعشان كده العهد ده بيني وبينك قائم على الصدق والاحترام والتقدير، وعلى إن كل واحد يتمنى للتاني الخير من قلبه.

أتمنى تكون الوثيقة دي ذكرى حلوة ترجع لها بابتسامة، وتفتكر إن فيه لحظة اتكتبت فيها كلمات صادقة بكل تقدير.

بكل الود والاحترام،
مؤمن هشام القصاص.`;

}


/* شاشة الدخول */

$("enterBtn").addEventListener("click", () => {

  const name = $("visitorName").value.trim();

  if (name.length < 2) {
    toast("اكتب اسمك الأول علشان نبدأ.");
    $("visitorName").focus();
    return;
  }

  agreement.visitorName = name;

  $("welcomeName").textContent = name;

  $("welcomeText").textContent =
    `أهلًا بيك يا ${name}، وجودك هنا بداية لحكاية عهد جديد. في الخطوات الجاية هتشارك بنفسك في كتابة عهد صداقة متبادل، وتترك بصمتك في وثيقة تفضل ذكرى جميلة.`;

  goToScreen("welcomeScreen");

});


$("visitorName").addEventListener("keydown", event => {

  if (event.key === "Enter") {
    $("enterBtn").click();
  }

});


/* بدء العهد */

$("beginBtn").addEventListener("click", () => {

  goToScreen("detailsScreen");

});


/* الانتقال من البيانات إلى بنود العهد */

$("detailsNext").addEventListener("click", () => {

  const friendName = $("friendName").value.trim();

  const agreementDate = $("agreementDate").value;
  const startDate = $("startDate").value;
  const duration = $("duration").value;

  if (friendName.length < 2) {
    toast("اكتب اسم الطرف الثاني.");
    $("friendName").focus();
    return;
  }

  if (!agreementDate || !startDate) {
    toast("من فضلك أدخل التواريخ المطلوبة.");
    return;
  }

  if (new Date(startDate) < new Date(agreementDate)) {
    toast("بداية العهد لا يمكن أن تسبق تاريخ تحريره.");
    return;
  }

  agreement.friendName = friendName;
  agreement.agreementDate = agreementDate;
  agreement.startDate = startDate;
  agreement.duration = duration;

  agreement.gender = detectGender(friendName);

  agreement.message = createLetter(
    friendName,
    agreement.gender
  );

  goToScreen("termsScreen");

});


/* الموافقة على العهد */

$("approveBtn").addEventListener("click", () => {

  if (!$("agreeCheckbox").checked) {
    toast("اقرأ بنود العهد وحدد موافقتك أولًا.");
    return;
  }

  agreement.approved = true;

  $("letterTitle").textContent =
    agreement.gender === "female"
      ? `إلى صديقتنا ${agreement.friendName}`
      : `إلى صديقنا ${agreement.friendName}`;

  $("letterContent").textContent = agreement.message;

  goToScreen("letterScreen");

});


/* الانتقال إلى البصمة */

$("letterNext").addEventListener("click", () => {

  goToScreen("fingerprintScreen");

});


/* البصمة */

const fingerprintCanvas = $("fingerprintCanvas");
const fingerprintContext = fingerprintCanvas.getContext("2d");

fingerprintContext.strokeStyle = "#214a6c";
fingerprintContext.lineWidth = 4;
fingerprintContext.lineCap = "round";
fingerprintContext.lineJoin = "round";


function getPosition(event, canvas) {

  const rect = canvas.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height)
  };

}


function startDraw(event) {

  event.preventDefault();

  drawing = true;

  const point = getPosition(event, fingerprintCanvas);

  fingerprintContext.beginPath();

  fingerprintContext.moveTo(point.x, point.y);

}


function draw(event) {

  if (!drawing) return;

  event.preventDefault();

  const point = getPosition(event, fingerprintCanvas);

  fingerprintContext.lineTo(point.x, point.y);
  fingerprintContext.stroke();

  hasFingerprint = true;

}


function stopDraw() {

  drawing = false;
  fingerprintContext.beginPath();

}


fingerprintCanvas.addEventListener("pointerdown", startDraw);
fingerprintCanvas.addEventListener("pointermove", draw);

window.addEventListener("pointerup", stopDraw);


$("clearFingerprint").addEventListener("click", () => {

  fingerprintContext.clearRect(
    0,
    0,
    fingerprintCanvas.width,
    fingerprintCanvas.height
  );

  hasFingerprint = false;

  toast("تم مسح البصمة، ارسمها من جديد.");

});


/* نقل البصمة إلى الشهادة */

function copyFingerprint() {

  const target = $("certFingerprint");
  const context = target.getContext("2d");

  context.clearRect(0, 0, target.width, target.height);

  if (!hasFingerprint) return;

  context.drawImage(
    fingerprintCanvas,
    0,
    0,
    target.width,
    target.height
  );

}


/* تجهيز الوثيقة */

function prepareCertificate() {

  if (!agreement.approved) {
    toast("يجب الموافقة على العهد أولًا.");
    return false;
  }

  $("certFriendName").textContent = agreement.friendName;

  $("certAgreementDate").textContent =
    formatDate(agreement.agreementDate);

  $("certStartDate").textContent =
    formatDate(agreement.startDate);

  $("certEndDate").textContent =
    calculateEndDate(
      agreement.startDate,
      agreement.duration
    );

  $("certMainText").textContent =
    `نحن ${"مؤمن هشام القصاص"} و${agreement.friendName}، نُجدد بهذا العهد اتفاقنا على أن تكون علاقتنا قائمة على الود والاحترام والصدق والتقدير المتبادل. ونؤكد أن هذه الوثيقة ذكرى رمزية تعبّر عن اختيارنا المشترك للحفاظ على المعاملة الطيبة والذكريات الجميلة، مع احترام حرية كل طرف وظروفه واختياراته.`;

  copyFingerprint();

  return true;

}


/* إصدار الوثيقة */

$("finishBtn").addEventListener("click", () => {

  if (!agreement.approved) {
    toast("لا يمكن إصدار الوثيقة قبل موافقة الطرفين.");
    return;
  }

  if (!hasFingerprint) {
    toast("ارسم بصمتك الأول علشان تكتمل الوثيقة.");
    return;
  }

  prepareCertificate();

  goToScreen("certificateScreen");

});


/* حفظ الشهادة PNG */

$("saveBtn").addEventListener("click", async () => {

  const button = $("saveBtn");

  if (typeof html2canvas === "undefined") {
    toast("أداة حفظ الصورة لم يتم تحميلها. تأكد من الإنترنت.");
    return;
  }

  button.disabled = true;
  button.textContent = "جاري تجهيز الصورة...";

  try {

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const certificate = $("certificate");

    const image = await html2canvas(certificate, {

      scale: 2,

      width: 794,
      height: 1123,

      windowWidth: 1000,

      useCORS: true,

      backgroundColor: "#101e36",

      logging: false

    });

    const blob = await new Promise(resolve => {
      image.toBlob(resolve, "image/png");
    });

    if (!blob) {
      throw new Error("PNG creation failed");
    }

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      `عهد-الصداقة-${agreement.friendName}.png`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 3000);

    toast("تم حفظ وثيقة العهد بنجاح.");

  } catch (error) {

    console.error(error);

    toast("حدثت مشكلة أثناء حفظ الصورة. حاول مرة أخرى.");

  } finally {

    button.disabled = false;
    button.textContent = "حفظ PNG";

  }

});


/* الطباعة */

$("printBtn").addEventListener("click", () => {

  window.print();

});


/* عهد جديد */

$("restartBtn").addEventListener("click", () => {

  agreement = {};

  $("visitorName").value = "";
  $("friendName").value = "";

  $("agreementDate").value = today;
  $("startDate").value = today;

  $("duration").value = "1";

  $("agreeCheckbox").checked = false;

  fingerprintContext.clearRect(
    0,
    0,
    fingerprintCanvas.width,
    fingerprintCanvas.height
  );

  hasFingerprint = false;

  goToScreen("loginScreen");

});


/* تشغيل التأثيرات */

createStars();
createSnow();
