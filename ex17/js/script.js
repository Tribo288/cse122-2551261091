const form = document.getElementById("form-dang-ky");
const fields = {
  name: document.getElementById("ho-ten"),
  email: document.getElementById("email"),
  password: document.getElementById("mat-khau"),
  confirmation: document.getElementById("xac-nhan-mat-khau")
};

function setResult(field, message, isValid) {
  const messageElement = document.getElementById(`tb-${field.id}`);
  field.classList.remove("loi", "ok");
  messageElement.classList.remove("loi", "ok");

  field.classList.add(isValid ? "ok" : "loi");
  messageElement.classList.add(isValid ? "ok" : "loi");
  messageElement.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
}

function validateName() {
  const value = fields.name.value.trim();
  const isValid = value.length >= 2;
  setResult(
    fields.name,
    value ? "Họ và tên phải có ít nhất 2 ký tự" : "Họ và tên không được để trống",
    isValid
  );
  return isValid;
}

function validateEmail() {
  const value = fields.email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailPattern.test(value);
  setResult(
    fields.email,
    value ? "Email không đúng định dạng" : "Email không được để trống",
    isValid
  );
  return isValid;
}

function validatePassword() {
  const value = fields.password.value;
  const isValid = value.length >= 6;
  setResult(
    fields.password,
    value ? "Mật khẩu phải có ít nhất 6 ký tự" : "Mật khẩu không được để trống",
    isValid
  );
  return isValid;
}

function validateConfirmation() {
  const value = fields.confirmation.value;
  let message = "Xác nhận mật khẩu không được để trống";

  if (value && value !== fields.password.value) {
    message = "Mật khẩu xác nhận không khớp";
  }

  const isValid = value.length > 0 && value === fields.password.value;
  setResult(fields.confirmation, message, isValid);
  return isValid;
}

const validators = {
  "ho-ten": validateName,
  email: validateEmail,
  "mat-khau": validatePassword,
  "xac-nhan-mat-khau": validateConfirmation
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = Object.values(validators).map((validate) => validate());

  if (results.every(Boolean)) {
    form.reset();
    Object.values(fields).forEach((field) => {
      field.classList.remove("loi", "ok");
      document.getElementById(`tb-${field.id}`).textContent = "";
      document.getElementById(`tb-${field.id}`).classList.remove("loi", "ok");
    });
  }
});

Object.values(fields).forEach((field) => {
  field.addEventListener("input", () => {
    validators[field.id]();

    if (field === fields.password && fields.confirmation.value) {
      validateConfirmation();
    }
  });
});
