// Beranda penjual
(function () {
    const daftar = ambilSemuaPesanan();
    const status = ambilStatus();
    const ada = daftar.length > 0;
    const isiTeks = (id, teks) => (document.getElementById(id).textContent = teks);

    isiTeks("sapaan", "Halo, " + (localStorage.getItem("namaUser") || "Penjual"));
    isiTeks("jumlahTotal", ada ? 1 : 0);
    isiTeks("jumlahPending", ada && status === "dibuat" ? 1 : 0);
    isiTeks("jumlahDiproses", ada && status === "diproses" ? 1 : 0);
    isiTeks("jumlahSelesai", ada && status === "selesai" ? 1 : 0);

    document.getElementById("pesananTerbaru").innerHTML = ada
        ? `<a href="CekStatus.html" class="kartu flex flex-wrap items-center gap-4 p-5 hover:border-navy">
               ${ikon("receipt_long", "rounded-xl bg-latar p-3 text-navy")}
               <div class="min-w-0 flex-1">
                   <p class="font-bold text-navy">${nomorPesanan()}</p>
                   <p class="text-sm text-pudar">${amankan(ringkasan(daftar))}</p>
               </div>
               ${badgeStatus(status)}
           </a>`
        : `<p class="kartu p-8 text-center text-pudar">Belum ada pesanan masuk.</p>`;
})();
