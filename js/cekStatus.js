// Halaman cek status
const TAHAP = ["dibuat", "diproses", "selesai"];
const inputNomor = document.getElementById("nomorPesanan");

function renderTimeline(status) {
    const posisi = TAHAP.indexOf(status);
    const penjual = adalahPenjual();

    document.getElementById("timeline").innerHTML = TAHAP.map((id, i) => {
        const lewat = i < posisi || (i === posisi && status === "selesai");
        const aktif = i === posisi && !lewat;
        const bulat = lewat ? "bg-daun text-white" : aktif ? "bg-kuning text-navy" : "bg-latar text-pudar";
        const garis = i < TAHAP.length - 1
            ? `<span class="absolute left-[19px] top-10 bottom-0 w-0.5 ${i < posisi ? "bg-daun" : "bg-garis"}"></span>`
            : "";
        const tag = penjual ? "button" : "div";

        return `
            <li class="relative ${i < TAHAP.length - 1 ? "pb-6" : ""}">
                ${garis}
                <${tag} ${penjual ? `type="button" data-status="${id}"` : ""} class="flex w-full gap-4 text-left ${penjual ? "rounded-xl hover:bg-latar" : ""}" ${aktif ? 'aria-current="step"' : ""}>
                    <span class="grid h-10 w-10 flex-none place-items-center rounded-full ${bulat}">
                        ${ikon(lewat ? "check" : ["send", "skillet", "shopping_bag"][i], "!text-xl")}
                    </span>
                    <span>
                        <b class="block ${lewat || aktif ? "" : "text-pudar"}">${STATUS[id].judul}</b>
                        <span class="text-sm text-pudar">${STATUS[id].ket}</span>
                    </span>
                </${tag}>
            </li>`;
    }).join("");

    document.getElementById("labelStatus").innerHTML = pesananTampil().length ? badgeStatus(status) : "";
    document.getElementById("pesanDibatalkan").hidden = status !== "batal";
}

function renderRincian(daftar) {
    document.getElementById("listPesanan").innerHTML = daftar.map(item => `
        <li class="flex justify-between gap-3 py-3">
            <span><b class="block">${amankan(item.nama)}</b><span class="text-sm text-pudar">Jumlah: ${item.jumlah}</span></span>
            <b class="text-navy">${rupiah(item.harga * item.jumlah)}</b>
        </li>`).join("");
    document.getElementById("totalHarga").textContent = rupiah(totalHarga(daftar));
    document.getElementById("barisTotal").hidden = false;
    document.getElementById("petunjukNota").hidden = true;
}

function ubahStatus(statusBaru) {
    if (!adalahPenjual()) return toast("Hanya penjual yang dapat mengubah status!", "gagal");

    localStorage.setItem("statusPesanan", statusBaru);
    renderTimeline(statusBaru);
    toast("Status diubah menjadi: " + STATUS[statusBaru].label);
}

document.getElementById("formCek").addEventListener("submit", event => {
    event.preventDefault();
    const daftar = pesananTampil();

    if (!daftar.length) return toast("Belum ada pesanan di dalam sistem!", "gagal");
    if (inputNomor.value.trim().toUpperCase() !== nomorPesanan()) {
        return toast("Nomor pesanan tidak ditemukan.", "gagal");
    }

    renderRincian(daftar);
    renderTimeline(ambilStatus());
    toast("Pesanan ditemukan!");
});

document.getElementById("timeline").addEventListener("click", event => {
    const tombol = event.target.closest("[data-status]");
    if (tombol) ubahStatus(tombol.dataset.status);
});

document.getElementById("btnBatal").addEventListener("click", () => ubahStatus("batal"));
document.getElementById("btnBatal").hidden = !adalahPenjual();
document.getElementById("petunjukPenjual").hidden = !adalahPenjual();

inputNomor.value = nomorPesanan();
document.getElementById("nomorNota").textContent = nomorPesanan();
renderTimeline(ambilStatus());
