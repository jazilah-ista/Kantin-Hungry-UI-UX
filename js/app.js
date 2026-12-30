// =====================================================
// KANTIN HUNGRY - logika yang dipakai bersama
// =====================================================

const STATUS = {
    dibuat:   { label: "Baru masuk", judul: "Pesanan dibuat",  ket: "Pesanan berhasil dikirim ke kantin." },
    diproses: { label: "Diproses",   judul: "Sedang diproses", ket: "Makanan/minuman sedang disiapkan oleh penjual." },
    selesai:  { label: "Selesai",    judul: "Selesai",         ket: "Pesanan siap diambil atau sudah selesai." },
    batal:    { label: "Batal",      judul: "Dibatalkan",      ket: "Pesanan ini dibatalkan oleh pihak kantin." }
};

// ---------- Penyimpanan ----------
function bacaJSON(kunci, bawaan) {
    try {
        return JSON.parse(localStorage.getItem(kunci)) ?? bawaan;
    } catch {
        return bawaan;
    }
}

const ambilAkun = () => bacaJSON("user", null);
const ambilRole = () => (localStorage.getItem("roleUser") || "").toLowerCase();
const adalahPenjual = () => ambilRole() === "penjual";
const halamanBeranda = () => (adalahPenjual() ? "DasboardPenjual.html" : "Dasboard.html");

// ---------- Pesanan ----------
const kunciKeranjang = () => `pesanan_${ambilAkun()?.nama || "guest"}`;
const ambilKeranjang = () => bacaJSON(kunciKeranjang(), []);
const ambilStatus = () => localStorage.getItem("statusPesanan") || "dibuat";

// Gabungan pesanan semua pembeli, untuk sisi penjual.
function ambilSemuaPesanan() {
    const gabungan = new Map();
    Object.keys(localStorage)
        .filter(kunci => kunci.startsWith("pesanan_"))
        .flatMap(kunci => bacaJSON(kunci, []))
        .forEach(item => {
            const ada = gabungan.get(item.nama);
            if (ada) ada.jumlah += item.jumlah;
            else gabungan.set(item.nama, { ...item });
        });
    return [...gabungan.values()];
}

// Penjual melihat semua pesanan, pembeli hanya miliknya.
const pesananTampil = () => (adalahPenjual() ? ambilSemuaPesanan() : ambilKeranjang());

function nomorPesanan() {
    let nomor = localStorage.getItem("nomorPesanan");
    if (!nomor) {
        nomor = "#KH-" + Math.floor(1000 + Math.random() * 9000);
        localStorage.setItem("nomorPesanan", nomor);
    }
    return nomor;
}

// ---------- Format ----------
const rupiah = angka => "Rp " + angka.toLocaleString("id-ID");
const totalHarga = daftar => daftar.reduce((jml, item) => jml + item.harga * item.jumlah, 0);
const totalItem = daftar => daftar.reduce((jml, item) => jml + item.jumlah, 0);
const ringkasan = daftar => daftar.map(item => `${item.nama} (${item.jumlah}x)`).join(", ");
const amankan = teks => String(teks).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const badgeStatus = status => `<span class="status status-${status}">${STATUS[status].label}</span>`;
const ikon = (nama, kelas = "") => `<span class="material-symbols-outlined ${kelas}" aria-hidden="true">${nama}</span>`;

// ---------- Pemberitahuan (pengganti alert) ----------
function toast(pesan, jenis = "info") {
    document.querySelector(".toast")?.remove();
    const el = document.createElement("div");
    el.className = `toast ${jenis}`;
    el.setAttribute("role", jenis === "gagal" ? "alert" : "status");
    el.textContent = pesan;
    document.body.append(el);
    setTimeout(() => el.remove(), 2800);
}

// Simpan pesan untuk ditampilkan setelah pindah halaman.
function pindahDenganPesan(tujuan, pesan) {
    sessionStorage.setItem("pesanKilat", pesan);
    window.location.href = tujuan;
}

const pesanKilat = sessionStorage.getItem("pesanKilat");
if (pesanKilat) {
    sessionStorage.removeItem("pesanKilat");
    toast(pesanKilat);
}

// ---------- Tombol lihat/sembunyikan password ----------
document.querySelectorAll("[data-mata]").forEach(tombol => {
    tombol.addEventListener("click", () => {
        const input = document.getElementById(tombol.dataset.mata);
        const tampil = input.type === "password";
        input.type = tampil ? "text" : "password";
        tombol.firstElementChild.textContent = tampil ? "visibility_off" : "visibility";
        tombol.setAttribute("aria-label", tampil ? "Sembunyikan password" : "Tampilkan password");
    });
});

// ---------- Kerangka halaman: sidebar, header, navigasi bawah ----------
function pasangKerangka() {
    const { halaman, judul } = document.body.dataset;
    if (!halaman) return; // halaman masuk & daftar tidak memakai kerangka

    if (!ambilAkun() || !ambilRole()) {
        window.location.replace("login.html");
        return;
    }

    const menu = [
        { id: "beranda", teks: "Beranda", ikon: "home", url: halamanBeranda() },
        adalahPenjual()
            ? { id: "kedua", teks: "Operasional", ikon: "store", url: "OperasionalPenjual.html" }
            : { id: "kedua", teks: "Pesanan", ikon: "restaurant_menu", url: "Pesanan.html" },
        { id: "status", teks: "Status", ikon: "receipt_long", url: "CekStatus.html" },
        { id: "akun", teks: "Akun", ikon: "person", url: "Profil.html" }
    ];

    const tautan = kelas => menu.map(m => `
        <a href="${m.url}" class="${kelas}" ${m.id === halaman ? 'aria-current="page"' : ""}>
            ${ikon(m.ikon)}<span>${m.teks}</span>
        </a>`).join("");

    // Dari beranda, tombol kembali menuju halaman masuk (sama seperti versi awal).
    const tujuanKembali = halaman === "beranda" ? "login.html" : halamanBeranda();

    document.body.insertAdjacentHTML("afterbegin", `
        <aside class="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col bg-navy p-5">
            <img src="assets/logo.png" alt="Kantin Hungry" class="w-44 mx-auto -my-3">
            <nav class="mt-8 flex flex-col gap-1.5" aria-label="Menu utama">${tautan("menu-samping")}</nav>
            <p class="mt-auto px-2 text-sm text-blue-200">Masuk sebagai<br>
                <b class="text-white">${amankan(localStorage.getItem("namaUser") || "User")}</b></p>
        </aside>
        <header class="sticky top-0 z-30 lg:ml-64 flex h-16 items-center gap-3 border-b border-garis bg-white px-4 lg:px-8">
            <a href="${tujuanKembali}" class="btn btn-ikon lg:hidden" aria-label="Kembali">${ikon("arrow_back")}</a>
            <p class="judul text-xl font-bold text-navy">${judul}</p>
            <a href="CekStatus.html" class="btn btn-ikon btn-garis ml-auto" aria-label="Lihat status pesanan">${ikon("notifications")}</a>
        </header>
        <nav class="lg:hidden fixed inset-x-0 bottom-0 z-40 flex border-t border-garis bg-white" aria-label="Menu utama">
            ${tautan("menu-bawah")}
        </nav>`);
}

pasangKerangka();
