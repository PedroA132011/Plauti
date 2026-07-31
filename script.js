const nav = document.querySelector("nav");
const header = document.querySelector("header");

function atualizarMenu() {

    const limite = header.offsetHeight - nav.offsetHeight;

    if (window.scrollY > limite) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", atualizarMenu);

window.addEventListener("resize", atualizarMenu);