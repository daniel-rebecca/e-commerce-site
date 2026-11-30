const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
// const closeMenu = document.getElementById("closeMenu");

// navLinks.classList.remove("active");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const menuIcon = menuToggle.querySelector("i");
    if (navLinks.classList.contains("active")) {
        menuIcon.classList.replace("fa-bars", "fa-times" );
    } else(
        menuIcon.classList.replace("fa-times", "fa-bars" )
    );

});

