// Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Back To Top
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    topBtn.classList.toggle("show", window.scrollY > 300);
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Navbar Scroll Effect
const navbar = document.querySelector(".site-nav");

window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});