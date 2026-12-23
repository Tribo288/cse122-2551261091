// Tương tác nhỏ cho nút thêm bài tập và menu điều hướng.
const addButton = document.getElementById("addAssignment");
const message = document.getElementById("dashboardMessage");

addButton.addEventListener("click", () => {
  message.textContent = "Chức năng thêm bài tập đã sẵn sàng để kết nối với hệ thống quản lý.";
});

document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".sidebar .nav-link").forEach((item) => {
      item.classList.remove("active");
      item.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
});
