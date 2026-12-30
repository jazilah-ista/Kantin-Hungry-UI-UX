document.getElementById("formMasuk").addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const akun = ambilAkun();

    if (!akun) return toast("Akun belum terdaftar!", "gagal");
    if (email !== akun.email || password !== akun.password) {
        return toast("Email atau password salah!", "gagal");
    }

    const role = akun.role.toLowerCase();
    if (role !== "admin" && role !== "penjual") return toast("Role tidak ditemukan", "gagal");

    // Simpan data user yang sedang aktif
    localStorage.setItem("namaUser", akun.nama);
    localStorage.setItem("emailUser", akun.email);
    localStorage.setItem("teleponUser", akun.telepon);
    localStorage.setItem("roleUser", akun.role);

    pindahDenganPesan(halamanBeranda(), "Login berhasil!");
});

document.getElementById("btnLupa").addEventListener("click", () => {
    toast("Fitur lupa password belum tersedia.");
});
