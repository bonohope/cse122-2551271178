const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");

const PHEP_TOAN = ["+", "−", "×", "÷"];

let bieuThuc = "";
let vuaTinhXong = false;

function tinhBieuThuc(chuoi) {
    let viTri = 0;

    function kyTu() {
        return chuoi[viTri];
    }

    function docSo() {
        const batDau = viTri;
        while (viTri < chuoi.length && /[0-9.]/.test(kyTu())) {
            viTri++;
        }
        const so = Number(chuoi.slice(batDau, viTri));
        if (batDau === viTri || Number.isNaN(so)) {
            throw new Error("Số không hợp lệ");
        }
        return so;
    }

    function phanTram(giaTri) {
        while (kyTu() === "%") {
            viTri++;
            giaTri = giaTri / 100;
        }
        return giaTri;
    }

    function mot() {
        if (kyTu() === "−") {
            viTri++;
            return -mot();
        }
        if (kyTu() === "(") {
            viTri++;
            const giaTri = tong();
            if (kyTu() !== ")") {
                throw new Error("Thiếu dấu )");
            }
            viTri++;
            return phanTram(giaTri);
        }
        return phanTram(docSo());
    }

    function tich() {
        let giaTri = mot();
        while (kyTu() === "×" || kyTu() === "÷") {
            const phep = chuoi[viTri++];
            const ve2 = mot();
            if (phep === "÷" && ve2 === 0) {
                throw new Error("Không chia được cho 0");
            }
            giaTri = phep === "×" ? giaTri * ve2 : giaTri / ve2;
        }
        return giaTri;
    }

    function tong() {
        let giaTri = tich();
        while (kyTu() === "+" || kyTu() === "−") {
            const phep = chuoi[viTri++];
            const ve2 = tich();
            giaTri = phep === "+" ? giaTri + ve2 : giaTri - ve2;
        }
        return giaTri;
    }

    const ketQua = tong();
    if (viTri !== chuoi.length) {
        throw new Error("Biểu thức chưa đúng");
    }
    return ketQua;
}

function dinhDang(so) {
    return String(Number(so.toPrecision(12))).replace("-", "−");
}

function hienDep(chuoi) {
    return chuoi.replace(/[+×÷]/g, " $& ").replace(/([0-9.%)])−/g, "$1 − ");
}

function capNhatManHinh() {
    phepTinhEl.textContent = hienDep(bieuThuc);
}

function nhap(kyTuMoi) {
    const laPhep = PHEP_TOAN.includes(kyTuMoi);

    if (vuaTinhXong) {
        const ketQuaTruoc = ketQuaEl.textContent;
        const dungLai = (laPhep || kyTuMoi === "%") && /^−?[0-9.]+$/.test(ketQuaTruoc);
        bieuThuc = dungLai ? ketQuaTruoc : "";
        vuaTinhXong = false;
    }
    const cuoi = bieuThuc.slice(-1);

    if (laPhep) {
        if (bieuThuc === "" || cuoi === "(") {
            if (kyTuMoi === "−") {
                bieuThuc += kyTuMoi;
            }
        } else if (PHEP_TOAN.includes(cuoi)) {
            bieuThuc = bieuThuc.slice(0, -1) + kyTuMoi;
        } else {
            bieuThuc += kyTuMoi;
        }
    } else if (kyTuMoi === ".") {
        const soCuoi = bieuThuc.split(/[+−×÷()%]/).pop();
        if (!soCuoi.includes(".")) {
            bieuThuc += soCuoi === "" ? "0." : ".";
        }
    } else if (kyTuMoi === "%") {
        if (/[0-9)]/.test(cuoi)) {
            bieuThuc += "%";
        }
    } else {
        if (cuoi === ")" || cuoi === "%") {
            bieuThuc += "×";
        }
        bieuThuc += kyTuMoi;
    }
    capNhatManHinh();
}

function bamNgoac() {
    if (vuaTinhXong) {
        bieuThuc = "";
        vuaTinhXong = false;
    }
    const cuoi = bieuThuc.slice(-1);
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;

    if (soMo > soDong && /[0-9)%]/.test(cuoi)) {
        bieuThuc += ")";
    } else {
        if (/[0-9)%.]/.test(cuoi)) {
            bieuThuc += "×";
        }
        bieuThuc += "(";
    }
    capNhatManHinh();
}

function bamBang() {
    if (bieuThuc === "") {
        return;
    }
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    bieuThuc += ")".repeat(Math.max(0, soMo - soDong));

    capNhatManHinh();
    try {
        ketQuaEl.textContent = dinhDang(tinhBieuThuc(bieuThuc));
    } catch (loi) {
        ketQuaEl.textContent = loi.message === "Không chia được cho 0" ? "Lỗi ÷ 0" : "Lỗi";
    }
    vuaTinhXong = true;
}

function xoaHet() {
    bieuThuc = "";
    vuaTinhXong = false;
    ketQuaEl.textContent = "0";
    capNhatManHinh();
}

document.getElementById("ban-phim").addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (!nut) {
        return;
    }
    if (nut.dataset.nhap) {
        nhap(nut.dataset.nhap);
    } else if (nut.dataset.lenh === "xoa") {
        xoaHet();
    } else if (nut.dataset.lenh === "ngoac") {
        bamNgoac();
    } else if (nut.dataset.lenh === "bang") {
        bamBang();
    }
});

const PHIM = { "+": "+", "-": "−", "*": "×", "x": "×", "/": "÷", "%": "%", ".": ".", ",": "." };

document.addEventListener("keydown", function (event) {
    if ((event.key === "Enter" || event.key === " ") && event.target.closest("button")) {
        return;
    }
    if (/^[0-9]$/.test(event.key)) {
        nhap(event.key);
    } else if (PHIM[event.key]) {
        event.preventDefault();
        nhap(PHIM[event.key]);
    } else if (event.key === "(" || event.key === ")") {
        bamNgoac();
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        bamBang();
    } else if (event.key === "Escape") {
        xoaHet();
    } else if (event.key === "Backspace" && !vuaTinhXong) {
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh();
    }
});
