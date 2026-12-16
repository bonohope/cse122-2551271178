const hopThoai = document.getElementById("md");
const tieuDe = document.getElementById("mdTitle");
const noiDung = document.getElementById("mdBody");

hopThoai.addEventListener("show.bs.dialog", (event) => {
    const nut = event.relatedTarget;
    if (!nut) {
        return;
    }
    tieuDe.textContent = nut.dataset.title;
    noiDung.textContent = nut.dataset.info;
});
