const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");
const cacOChu = form.querySelectorAll("input.form-control, textarea");

const anThongBao = () => {
    ketQua.classList.add("d-none");
};

const hienThongBao = (noiDung) => {
    ketQua.textContent = noiDung;
    ketQua.classList.remove("d-none");
};

const xayDungThongBao = (duLieu) => {
    const [hoTen, maSv, lop, kyNang] = ["hoTen", "maSv", "lop", "kn"].map((ten) => duLieu.get(ten));
    return `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
};

const boKhoangTrangThua = () => {
    cacOChu.forEach((o) => {
        o.value = o.value.trim();
    });
};

form.addEventListener("submit", (e) => {
    e.preventDefault();
    boKhoangTrangThua();

    if (!form.checkValidity()) {
        anThongBao();
        form.reportValidity();
        return;
    }

    hienThongBao(xayDungThongBao(new FormData(form)));
});

form.addEventListener("reset", anThongBao);
form.addEventListener("input", anThongBao);
