let viec = [
  { ten: 'Đọc chương HTML5 cơ bản', done: true },
  { ten: 'Làm bài tập CSS Grid', done: false },
  { ten: 'Quay video OBS nộp bài', done: false }
];

const dsEl = document.getElementById('ds-viec');
const thongKeEl = document.getElementById('thong-ke');

function render() {
  dsEl.innerHTML = '';
  viec.forEach((item, i) => {
    const li = document.createElement('li');
    if (item.done) li.classList.add('done');

    const oKiem = document.createElement('div');
    oKiem.className = 'o-kiem';
    oKiem.onclick = () => { viec[i].done = !viec[i].done; render(); };

    const ten = document.createElement('span');
    ten.className = 'ten-viec';
    ten.textContent = item.ten;
    ten.onclick = () => { viec[i].done = !viec[i].done; render(); };

    const nutXoa = document.createElement('button');
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';
    nutXoa.onclick = () => { viec.splice(i, 1); render(); };

    li.append(oKiem, ten, nutXoa);
    dsEl.appendChild(li);
  });
  const chuaXong = viec.filter(v => !v.done).length;
  thongKeEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

document.getElementById('form-todo').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('nhap-viec');
  const text = input.value.trim();
  if (!text) return;
  viec.push({ ten: text, done: false });
  input.value = '';
  render();
});

render();
