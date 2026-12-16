const hopThoai = document.getElementById("md");
const tieuDe = document.getElementById("mdTitle");
const noiDung = document.getElementById("mdBody");

const taoDoan = (chu) => {
    const doan = document.createElement("p");
    doan.textContent = chu.trim();
    return doan;
};

hopThoai.addEventListener("show.bs.dialog", (event) => {
    const nut = event.relatedTarget;
    if (!nut) {
        return;
    }
    tieuDe.textContent = nut.dataset.title;
    noiDung.replaceChildren(...nut.dataset.info.split("|").map(taoDoan));
});
