document.addEventListener("DOMContentLoaded", () => {
    const introOverlay = document.getElementById('intro-overlay');
    const flame = document.getElementById('flame');
    const mainContent = document.getElementById('main-content');

    // --- Fungsi untuk Meniup Lilin ---
    introOverlay.addEventListener('click', () => {
        // 1. Matikan api
        flame.classList.add('blown');

        // 2. Tunggu sebentar setelah api mati, lalu hilangkan overlay
        setTimeout(() => {
            introOverlay.classList.add('fade-out');
            
            // 3. Tampilkan konten utama
            mainContent.classList.remove('hidden');
            mainContent.classList.add('visible');
            
            // 4. Jalankan Confetti Ulang Tahun saat konten muncul
            runBirthdayConfetti();

        }, 800); // Waktu tunggu setelah klik sebelum overlay hilang
    });


    // --- Setup Modal Surat (Sama seperti sebelumnya) ---
    const modal = document.getElementById("popupModal");
    const btnPopup = document.querySelector(".btn-popup");
    const span = document.getElementsByClassName("close")[0];

    btnPopup.onclick = function() {
        modal.style.display = "block";
        // Tambahan confetti kecil saat buka surat
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#ff6b81', '#ffd166', '#a2d2ff']
        });
    }

    span.onclick = function() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});

// --- Fungsi Confetti Ulang Tahun yang Meriah ---
function runBirthdayConfetti() {
    const duration = 3000; // Durasi confetti 3 detik
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Confetti dari kiri dan kanan bawah dengan warna-warni ultah
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#ff6b81', '#ffd166', '#a2d2ff', '#6bcf75']
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#ff6b81', '#ffd166', '#a2d2ff', '#6bcf75']
        }));
    }, 250);
}