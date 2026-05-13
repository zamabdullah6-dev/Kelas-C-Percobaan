// ============================
// HAMBURGER MENU MOBILE
// ============================

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {

navMenu.classList.toggle("active");

});


// ============================
// SMOOTH SCROLL
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

target.scrollIntoView({
behavior:"smooth"
});

});

});


// ============================
// ANIMASI SAAT SCROLL
// ============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", ()=>{

sections.forEach(section=>{

const top = window.scrollY;
const offset = section.offsetTop - 400;

if(top > offset){

section.style.opacity = 1;
section.style.transform = "translateY(0px)";

}

});

});


// ============================
// FALLBACK GAMBAR
// ============================

document.querySelectorAll("img").forEach(img => {

img.onerror = function(){

this.style.display = "none";

const fallback = document.createElement("div");
fallback.innerText = "Gambar belum ditambahkan";
fallback.style.background = "#ddd";
fallback.style.padding = "40px";
fallback.style.textAlign = "center";

this.parentNode.appendChild(fallback);

};

});