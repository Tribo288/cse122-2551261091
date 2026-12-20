function capNhat() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  const h1 = Math.floor(h / 10);
  const h2 = h % 10;
  const m1 = Math.floor(m / 10);
  const m2 = m % 10;
  const s1 = Math.floor(s / 10);
  const s2 = s % 10;

  document.getElementById('h1').src = `images/0${h1}.gif`;
  document.getElementById('h1').alt = h1;
  document.getElementById('h2').src = `images/0${h2}.gif`;
  document.getElementById('h2').alt = h2;

  document.getElementById('m1').src = `images/0${m1}.gif`;
  document.getElementById('m1').alt = m1;
  document.getElementById('m2').src = `images/0${m2}.gif`;
  document.getElementById('m2').alt = m2;

  document.getElementById('s1').src = `images/0${s1}.gif`;
  document.getElementById('s1').alt = s1;
  document.getElementById('s2').src = `images/0${s2}.gif`;
  document.getElementById('s2').alt = s2;

  const loiChao = document.getElementById('loi-chao');
  if (h < 12) {
    loiChao.textContent = 'Chào buổi sáng';
  } else if (h < 18) {
    loiChao.textContent = 'Chào buổi chiều';
  } else {
    loiChao.textContent = 'Chào buổi tối';
  }
}

capNhat();
setInterval(capNhat, 1000);
