function haiSo(n) {
  return [Math.floor(n / 10), n % 10];
}

function capNhat() {
  const now = new Date();
  const [h1, h2] = haiSo(now.getHours());
  const [m1, m2] = haiSo(now.getMinutes());
  const [s1, s2] = haiSo(now.getSeconds());

  document.getElementById('h1').src = `images/0${h1}.gif`;
  document.getElementById('h2').src = `images/0${h2}.gif`;
  document.getElementById('m1').src = `images/0${m1}.gif`;
  document.getElementById('m2').src = `images/0${m2}.gif`;
  document.getElementById('s1').src = `images/0${s1}.gif`;
  document.getElementById('s2').src = `images/0${s2}.gif`;

  const gio = now.getHours();
  const chao = document.getElementById('loi-chao');
  if (gio < 12) chao.textContent = 'Chào buổi sáng';
  else if (gio < 18) chao.textContent = 'Chào buổi chiều';
  else chao.textContent = 'Chào buổi tối';
}

capNhat();
setInterval(capNhat, 1000);
