// 휴대폰 메뉴
const nav = document.getElementById("nav");
const menuBtn = document.querySelector(".menu-btn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.querySelector(".header").addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// 자세히 보기 창
document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => {
  document.getElementById(b.dataset.open).showModal();
}));
document.querySelectorAll("dialog").forEach((d) => d.addEventListener("click", (e) => {
  // 닫기 버튼, 창 바깥, 문의 링크를 누르면 닫힘
  if (e.target === d || e.target.closest(".close, a")) d.close();
}));

// 운영 사례 탭
const caseTabs = document.querySelectorAll("[data-case]");
caseTabs.forEach((tab) => tab.addEventListener("click", () => {
  caseTabs.forEach((t) => {
    t.setAttribute("aria-pressed", String(t === tab));
    document.getElementById(t.dataset.case).hidden = t !== tab;
  });
}));

// 미디어: 사진 파일 이름과 유튜브 주소
const MEDIA = {
  day: { title: "청춘이DAY!", video: "iRDbJdrZO0c", more: "d-day", photos: ["day-2", "day-3", "day-welcome", "day-coach", "senior-game"] },
  dream: { title: "꿈을쏘다", video: "BzKKzBIuyRU", more: "d-ai", photos: ["dream-1", "dream-2", "dream-3"] },
  move: { title: "MOVE & THINK", more: "d-move", photos: ["senior-3", "senior-1", "senior-2", "senior-4", "move-class"] },
  senior: { title: "시니어 스포츠 교육", more: "d-senior", photos: ["senior-game", "senior-team"] },
};
const $ = (id) => document.getElementById(id);
let current = MEDIA.day;
let index = 0;
function showMedia() {
  const { title, video, more, photos } = current;
  $("m-img").src = `images/${photos[index]}.webp`;
  $("m-img").alt = `${title} 사진 ${index + 1}`;
  $("m-count").textContent = `${index + 1} / ${photos.length}`;
  $("m-title").textContent = title;
  $("m-more").dataset.open = more;
  $("m-yt").hidden = !video;
  $("m-play").hidden = !video || index > 0;
  if (video) $("m-yt").href = $("m-play").href = `https://www.youtube.com/watch?v=${video}`;
}
function movePhoto(step) {
  index = (index + step + current.photos.length) % current.photos.length;
  showMedia();
}
$("m-prev").addEventListener("click", () => movePhoto(-1));
$("m-next").addEventListener("click", () => movePhoto(1));
const mediaTabs = document.querySelectorAll("[data-media]");
mediaTabs.forEach((tab) => tab.addEventListener("click", () => {
  mediaTabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
  current = MEDIA[tab.dataset.media];
  index = 0;
  showMedia();
}));

// 이메일 복사
document.querySelector(".copy").addEventListener("click", async (e) => {
  const msg = document.querySelector(".copy-msg");
  try {
    await navigator.clipboard.writeText(e.currentTarget.dataset.copy);
    msg.textContent = "복사했습니다.";
  } catch {
    msg.textContent = "복사하지 못했습니다. 주소를 길게 눌러 복사해 주세요.";
  }
});

// 문의 양식: api/contact.js로 보내면 서버가 Resend로 메일을 발송함
const form = $("inquiry");
const agree = $("q-agree");
const sendBtn = form.querySelector("[type=submit]");
const requiredFields = [...form.querySelectorAll("[required]")];
let sending = false;

function checkField(field) {
  const isAgree = field === agree;
  const ok = isAgree ? field.checked : field.value.trim() !== "";
  const box = isAgree ? field.closest(".full") : field.parentNode;
  const err = box.querySelector(".err");
  if (ok) {
    err?.remove();
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  } else if (!err) {
    const p = document.createElement("p");
    p.className = "err";
    p.id = field.id + "-err";
    p.textContent = isAgree ? "동의해 주셔야 문의를 보낼 수 있습니다." : "필수 항목입니다. 내용을 적어 주세요.";
    (isAgree ? field.parentNode : field).after(p);
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", p.id);
  }
  return ok;
}
requiredFields.forEach((f) => f.addEventListener("input", () => {
  if (f.hasAttribute("aria-invalid")) checkField(f);
}));

function showResult(text, link) {
  const box = $("q-result");
  box.textContent = text;
  if (link) {
    const a = document.createElement("a");
    a.href = link;
    a.textContent = "작성한 내용을 메일 앱으로 보내기";
    box.append(a);
  }
  box.hidden = false;
  box.focus();
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (sending) return;
  const bad = requiredFields.filter((f) => !checkField(f));
  if (bad.length) { bad[0].focus(); return; }

  const data = { ...Object.fromEntries(new FormData(form)), agree: true };
  sending = sendBtn.disabled = true;
  sendBtn.textContent = "보내는 중";
  $("q-result").hidden = true;
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    showResult("문의가 접수되었습니다. 담당자가 확인하고 연락드리겠습니다.");
  } catch {
    // 전송에 실패하면 적은 내용을 그대로 두고 메일 앱으로 보내는 방법을 안내
    const body = [...form.querySelectorAll(".f")]
      .map((f) => [f.querySelector("label").firstChild.textContent.replace("(선택)", "").trim(), f.querySelector("input, textarea").value.trim()])
      .filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\r\n");
    showResult("문의를 보내지 못했습니다. 잠시 뒤 다시 시도하시거나 이메일로 보내 주세요.",
      `mailto:carescience0602@gmail.com?subject=${encodeURIComponent("도입 문의")}&body=${encodeURIComponent(body)}`);
  } finally {
    sending = sendBtn.disabled = false;
    sendBtn.textContent = "문의 메일 보내기";
  }
});
