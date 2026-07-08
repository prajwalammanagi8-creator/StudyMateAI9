/* ============================
   STUDY MATE AI - SCRIPT.JS
============================ */

// Mobile Menu
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Sticky Navbar Shadow
window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 20){
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.25)";
    }else{
        header.style.boxShadow = "none";
    }

});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// Hero Typing Effect

const text = "Your Personal AI Study Assistant";

let i = 0;

const heading = document.querySelector(".hero-left h1");

const original = heading.innerHTML;

heading.innerHTML = "";

function typing(){

    if(i < original.length){

        heading.innerHTML += original.charAt(i);

        i++;

        setTimeout(typing,30);

    }

}

typing();

// Fade Animation

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

});

document.querySelectorAll(".card,.subjects div").forEach(el=>{

observer.observe(el);

});

// Back To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Contact Form

const form=document.querySelector("form");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Thank you! Your message has been received.");

form.reset();

});

// Console Message

console.log("🚀 Study Mate AI Loaded Successfully");