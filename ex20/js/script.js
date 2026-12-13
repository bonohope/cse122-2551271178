const anh = document.getElementById("anh-hoa");
const thanhNut = document.getElementById("thanh-nut");
const tenHieuUng = document.getElementById("ten-hieu-ung");

const MO_TA = {
    "gray": "filter: grayscale(1)",
    "xray": "filter: grayscale(1) invert(1)",
    "invert": "filter: invert(1)",
    "fliph": "transform: scaleX(-1)",
    "flipv": "transform: scaleY(-1)",
    "glow": "filter: drop-shadow(0 0 8px #ffd700) drop-shadow(0 0 18px #ff9800)",
    "shadow": "filter: drop-shadow(6px 6px 3px …)",
    "bold-shadow": "filter: drop-shadow(12px 12px 0 #6b7280)",
    "dropshadow": "filter: drop-shadow(10px 14px 10px …)",
    "blur": "filter: blur(3px)",
    "wave": "filter: url(#loc-gon-song) — feTurbulence + feDisplacementMap",
    "mask": "mask-image: radial-gradient(…)",
    "alpha": "filter: opacity(0.4)"
};

function apHieuUng(ten) {
    const lopCu = [...anh.classList].filter((lop) => lop.startsWith("hu-"));
    anh.classList.remove(...lopCu);
    anh.classList.add("hu-" + ten);

    thanhNut.querySelectorAll("button").forEach(function (nut) {
        nut.setAttribute("aria-pressed", nut.dataset.hieuUng === ten ? "true" : "false");
    });

    tenHieuUng.textContent = MO_TA[ten];
}

thanhNut.addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (nut) {
        apHieuUng(nut.dataset.hieuUng);
    }
});

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelector("svg").pauseAnimations();
}
