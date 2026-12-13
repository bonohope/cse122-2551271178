const form = document.getElementById("form-dang-ky");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");
const thanhCong = document.getElementById("thanh-cong");

const MAU_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function kiemTraHoTen() {
    const hoTen = oHoTen.value.trim();
    if (hoTen === "") {
        return "Họ và tên không được để trống";
    }
    if (hoTen.length < 2) {
        return "Họ và tên phải có ít nhất 2 ký tự";
    }
    return "";
}

function kiemTraEmail() {
    const email = oEmail.value.trim();
    if (email === "") {
        return "Vui lòng nhập email";
    }
    if (!email.includes("@")) {
        return "Email không hợp lệ (thiếu @)";
    }
    if (/\s/.test(email)) {
        return "Email không hợp lệ (có khoảng trắng)";
    }
    const [ten, tenMien] = email.split("@");
    if (ten === "") {
        return "Email không hợp lệ (thiếu tên trước @)";
    }
    if (tenMien === "") {
        return "Email không hợp lệ (thiếu tên miền)";
    }
    if (!tenMien.includes(".")) {
        return "Email không hợp lệ (thiếu đuôi tên miền, ví dụ .com)";
    }
    if (!MAU_EMAIL.test(email)) {
        return "Email không hợp lệ (sai định dạng tên miền)";
    }
    return "";
}

function kiemTraMatKhau() {
    if (oMatKhau.value.length < 6) {
        return "Mật khẩu phải có ít nhất 6 ký tự";
    }
    return "";
}

function kiemTraXacNhan() {
    if (oXacNhan.value === "") {
        return "Vui lòng nhập lại mật khẩu";
    }
    if (oXacNhan.value !== oMatKhau.value) {
        return "Mật khẩu xác nhận không khớp";
    }
    return "";
}

function hienKetQua(o, loi) {
    const thongBao = document.getElementById(o.getAttribute("aria-describedby"));
    o.classList.toggle("loi", loi !== "");
    o.classList.toggle("hop-le", loi === "");
    thongBao.classList.toggle("loi", loi !== "");
    thongBao.classList.toggle("hop-le", loi === "");
    o.setAttribute("aria-invalid", loi !== "" ? "true" : "false");
    thongBao.textContent = loi !== "" ? "✗ " + loi : "✓ Hợp lệ";
    return loi === "";
}

const cacO = [
    { o: oHoTen, kiemTra: kiemTraHoTen },
    { o: oEmail, kiemTra: kiemTraEmail },
    { o: oMatKhau, kiemTra: kiemTraMatKhau },
    { o: oXacNhan, kiemTra: kiemTraXacNhan }
];

cacO.forEach(function (muc) {
    muc.o.addEventListener("blur", function () {
        if (muc.o.value !== "") {
            hienKetQua(muc.o, muc.kiemTra());
        }
    });
    muc.o.addEventListener("input", function () {
        thanhCong.hidden = true;
        if (muc.o.classList.contains("loi") || muc.o.classList.contains("hop-le")) {
            hienKetQua(muc.o, muc.kiemTra());
        }
        if (muc.o === oMatKhau && oXacNhan.value !== "") {
            hienKetQua(oXacNhan, kiemTraXacNhan());
        }
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let oSaiDauTien = null;
    cacO.forEach(function (muc) {
        const hopLe = hienKetQua(muc.o, muc.kiemTra());
        if (!hopLe && oSaiDauTien === null) {
            oSaiDauTien = muc.o;
        }
    });

    if (oSaiDauTien) {
        thanhCong.hidden = true;
        oSaiDauTien.focus();
        return;
    }

    thanhCong.textContent = "Đăng ký thành công! Chào mừng " + oHoTen.value.trim() + ".";
    thanhCong.hidden = false;
});
