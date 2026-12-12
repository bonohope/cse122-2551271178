const form = document.getElementById("form-dang-ky");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");
const thanhCong = document.getElementById("thanh-cong");

const MAU_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function kiemTraHoTen() {
    if (oHoTen.value.trim() === "") {
        return "Họ và tên không được để trống";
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
    if (!MAU_EMAIL.test(email)) {
        const tenMien = email.split("@")[1];
        return tenMien ? "Email không hợp lệ" : "Email không hợp lệ (thiếu tên miền)";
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
