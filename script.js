/* ========================= script.js ========================= */
const properti = [
  {
   
  },
  {
    nama: "Apartemen City View",
    lokasi: "Bandung",
    kamar: 3,
    kamarMandi: 2,
    harga: 15515000,
    img: "https://source.unsplash.com/400x300/?apartment,night",
  },
  {
    nama: "Apartemen Ocean Sky",
    lokasi: "Bali",
    kamar: 2,
    kamarMandi: 1,
    harga: 15515000,
    img: "https://source.unsplash.com/400x300/?apartment,beach",
  },
];

const propertyList = document.getElementById("propertyList");

function tampilkanProperti() {
  propertyList.innerHTML = properti
    .map(
      (p) => `
    <div class='card'>
      <img src='${p.img}' alt='${p.nama}' />
      <div class='card-content'>
        <h3>${p.nama}</h3>
        <p>${p.lokasi}</p>
        <p>${p.kamar} kamar tidur • ${p.kamarMandi} kamar mandi</p>
        <p class='price'>Rp ${p.harga.toLocaleString()}</p>
      </div>
    </div>`
    )
    .join("");
}

tampilkanProperti();

// Fungsi pencarian sederhana
document.getElementById("searchBtn").addEventListener("click", () => {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const hasil = properti.filter((p) => p.nama.toLowerCase().includes(keyword));
  if (hasil.length > 0) {
    propertyList.innerHTML = hasil
      .map(
        (p) => `
      <div class='card'>
        <img src='${p.img}' alt='${p.nama}' />
        <div class='card-content'>
          <h3>${p.nama}</h3>
          <p>${p.lokasi}</p>
          <p>${p.kamar} kamar tidur • ${p.kamarMandi} kamar mandi</p>
          <p class='price'>Rp ${p.harga.toLocaleString()}</p>
        </div>
      </div>`
      )
      .join("");
  } else {
    propertyList.innerHTML = `<p>Tidak ada hasil untuk \"${keyword}\"</p>`;
  }
});
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cards = document.querySelectorAll(".apartemen-card");

function filterApartemen() {
  const keyword = searchInput.value.toLowerCase();
  cards.forEach((card) => {
    const nama = card.querySelector("h3").textContent.toLowerCase();
    const lokasi = card.querySelector("p").textContent.toLowerCase();
    if (nama.includes(keyword) || lokasi.includes(keyword)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Saat tombol diklik
searchBtn.addEventListener("click", filterApartemen);

// Saat mengetik langsung
searchInput.addEventListener("keyup", filterApartemen);
