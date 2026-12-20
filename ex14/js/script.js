const kyQuan = [
  { ten: '1. Vịnh Hạ Long', anh: 'images/1-vinh-ha-long.jpg', moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.' },
  { ten: '2. Hang Sơn Đoòng', anh: 'images/2-son-doong.jpg', moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.' },
  { ten: '3. Thác Bản Giốc', anh: 'images/3-thac-ban-gioc.jpg', moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.' },
  { ten: '4. Fansipan', anh: 'images/4-fansipan.jpg', moTa: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.' },
  { ten: '5. Đồng bằng sông Cửu Long', anh: 'images/5-mekong.jpg', moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.' },
  { ten: '6. Động Phong Nha', anh: 'images/6-phong-nha.jpg', moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.' }
];

document.getElementById('danh-sach').innerHTML = kyQuan.map(item => `
  <article class="the">
    <img src="${item.anh}" alt="${item.ten}">
    <h2>${item.ten}</h2>
    <p>${item.moTa}</p>
  </article>
`).join('');
