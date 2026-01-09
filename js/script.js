// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
  // --- 1. LOGIKA GREETING WAKTU ---
  // Cari elemen dengan ID 'greeting-waktu'
  const greetingElement = document.getElementById("greeting-waktu");

  // Jika elemen ditemukan, jalankan logika
  if (greetingElement) {
    const date = new Date();
    const hour = date.getHours(); // Ambil jam (0-23)
    let greeting = "";

    // Tentukan salam berdasarkan jam
    if (hour >= 4 && hour < 11) {
      greeting = "Selamat Pagi";
    } else if (hour >= 11 && hour < 15) {
      greeting = "Selamat Siang";
    } else if (hour >= 15 && hour < 18) {
      greeting = "Selamat Sore";
    } else {
      greeting = "Selamat Malam";
    }

    // Tampilkan hasil ke layar
    greetingElement.innerText = greeting;

    // Debugging: Cek di console browser (F12) jika tidak muncul
    console.log("Jam sekarang: " + hour + ", Salam: " + greeting);
  } else {
    console.error("ID 'greeting-waktu' tidak ditemukan!");
  }

  // --- 2. BACK TO TOP BUTTON ---
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        backToTop.style.display = "block";
      } else {
        backToTop.style.display = "none";
      }
    });

    backToTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
