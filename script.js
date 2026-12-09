/* LOGIKA BUKA & TUTUP POP-UP SARAN */
function openModal() {
    document.getElementById("saranModal").classList.add("active");
}

function closeModal() {
    document.getElementById("saranModal").classList.remove("active");
}

document.getElementById("saranForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Terima kasih! Saran kamu berhasil terkirim.");
    this.reset();
    closeModal();
});
