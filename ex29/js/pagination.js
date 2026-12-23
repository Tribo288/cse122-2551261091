// Chuyển trạng thái trang đang chọn cho thanh phân trang.
const pagination = document.getElementById("pagination");
const pageStatus = document.getElementById("pageStatus");
let currentPage = 1;
const totalPages = 3;

function renderPagination() {
  pagination.querySelectorAll(".page-item").forEach((item) => {
    const link = item.querySelector(".page-link");
    const value = link.dataset.page;
    const page = Number(value);
    item.classList.toggle("active", page === currentPage);
    item.classList.toggle("disabled",
      (value === "prev" && currentPage === 1) ||
      (value === "next" && currentPage === totalPages)
    );
    if (page === currentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  pageStatus.textContent = `Đang ở trang ${currentPage}`;
}

pagination.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-page]");
  if (!link) return;
  event.preventDefault();

  const value = link.dataset.page;
  if (value === "prev" && currentPage > 1) currentPage--;
  else if (value === "next" && currentPage < totalPages) currentPage++;
  else if (/^[1-3]$/.test(value)) currentPage = Number(value);

  renderPagination();
});

renderPagination();
