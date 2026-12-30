// Halaman menu & keranjang
const searchInput = document.getElementById("searchInput");
const tombolKategori = document.querySelectorAll("[data-kategori].chip");
const keranjang = document.getElementById("keranjang");
const isiKeranjang = document.getElementById("isiKeranjang");
const btnBuka = document.getElementById("btnBukaKeranjang");
let kategoriAktif = "semua";

// ---------- Cari & filter ----------
function renderMenu() {
    const kata = searchInput.value.trim().toLowerCase();
    let terlihat = 0;

    document.querySelectorAll(".menu-item").forEach(item => {
        const cocok =
            (kategoriAktif === "semua" || item.dataset.kategori === kategoriAktif) &&
            item.dataset.nama.toLowerCase().includes(kata);
        item.hidden = !cocok;
        if (cocok) terlihat++;
    });

    document.getElementById("menuKosong").hidden = terlihat > 0;
}

searchInput.addEventListener("input", renderMenu);

tombolKategori.forEach(tombol => {
    tombol.addEventListener("click", () => {
        kategoriAktif = tombol.dataset.kategori;
        tombolKategori.forEach(t => t.setAttribute("aria-pressed", t === tombol));
        renderMenu();
    });
});

// ---------- Keranjang ----------
function ubahJumlah(nama, harga, selisih) {
    let daftar = ambilKeranjang();
    const item = daftar.find(menu => menu.nama === nama);

    if (item) item.jumlah += selisih;
    else if (selisih > 0) daftar.push({ nama, harga, jumlah: selisih });

    daftar = daftar.filter(menu => menu.jumlah > 0);
    localStorage.setItem(kunciKeranjang(), JSON.stringify(daftar));
    if (daftar.length) nomorPesanan(); // buat nomor pesanan bila belum ada
    renderKeranjang();
}

function renderKeranjang() {
    const daftar = ambilKeranjang();
    const jumlah = totalItem(daftar);
    keranjang.hidden = daftar.length === 0;

    document.getElementById("cartJumlah").textContent = `${jumlah} item`;
    document.getElementById("cartHarga").textContent = rupiah(totalHarga(daftar));
    document.getElementById("ringkasKeranjang").textContent = `${jumlah} item, ${rupiah(totalHarga(daftar))}`;
    document.getElementById("cartMenu").innerHTML = daftar.map(item => `
        <li class="flex items-center gap-3 py-3">
            <div class="min-w-0 flex-1">
                <p class="font-semibold">${amankan(item.nama)}</p>
                <p class="text-sm text-pudar">${rupiah(item.harga)}</p>
            </div>
            <button type="button" class="btn btn-garis !min-h-8 h-8 w-8 !p-0" data-nama="${amankan(item.nama)}" data-selisih="-1" aria-label="Kurangi ${amankan(item.nama)}">−</button>
            <b class="w-5 text-center">${item.jumlah}</b>
            <button type="button" class="btn btn-utama !min-h-8 h-8 w-8 !p-0" data-nama="${amankan(item.nama)}" data-selisih="1" aria-label="Tambah ${amankan(item.nama)}">+</button>
        </li>`).join("");
}

document.querySelectorAll(".btn-tambah").forEach(tombol => {
    tombol.addEventListener("click", () => {
        const { nama, harga } = tombol.closest(".menu-item").dataset;
        ubahJumlah(nama, Number(harga), 1);
        toast(`${nama} masuk keranjang`);
    });
});

document.getElementById("cartMenu").addEventListener("click", event => {
    const tombol = event.target.closest("[data-selisih]");
    if (tombol) ubahJumlah(tombol.dataset.nama, 0, Number(tombol.dataset.selisih));
});

btnBuka.addEventListener("click", () => {
    const tertutup = isiKeranjang.classList.toggle("hidden");
    btnBuka.setAttribute("aria-expanded", !tertutup);
});

// Beri ruang agar keranjang mengambang tidak menutupi menu terakhir
document.querySelector("main").classList.add("!pb-44", "xl:!pb-12");

renderKeranjang();
