// HTML load hole code cholbe
document.addEventListener("DOMContentLoaded", function () {

    // মেনু বাটন আর লিংক ধরছি
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    // বাটনে চাপ দিলে মেনু খোলা/বন্ধ
    toggle.addEventListener("click", (e) => {
        e.stopPropagation(); // বাইরের ক্লিক ধরা বন্ধ
        navLinks.classList.toggle("active"); // দেখানো/লুকানো
    });

    // লিংকে চাপ দিলে মেনু বন্ধ
    document.querySelectorAll("#nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    // বাইরে চাপ দিলে মেনু বন্ধ
    document.addEventListener("click", (e) => {
        if (!navLinks.contains(e.target) && e.target !== toggle) {
            navLinks.classList.remove("active");
        }
    });

    // মসৃণভাবে স্ক্রল
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: "smooth"
                });
            }
        });
    });

});