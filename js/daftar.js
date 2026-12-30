document.getElementById("formDaftar").addEventListener("submit", event => {
    event.preventDefault();

    const nilai = id => document.getElementById(id).value;
    const user = {
        nama: nilai("nama").trim(),
        email: nilai("email").trim(),
        telepon: nilai("telepon").trim(),
        password: nilai("password"),
        role: nilai("role"),
        foto: ""
    };
    const konfirmasi = nilai("konfirmasiPassword");

    if (!user.nama || !user.email || !user.telepon || !user.password || !konfirmasi) {
        return toast("Semua data harus diisi!", "gagal");
    }
    if (!document.getElementById("email").checkValidity()) {
        return toast("Format email belum benar.", "gagal");
    }
    if (!user.role) return toast("Pilih role terlebih dahulu!", "gagal");
    if (user.password !== konfirmasi) return toast("Konfirmasi password tidak cocok!", "gagal");

    localStorage.setItem("user", JSON.stringify(user));
    pindahDenganPesan("login.html", "Pendaftaran berhasil!");
});
