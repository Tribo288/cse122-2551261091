const hoTen = document.getElementById('ho-ten');
const email = document.getElementById('email');
const matKhau = document.getElementById('mat-khau');
const xacNhan = document.getElementById('xac-nhan');

function setTrangThai(input, tbId, ok, msg) {
  const tb = document.getElementById(tbId);
  input.className = ok ? 'ok' : 'loi';
  tb.className = 'tb ' + (ok ? 'ok' : 'loi');
  tb.textContent = ok ? '✓ Hợp lệ' : '✗ ' + msg;
  return ok;
}

function kiemTraHoTen() {
  const val = hoTen.value.trim();
  if (val.length < 2) return setTrangThai(hoTen, 'tb-ho-ten', false, 'Họ và tên phải có ít nhất 2 ký tự');
  return setTrangThai(hoTen, 'tb-ho-ten', true);
}

function kiemTraEmail() {
  const val = email.value.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(val)) return setTrangThai(email, 'tb-email', false, 'Email không hợp lệ (thiếu tên miền)');
  return setTrangThai(email, 'tb-email', true);
}

function kiemTraMatKhau() {
  if (matKhau.value.length < 6) return setTrangThai(matKhau, 'tb-mat-khau', false, 'Mật khẩu phải có ít nhất 6 ký tự');
  return setTrangThai(matKhau, 'tb-mat-khau', true);
}

function kiemTraXacNhan() {
  if (!xacNhan.value) return setTrangThai(xacNhan, 'tb-xac-nhan', false, 'Vui lòng nhập lại mật khẩu');
  if (xacNhan.value !== matKhau.value) return setTrangThai(xacNhan, 'tb-xac-nhan', false, 'Mật khẩu xác nhận không khớp');
  return setTrangThai(xacNhan, 'tb-xac-nhan', true);
}

hoTen.addEventListener('input', kiemTraHoTen);
email.addEventListener('input', kiemTraEmail);
matKhau.addEventListener('input', () => { kiemTraMatKhau(); if (xacNhan.value) kiemTraXacNhan(); });
xacNhan.addEventListener('input', kiemTraXacNhan);

document.getElementById('form-dk').addEventListener('submit', e => {
  e.preventDefault();
  const ok1 = kiemTraHoTen();
  const ok2 = kiemTraEmail();
  const ok3 = kiemTraMatKhau();
  const ok4 = kiemTraXacNhan();
  if (ok1 && ok2 && ok3 && ok4) {
    alert('Đăng ký thành công!');
  }
});
