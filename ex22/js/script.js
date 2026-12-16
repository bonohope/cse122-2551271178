const trang = document.body;
const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");
const KHOA = "che-do";

const docCheDo = () => {
    try {
        return localStorage.getItem(KHOA);
    } catch {
        return null;
    }
};

const luuCheDo = (cheDo) => {
    try {
        localStorage.setItem(KHOA, cheDo);
    } catch {
        return;
    }
};

const datCheDo = (dangToi) => {
    trang.classList.toggle("toi", dangToi);
    congGat.setAttribute("aria-checked", String(dangToi));
    trangThai.textContent = dangToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG.";
};

congGat.addEventListener("click", () => {
    const dangToi = !trang.classList.contains("toi");
    datCheDo(dangToi);
    luuCheDo(dangToi ? "toi" : "sang");
});

const daLuu = docCheDo();
const mayDangToi = window.matchMedia("(prefers-color-scheme: dark)").matches;
datCheDo(daLuu ? daLuu === "toi" : mayDangToi);
