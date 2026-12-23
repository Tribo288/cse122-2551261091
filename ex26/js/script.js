// Xử lý gửi và đặt lại biểu mẫu đăng ký CLB.
const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Kiểm tra các trường required và định dạng email.
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById("hoTen").value.trim();
  const maSv = document.getElementById("maSv").value.trim();
  const lop = document.getElementById("lop").value;
  const kyNang = form.querySelector('input[name="kn"]:checked')?.value ?? "";

  resultBox.textContent =
    `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  resultBox.classList.remove("d-none");
});

form.addEventListener("reset", () => {
  // Chờ trình duyệt khôi phục giá trị mặc định rồi ẩn thông báo.
  window.setTimeout(() => {
    resultBox.textContent = "";
    resultBox.classList.add("d-none");
  }, 0);
});
