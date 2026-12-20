const toggle = document.getElementById("cong-gat");
const status = document.getElementById("trang-thai");

toggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("toi");
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", isDark ? "Bật chế độ sáng" : "Bật chế độ tối");
  status.textContent = isDark
    ? "Đang là giao diện ở chế độ TỐI"
    : "Đang là giao diện ở chế độ SÁNG";
});
