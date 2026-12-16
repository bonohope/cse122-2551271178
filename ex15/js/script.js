const lay = (id) => document.getElementById(id);
const phepTinhEl = lay("phep-tinh");
const ketQuaEl = lay("ket-qua");

const PHEP_TOAN = ["+", "−", "×", "÷"];
const PHIM = { "-": "−", "*": "×", "x": "×", "/": "÷", ",": "." };

let bieuThuc = "";
let daTinh = false;

const tinhBieuThuc = (chuoi) => {
    let viTri = 0;
    const kyTu = () => chuoi[viTri];

    const docSo = () => {
        const [so] = chuoi.slice(viTri).match(/^[0-9.]*/);
        if (so === "" || isNaN(so)) {
            throw new Error("Lỗi");
        }
        viTri += so.length;
        return Number(so);
    };

    const phanTram = (so) => {
        if (kyTu() !== "%") {
            return so;
        }
        viTri++;
        return phanTram(so / 100);
    };

    const mot = () => {
        if (kyTu() === "−") {
            viTri++;
            return -mot();
        }
        if (kyTu() !== "(") {
            return phanTram(docSo());
        }
        viTri++;
        const giaTri = tong();
        if (kyTu() !== ")") {
            throw new Error("Lỗi");
        }
        viTri++;
        return phanTram(giaTri);
    };

    const tich = () => {
        let giaTri = mot();
        while (["×", "÷"].includes(kyTu())) {
            const phep = chuoi[viTri++];
            const ve2 = mot();
            if (phep === "÷" && ve2 === 0) {
                throw new Error("Lỗi ÷ 0");
            }
            giaTri = phep === "×" ? giaTri * ve2 : giaTri / ve2;
        }
        return giaTri;
    };

    const tong = () => {
        let giaTri = tich();
        while (["+", "−"].includes(kyTu())) {
            const phep = chuoi[viTri++];
            const ve2 = tich();
            giaTri = phep === "+" ? giaTri + ve2 : giaTri - ve2;
        }
        return giaTri;
    };

    const ketQua = tong();
    if (viTri !== chuoi.length) {
        throw new Error("Lỗi");
    }
    return ketQua;
};

const dinhDang = (so) => String(Number(so.toPrecision(12))).replace("-", "−");
const hienDep = (chuoi) => chuoi.replace(/[+×÷]/g, " $& ").replace(/([0-9.%)])−/g, "$1 − ");
const dem = (kyTu) => bieuThuc.split(kyTu).length - 1;

const datBieuThuc = (chuoi) => {
    bieuThuc = chuoi;
    phepTinhEl.textContent = hienDep(chuoi);
};

const themPhep = (phep, cuoi) => {
    if (["", "("].includes(cuoi)) {
        return phep === "−" ? bieuThuc + phep : bieuThuc;
    }
    return (PHEP_TOAN.includes(cuoi) ? bieuThuc.slice(0, -1) : bieuThuc) + phep;
};

const themDauCham = () => {
    const soCuoi = bieuThuc.split(/[+−×÷()%]/).pop();
    const them = soCuoi === "" ? "0." : ".";
    return soCuoi.includes(".") ? bieuThuc : bieuThuc + them;
};

const nhap = (kyTu) => {
    const laPhep = PHEP_TOAN.includes(kyTu);

    if (daTinh) {
        const truoc = ketQuaEl.textContent;
        const dungLai = (laPhep || kyTu === "%") && /^−?[0-9.]+$/.test(truoc);
        bieuThuc = dungLai ? truoc : "";
        daTinh = false;
    }
    const cuoi = bieuThuc.slice(-1);

    if (laPhep) {
        datBieuThuc(themPhep(kyTu, cuoi));
    } else if (kyTu === ".") {
        datBieuThuc(themDauCham());
    } else if (kyTu === "%") {
        datBieuThuc(bieuThuc + (/[0-9)]/.test(cuoi) ? "%" : ""));
    } else {
        datBieuThuc(bieuThuc + (/[)%]/.test(cuoi) ? "×" : "") + kyTu);
    }
};

const bamNgoac = () => {
    if (daTinh) {
        bieuThuc = "";
        daTinh = false;
    }
    const cuoi = bieuThuc.slice(-1);

    if (dem("(") > dem(")") && /[0-9)%]/.test(cuoi)) {
        datBieuThuc(`${bieuThuc})`);
    } else {
        datBieuThuc(`${bieuThuc}${/[0-9)%.]/.test(cuoi) ? "×" : ""}(`);
    }
};

const bamBang = () => {
    if (bieuThuc === "") {
        return;
    }
    datBieuThuc(bieuThuc + ")".repeat(Math.max(0, dem("(") - dem(")"))));
    try {
        ketQuaEl.textContent = dinhDang(tinhBieuThuc(bieuThuc));
    } catch (loi) {
        ketQuaEl.textContent = loi.message;
    }
    daTinh = true;
};

const xoaHet = () => {
    daTinh = false;
    ketQuaEl.textContent = "0";
    datBieuThuc("");
};

const LENH = {
    xoa: xoaHet, ngoac: bamNgoac, bang: bamBang,
    Escape: xoaHet, "(": bamNgoac, ")": bamNgoac, Enter: bamBang, "=": bamBang
};

lay("ban-phim").addEventListener("click", (event) => {
    const nut = event.target.closest("button");
    if (nut?.dataset.nhap) {
        nhap(nut.dataset.nhap);
    } else if (nut) {
        LENH[nut.dataset.lenh]();
    }
});

document.addEventListener("keydown", (event) => {
    const { key } = event;
    const bamNut = ["Enter", " "].includes(key) && event.target.closest("button");
    if (bamNut || event.ctrlKey || event.altKey || event.metaKey) {
        return;
    }
    const kyTu = /^[0-9+%.]$/.test(key) ? key : PHIM[key];

    if (kyTu) {
        event.preventDefault();
        nhap(kyTu);
    } else if (LENH[key]) {
        event.preventDefault();
        LENH[key]();
    } else if (key === "Backspace" && !daTinh) {
        datBieuThuc(bieuThuc.slice(0, -1));
    }
});
