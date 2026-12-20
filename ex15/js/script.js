const phepTinhEl = document.getElementById('phep-tinh');
const ketQuaEl = document.getElementById('ket-qua');
let bieuThuc = '';

document.querySelectorAll('.ban-phim button').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.val;
    if (val === 'C') {
      bieuThuc = '';
      phepTinhEl.textContent = '';
      ketQuaEl.textContent = '0';
    } else if (val === '=') {
      try {
        if (!/^[0-9+\-*/().%\s]+$/.test(bieuThuc)) throw new Error('Invalid');
        const kq = Function('"use strict";return (' + bieuThuc + ')')();
        ketQuaEl.textContent = Number.isFinite(kq) ? kq : 'Lỗi';
      } catch {
        ketQuaEl.textContent = 'Lỗi';
      }
    } else {
      bieuThuc += val;
      phepTinhEl.textContent = bieuThuc;
    }
  });
});
