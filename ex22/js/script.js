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

const cheDoMay = window.matchMedia("(prefers-color-scheme: dark)");

cheDoMay.addEventListener("change", (event) => {
    if (!docCheDo()) {
        datCheDo(event.matches);
    }
});

const daLuu = docCheDo();
datCheDo(daLuu ? daLuu === "toi" : cheDoMay.matches);
