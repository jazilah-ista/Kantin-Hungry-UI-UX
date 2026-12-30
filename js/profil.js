// Halaman profil
const FOTO_BAWAAN = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#E3ECFF"/><circle cx="40" cy="31" r="14" fill="#0A2556"/><path d="M14 76c0-35 52-35 52 0z" fill="#0A2556"/></svg>'
);

const nama = localStorage.getItem("namaUser");
const email = localStorage.getItem("emailUser");

document.getElementById("namaUser").textContent = nama || "User";
document.getElementById("emailUser").textContent = email || "-";
document.getElementById("inputNama").value = nama || "";
document.getElementById("inputEmail").value = email || "";
document.getElementById("inputTelepon").value = localStorage.getItem("teleponUser") || "";

// ---------- Foto profil ----------
const uploadFoto = document.getElementById("uploadFoto");
const profileImage = document.getElementById("profileImage");
profileImage.src = localStorage.getItem("fotoProfil") || FOTO_BAWAAN;

document.getElementById("btnTambahFoto").addEventListener("click", () => uploadFoto.click());

uploadFoto.addEventListener("change", () => {
    const file = uploadFoto.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
        profileImage.src = event.target.result;
        try {
            localStorage.setItem("fotoProfil", event.target.result);
            toast("Foto profil diperbarui.");
        } catch {
            toast("Foto terlalu besar untuk disimpan. Pilih yang lebih kecil.", "gagal");
        }
    };
    reader.readAsDataURL(file);
});

// ---------- Password ----------
document.getElementById("formPassword").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("passwordBaru");

    if (!input.value.trim()) return toast("Password tidak boleh kosong!", "gagal");

    // Disimpan ke akun agar bisa dipakai saat login berikutnya
    localStorage.setItem("user", JSON.stringify({ ...ambilAkun(), password: input.value }));
    input.value = "";
    toast("Password berhasil diperbarui!");
});

// ---------- Keluar ----------
document.getElementById("btnLogout").addEventListener("click", () => {
    ["namaUser", "emailUser", "teleponUser", "roleUser"].forEach(kunci => localStorage.removeItem(kunci));
    window.location.href = "login.html";
});
