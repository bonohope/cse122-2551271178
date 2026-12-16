const form = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");
const thongBaoLoi = document.getElementById("thong-bao-loi");
const cacO = [oNgay, oThang, oNam];
const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

const taoNgay = (ngay, thang, nam) => {
    const d = new Date(nam, thang - 1, ngay);
    // new Date() hiểu năm 0–99 là 1900–1999, nên đặt lại năm cho đúng
    d.setFullYear(nam);
    return d;
};

const ghi = (id, noiDung) => {
    document.getElementById(id).textContent = noiDung;
};

const inLich = (d) => {
    ghi("lich-nam", d.getFullYear());
    ghi("lich-thang", `Tháng ${d.getMonth() + 1}`);
    ghi("lich-ngay", d.getDate());
    ghi("lich-thu", dinhDangThu.format(d));
};

const layLoiChao = (gio) => {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
};

const capNhatLoiChao = () => {
    ghi("loi-chao", layLoiChao(new Date().getHours()));
};

const xoaLoi = () => {
    thongBaoLoi.hidden = true;
    cacO.forEach((o) => o.removeAttribute("aria-invalid"));
};

const baoLoi = (noiDung, oLoi) => {
    xoaLoi();
    thongBaoLoi.textContent = noiDung;
    thongBaoLoi.hidden = false;
    oLoi.setAttribute("aria-invalid", "true");
    oLoi.focus();
};

form.addEventListener("submit", (event) => {
    // Chặn trình duyệt tải lại trang khi gửi biểu mẫu
    event.preventDefault();

    const [ngay, thang, nam] = cacO.map((o) => Number(o.value));

    if (!Number.isInteger(nam) || nam < 1 || nam > 9999) {
        baoLoi("Năm phải là số nguyên từ 1 đến 9999.", oNam);
        return;
    }
    if (!Number.isInteger(thang) || thang < 1 || thang > 12) {
        baoLoi("Tháng phải là số nguyên từ 1 đến 12.", oThang);
        return;
    }

    if (!Number.isInteger(ngay) || ngay < 1 || ngay > 31) {
        baoLoi("Ngày phải là số nguyên từ 1 đến 31.", oNgay);
        return;
    }

    const d = taoNgay(ngay, thang, nam);
    // Ngày không tồn tại (vd 31/4, 29/2/2025) sẽ bị Date đẩy sang tháng sau
    if (d.getMonth() !== thang - 1) {
        baoLoi(`Tháng ${thang}/${nam} không có ngày ${ngay}.`, oNgay);
        return;
    }

    xoaLoi();
    inLich(d);
    capNhatLoiChao();
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
inLich(homNay);
capNhatLoiChao();
