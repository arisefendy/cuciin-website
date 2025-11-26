// Hamburger Menu
const navMenu = document.querySelector(".navbar");
const hamburgerMenu = document.querySelector(".hamburger-menu");

hamburgerMenu.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.addEventListener("click", (e) => {
    if (!hamburgerMenu.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("active");
    }
});

// Modal box Pesan Online
const btnBooking = document.querySelector("#btn-booking");
const modal = document.querySelector(".modal");
const btnClose = document.querySelector(".btn-close");

btnBooking.addEventListener("click", () => {
    modal.style.display = "flex";
});

btnClose.addEventListener("click", () => {
    modal.style.display = "none";
});

document.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});