const phanTrang = document.getElementById("phan-trang");
const cacNut = [...phanTrang.querySelectorAll(".page-link")];
const SO_TRANG = 3;
let trangHienTai = 1;

const chonTrang = (trang) => {
    trangHienTai = Math.min(Math.max(trang, 1), SO_TRANG);

    cacNut.forEach((nut) => {
        const laTrangNay = nut.dataset.trang === String(trangHienTai);
        const biKhoa = (nut.dataset.trang === "truoc" && trangHienTai === 1)
            || (nut.dataset.trang === "sau" && trangHienTai === SO_TRANG);

        nut.parentElement.classList.toggle("active", laTrangNay);
        nut.parentElement.classList.toggle("disabled", biKhoa);
        nut.toggleAttribute("aria-current", laTrangNay);
        if (laTrangNay) {
            nut.setAttribute("aria-current", "page");
        }
        nut.setAttribute("aria-disabled", String(biKhoa));
        nut.tabIndex = biKhoa ? -1 : 0;
    });
};

phanTrang.addEventListener("click", (event) => {
    const nut = event.target.closest(".page-link");
    if (!nut) {
        return;
    }
    event.preventDefault();

    const buoc = { truoc: trangHienTai - 1, sau: trangHienTai + 1 };
    chonTrang(buoc[nut.dataset.trang] ?? Number(nut.dataset.trang));
});
