// Halaman operasional penjual
const searchInput = document.getElementById("searchInput");
const tombolStatus = document.querySelectorAll(".chip[data-status]");
let filterAktif = "semua";

// "Baru masuk" ikut dihitung sebagai "Diproses" pada filter
const kelompok = status => (status === "dibuat" ? "diproses" : status);

function renderDaftar() {
    const wadah = document.getElementById("orderList");
    const daftar = ambilSemuaPesanan();
    const kosong = pesan => (wadah.innerHTML = `<p class="kartu col-span-full p-10 text-center text-pudar">${pesan}</p>`);

    if (!daftar.length) return kosong("Belum ada pesanan masuk di sistem.");

    const status = ambilStatus();
    const nomor = nomorPesanan();
    const cocok =
        (filterAktif === "semua" || filterAktif === kelompok(status)) &&
        nomor.toLowerCase().includes(searchInput.value.trim().toLowerCase());

    if (!cocok) return kosong("Pesanan tidak ditemukan dengan filter ini.");

    wadah.innerHTML = `
        <a href="CekStatus.html" class="nota block p-5">
            <div class="flex items-center justify-between gap-2">
                <h2 class="text-2xl font-extrabold text-navy">${nomor}</h2>
                ${badgeStatus(status)}
            </div>
            <ul class="putus mt-3 py-2">
                ${daftar.map(item => `<li class="flex justify-between py-1"><span>${amankan(item.nama)}</span><b>${item.jumlah}x</b></li>`).join("")}
            </ul>
            <div class="putus flex items-center justify-between pt-3">
                <span class="text-sm text-pudar">Hari ini</span>
                <span class="judul text-xl font-extrabold text-navy">${rupiah(totalHarga(daftar))}</span>
            </div>
        </a>`;
}

tombolStatus.forEach(tombol => {
    tombol.addEventListener("click", () => {
        filterAktif = tombol.dataset.status;
        tombolStatus.forEach(t => t.setAttribute("aria-pressed", t === tombol));
        renderDaftar();
    });
});

searchInput.addEventListener("input", renderDaftar);
renderDaftar();
