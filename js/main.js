// 휴대폰 메뉴
const nav = document.getElementById("nav");
const menuBtn = document.querySelector(".menu-btn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "닫기" : "메뉴";
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.querySelector(".header").addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuBtn.focus();
  }
});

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
