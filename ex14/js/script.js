const nutLenDau = document.createElement("button");
nutLenDau.type = "button";
nutLenDau.className = "nut-len-dau";
nutLenDau.textContent = "↑ Đầu trang";
nutLenDau.hidden = true;
document.body.appendChild(nutLenDau);

window.addEventListener("scroll", function () {
    nutLenDau.hidden = window.scrollY < 80;
});

nutLenDau.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
