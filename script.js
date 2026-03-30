// Soal A1 – Tombol 'Pesan Sekarang' Tidak Bisa Diklik

const btnPesan = document.querySelector('.banner-btn');

btnPesan.addEventListener('click', function(e) {
  e.preventDefault();
  alert('Promo aktif! Ongkir gratis untuk pesanan pertama Anda.');
});

/* Penjelasan : Pada kode awal class yang dicari adalah ".banner-buttons", namun pada html classnya adalah ".banner-btn".
karena class tidak ditemukan variable btnPesan bernilai null dan muncul error pada console
**/

// Soal A2 – Teks Judul Banner Tidak Berubah

const judulBanner = document.querySelector('.banner-text h2');

judulBanner.innerText = '🎉 Promo Spesial Hari Ini!';

/*  Penjelasan : Pada kode awal, kode mencari element berdasarkan ID "promo-heading" (document.getElementById('promo-heading')).
namun bagian heading pada banner (h2) di class banner-text tidak memiliki ID sehingga muncul error pada console dan 
teks judul banner nya gak berubah.
**/

// Soal A3 – Penghitung Kartu Restoran Tidak Akurat

const cards = document.querySelectorAll('.restaurant-card');

let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
}

console.log('Jumlah restoran: ' + total);

/* Penjelasan : 
Bug 1 : Terdapat Typo pada selector dimana pada kode awal selector mencari class ".restaurant-cards". namun pada html class yang benar
        adalah ".restaurant-card"
Bug 2 : Penggunaan operator yang salah (<=). perulangan menggunakan nodelist yang dimulai dari index 0, jika ada 6 kartu (length = 6) maka index
        pada nodelist adalah 0 - 5. kesalahan pada kode awal adalah menggunakan operator (<=) yang membuat loop berjalan hingga index 6 
        (Menghasilkan jumlah restoran : 7).
**/

// Soal B1 – Highlight Kategori Saat Diklik (Manipulasi DOM)

const categories = document.querySelectorAll(".category-item");

categories.forEach(function(item) {
  item.addEventListener("click", function() {

    // Menghapus active dari semua elemen kategori
    categories.forEach(function(elemen) {
      elemen.classList.remove("active");
    });

    // Menambah
    this.classList.add("active");
  });
});

// Soal B2 – Filter Restoran Berdasarkan Nama (Manipulasi DOM)

const searchInput = document.querySelector(".search-input");
const restaurantCards = document.querySelectorAll(".restaurant-card");

// Ngerun function setiap kali ada inputan
searchInput.addEventListener("input", function(event) {

  // Ngambil teks dari ketikan keyboard
  const keyboaord = event.target.value.toLowerCase();

  // Function Ngecek ke masing
  restaurantCards.forEach(function(card) {

    // Ngambil nama restaurant dari tag h3
    const restaurantName = card.querySelector("h3").innerText.toLowerCase();

    // Matching 
    if (restaurantName.includes(keyboaord)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }

  });

});

// Soal B3 – Form Mini Ulasan Restoran (Algoritma Sederhana)

const btnKirim = document.getElementById("btn-kirim-ulasan");
const inputNama = document.getElementById("nama-reviewer");
const inputUlasan = document.getElementById("isi-ulasan");
const pesanUlasan = document.getElementById("pesan-ulasan");

btnKirim.addEventListener("click", function() {
  // Ngambil Isi teks dan bersihin spasi
  const nama = inputNama.value.trim();
  const ulasan = inputUlasan.value.trim();

  // Validasi
  if (nama === "") {
    pesanUlasan.innerText= "Nama tidak boleh kosong!";
    pesanUlasan.style.color= "#ef4444";
  }
  else if (ulasan === "") {
    pesanUlasan.innerText= "Ulasan tidak boleh kosong!";
    pesanUlasan.style.color= "#ef4444";
  }
  else if (ulasan.length < 10) {
    pesanUlasan.innerText= "Ulasan terlalu singkat. Minimal 10 karakter.";
    pesanUlasan.style.color= "#f97316";
  }
  else {
    pesanUlasan.innerText= "Terima kasih, " + nama + "! Ulasanmu telah dikirim";
    pesanUlasan.style.color= "#22c55e";
  }

  // Ngosongin input jika data valid 
  inputNama.value="";
  inputUlasan.value="";
});



