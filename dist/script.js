// FUNGSI MEMBUKA & MENUTUP MENU SAMPING (HAMBURGER)
function toggleMenu() {
  const sideMenu = document.getElementById("side-menu");
  sideMenu.classList.toggle("open");
}

// FUNGSI NAVIGASI PINDAH HALAMAN (SINGLE PAGE APPLICATION)
function switchPage(targetPageId) {
  // 1. Ambil semua elemen halaman yang ada
  const allPages = document.querySelectorAll('.page-section');
  
  // 2. Sembunyikan semuanya dengan menghapus class "active"
  allPages.forEach(page => {
    page.classList.remove('active');
  });
  
  // 3. Tampilkan hanya halaman yang dituju
  const targetPage = document.getElementById(targetPageId);
  if(targetPage) {
    targetPage.classList.add('active');
  }
  
  // 4. Tutup menu samping otomatis setelah diklik
  const sideMenu = document.getElementById("side-menu");
  sideMenu.classList.remove("open");
  
  // 5. Gulir layar otomatis kembali ke bagian paling atas
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// FUNGSI UNTUK MENUTUP POP-UP
function closePopup() {
  document.getElementById("promo-popup").classList.remove("active");
}

// MEMUNCULKAN POP-UP OTOMATIS SAAT WEB DIBUKA
// Gunakan setTimeout untuk memberi jeda (misal 1000ms = 1 detik) agar terlihat lebih halus
window.addEventListener("DOMContentLoaded", function() {
  setTimeout(function() {
    const popup = document.getElementById("promo-popup");
    if(popup) {
      popup.classList.add("active");
    }
  }, 1000); 
}); 

function startCountdown() {
  // Atur tanggal target di sini (10 Juli 2026)
  const countDownDate = new Date("July 10, 2026 23:59:59").getTime();

  const timerInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    // Jika waktu sudah habis, hentikan timer dan jadikan 00
    if (distance < 0) {
      clearInterval(timerInterval);
      document.getElementById("days").innerText = "00";
      document.getElementById("hours").innerText = "00";
      document.getElementById("minutes").innerText = "00";
      document.getElementById("seconds").innerText = "00";
      document.querySelector(".countdown-title").innerText = "PENDAFTARAN TELAH DITUTUP";
      return;
    }

    // Perhitungan matematika untuk hari, jam, menit, detik
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Tampilkan di HTML (padStart digunakan agar angka satuan ditambahkan '0' di depannya)
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
  }, 1000); // Update setiap 1 detik
}

// Jalankan fungsinya
startCountdown();

// =========================================
// LOGIKA POP-UP REPORT CENTER
// =========================================
function openReportPopup() {
  document.getElementById("report-popup").classList.add("active");
}

function closeReportPopup() {
  document.getElementById("report-popup").classList.remove("active");
}