// Header Scroll 
let nav = document.querySelector(".navbar");
window.onscroll = function() {
    if (nav) {
        if(document.documentElement.scrollTop > 50){
            nav.classList.add("header-scrolled"); 
        }else{
            nav.classList.remove("header-scrolled");
        }
    }
}

// nav hide  
const navBar = document.querySelectorAll(".nav-link"); // Adjust selector as needed
const navCollapse = document.querySelector(".navbar-collapse"); // Adjust selector as needed

navBar.forEach(a => {
    a.addEventListener("click", () => {
        if (navCollapse) {
            navCollapse.classList.remove("show");
        }
    });
});

//for current year
const yearElement = document.getElementById("year");
if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.textContent = currentYear;
}