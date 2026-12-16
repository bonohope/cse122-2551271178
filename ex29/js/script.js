const SO_DONG = 5;
const DIEM_DAT = 5;
const SINH_VIEN = [
    ["2251172001", "Nguyễn Văn An", "64KTPM1", 8.6],
    ["2251172002", "Trần Thị Bình", "64KTPM1", 7.9],
    ["2251172003", "Lê Hoàng Cường", "64KTPM2", 6.5],
    ["2251172004", "Phạm Minh Dũng", "64KTPM2", 4.2],
    ["2251172005", "Hoàng Thu Hà", "64CNTT1", 9.1],
    ["2251172006", "Vũ Đức Huy", "64CNTT1", 7.2],
    ["2251172007", "Bùi Quốc Khánh", "64KTPM1", 5.8],
    ["2251172008", "Đặng Mai Lan", "64KTPM2", 8.3],
    ["2251172009", "Đỗ Gia Minh", "64CNTT1", 4.6],
    ["2251172010", "Phan Thảo Nhi", "64HTTT1", 9.4],
    ["2251172011", "Lý Hải Phong", "64HTTT1", 6.9],
    ["2251172012", "Ngô Thanh Sơn", "64KTPM1", 3.8],
    ["2251172013", "Dương Thu Trang", "64KTPM2", 7.5],
    ["2251172014", "Trịnh Anh Tú", "64CNTT1", 8.0],
    ["2251172015", "Cao Bảo Vy", "64HTTT1", 8.8]
];
const SO_TRANG = Math.ceil(SINH_VIEN.length / SO_DONG);

const thanBang = document.getElementById("than-bang");
const phanTrang = document.getElementById("phan-trang");
const thongBao = document.getElementById("thong-bao");
const cacNut = [...phanTrang.querySelectorAll(".page-link")];
let trangHienTai = 1;

const taoHuyHieu = (diem) => (diem >= DIEM_DAT
    ? '<span class="badge theme-success">Đạt</span>'
    : '<span class="badge theme-warning">Thi lại</span>');

const taoDong = ([ma, ten, lop, diem], stt) => `<tr>
    <td>${stt}</td>
    <td>${ma}</td>
    <td>${ten}</td>
    <td>${lop}</td>
    <td>${diem.toFixed(1)}</td>
    <td>${taoHuyHieu(diem)}</td>
</tr>`;

const veBang = () => {
    const batDau = (trangHienTai - 1) * SO_DONG;
    thanBang.innerHTML = SINH_VIEN
        .slice(batDau, batDau + SO_DONG)
        .map((sinhVien, i) => taoDong(sinhVien, batDau + i + 1))
        .join("");
};

const datKhoa = (nut, biKhoa) => {
    nut.parentElement.classList.toggle("disabled", biKhoa);
    if (biKhoa) {
        nut.removeAttribute("href");
        nut.setAttribute("role", "link");
        nut.setAttribute("aria-disabled", "true");
    } else {
        nut.setAttribute("href", "#");
        nut.removeAttribute("role");
        nut.removeAttribute("aria-disabled");
    }
};

const capNhatNut = () => {
    cacNut.forEach((nut) => {
        const { trang } = nut.dataset;
        const dangChon = trang === String(trangHienTai);
        const biKhoa = (trang === "truoc" && trangHienTai === 1)
            || (trang === "sau" && trangHienTai === SO_TRANG);

        nut.parentElement.classList.toggle("active", dangChon);
        datKhoa(nut, biKhoa);
        if (dangChon) {
            nut.setAttribute("aria-current", "page");
        } else {
            nut.removeAttribute("aria-current");
        }
    });
};

phanTrang.addEventListener("click", (event) => {
    const nut = event.target.closest(".page-link");
    if (!nut) {
        return;
    }
    event.preventDefault();

    const buoc = { truoc: trangHienTai - 1, sau: trangHienTai + 1 };
    const trangMoi = buoc[nut.dataset.trang] ?? Number(nut.dataset.trang);
    trangHienTai = Math.min(Math.max(trangMoi, 1), SO_TRANG);
    veBang();
    capNhatNut();
    thongBao.textContent = `Trang ${trangHienTai} trên ${SO_TRANG}`;
});
