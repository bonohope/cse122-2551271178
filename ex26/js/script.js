const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
        ketQua.classList.add("d-none");
        form.reportValidity();
        return;
    }

    const duLieu = new FormData(form);
    const hoTen = duLieu.get("hoTen").trim();
    const maSv = duLieu.get("maSv").trim();
    const lop = duLieu.get("lop");
    const kyNang = duLieu.get("kn");

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
});

form.addEventListener("reset", () => {
    ketQua.classList.add("d-none");
});

form.addEventListener("input", () => {
    ketQua.classList.add("d-none");
});
