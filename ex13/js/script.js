const dongHo = document.getElementById("dong-ho");
const loiChao = document.getElementById("loi-chao");

const hienSo = (so, idChuc, idDonVi) => {
    const chuc = Math.floor(so / 10);
    const donVi = so % 10;
    document.getElementById(idChuc).src = `images/0${chuc}.gif`;
    document.getElementById(idDonVi).src = `images/0${donVi}.gif`;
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

const haiChuSo = (so) => String(so).padStart(2, "0");

const capNhatDongHo = () => {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    hienSo(gio, "gio-chuc", "gio-donvi");
    hienSo(phut, "phut-chuc", "phut-donvi");
    hienSo(giay, "giay-chuc", "giay-donvi");

    const gioPhutGiay = [gio, phut, giay].map(haiChuSo).join(":");
    dongHo.setAttribute("aria-label", `Bây giờ là ${gioPhutGiay}`);
    loiChao.textContent = layLoiChao(gio);
};

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
