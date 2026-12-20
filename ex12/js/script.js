const form = document.getElementById('form-lich');
const loiChao = document.getElementById('loi-chao');

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) loiChao.textContent = 'Chào buổi sáng!';
  else if (gio < 18) loiChao.textContent = 'Chào buổi chiều!';
  else loiChao.textContent = 'Chào buổi tối!';
}

function inLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);
  const thu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
  document.getElementById('hien-nam').textContent = date.getFullYear();
  document.getElementById('hien-thang').textContent = 'Tháng ' + (date.getMonth() + 1);
  document.getElementById('hien-ngay').textContent = date.getDate();
  document.getElementById('hien-thu').textContent = thu;
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const ngay = parseInt(document.getElementById('in-ngay').value, 10);
  const thang = parseInt(document.getElementById('in-thang').value, 10);
  const nam = parseInt(document.getElementById('in-nam').value, 10);
  inLich(ngay, thang, nam);
});

capNhatLoiChao();
inLich(24, 12, 2026);
