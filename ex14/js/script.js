const wonders = [
  {
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, là Di sản thiên nhiên thế giới, thuộc tỉnh Quảng Ninh.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/HaLongBay.JPG?width=1400",
    alt: "Phong cảnh núi đá vôi trên vịnh Hạ Long"
  },
  {
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, nằm tại tỉnh Quảng Bình.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Son%20Doong%20Cave%20by%20Daniel%20Burka.jpg?width=1400",
    alt: "Không gian rộng lớn bên trong hang Sơn Đoòng"
  },
  {
    name: "Thác Bản Giốc",
    description: "Một trong những thác nước hùng vĩ và đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ban%20Gioc%20Falls.jpg?width=1400",
    alt: "Thác nước Bản Giốc giữa núi rừng"
  },
  {
    name: "Fansipan",
    description: "Được mệnh danh là “Mái nhà Đông Dương”, cao 3.147 m, thuộc tỉnh Lào Cai.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Fansipan-vietnam.jpg?width=1400",
    alt: "Dãy núi Fansipan ở vùng Sa Pa"
  },
  {
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa lớn, nổi tiếng với miệt vườn trù phú và cảnh sông nước đặc trưng miền Nam.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mekong%20Delta%20River.jpg?width=1400",
    alt: "Sông nước vùng đồng bằng sông Cửu Long"
  },
  {
    name: "Động Phong Nha",
    description: "Sở hữu hệ thống hang động kỳ vĩ, thuộc Di sản thiên nhiên thế giới Phong Nha – Kẻ Bàng.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Phong%20nha%20cave.jpg?width=1400",
    alt: "Cửa hang và cảnh quan bên trong động Phong Nha"
  }
];

const wonderGrid = document.getElementById("wonder-grid");

wonders.forEach((wonder, index) => {
  const card = document.createElement("article");
  card.className = "the";

  const image = document.createElement("img");
  image.src = wonder.image;
  image.alt = wonder.alt;
  image.loading = "lazy";
  image.referrerPolicy = "no-referrer";

  const title = document.createElement("h2");
  title.textContent = `${index + 1}. ${wonder.name}`;

  const description = document.createElement("p");
  description.textContent = wonder.description;

  card.append(image, title, description);
  wonderGrid.appendChild(card);
});
