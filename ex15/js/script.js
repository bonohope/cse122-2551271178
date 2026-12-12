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
    return chuoi.replace(/([+×÷]|(?<=[0-9.%)])−)/g, " $1 ");
}

function capNhatManHinh() {
    phepTinhEl.textContent = hienDep(bieuThuc);
}
