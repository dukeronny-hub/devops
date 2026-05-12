/* =========================================
   NBC BANK FOUNDATION - ENHANCED JS
========================================= */

/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});

/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

hiddenElements.forEach((el) => observer.observe(el));

/* =========================================
   COUNTER ANIMATION
========================================= */

const counters = document.querySelectorAll(".counter");

const speed = 200;

counters.forEach(counter => {

    const animate = () => {

        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / speed;

        if(count < target){

            counter.innerText = Math.ceil(count + increment);

            setTimeout(animate, 15);

        } else {

            counter.innerText = target + "+";

        }

    };

    animate();

});

/* =========================================
   SCROLL TOP BUTTON
========================================= */

const scrollTop = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollTop.classList.add("active");

    } else {

        scrollTop.classList.remove("active");

    }

});

scrollTop.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

/* =========================================
   DYNAMIC NAVBAR
========================================= */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background = "#071C2F";
        header.style.padding = "0px 0";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";

    } else {

        header.style.background = "#003B7A";
        header.style.boxShadow = "none";

    }

});

/* =========================================
   HERO PARALLAX EFFECT
========================================= */

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY = offset * 0.5 + "px";

});

/* =========================================
   HERO TYPING EFFECT
========================================= */

const heroTitle = document.querySelector(".hero h1");

const text = "Building Tanzania’s Inclusive Future";

let index = 0;

function typeText(){

    if(index < text.length){

        heroTitle.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText, 70);

    }

}

heroTitle.innerHTML = "";

typeText();

/* =========================================
   ACTIVE NAV LINK ON SCROLL
========================================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if(pageYOffset >= sectionTop - 200){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if(link.getAttribute("href").includes(current)){

            link.classList.add("active-link");

        }

    });

});

/* =========================================
   FLOATING CARD EFFECT
========================================= */

const cards = document.querySelectorAll(
    ".pillar-card, .program-card, .stat-card, .story"
);

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.transform = `
            rotateX(${-(y - rect.height / 2) / 20}deg)
            rotateY(${(x - rect.width / 2) / 20}deg)
            translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "rotateX(0) rotateY(0) translateY(0)";

    });

});

/* =========================================
   BUTTON RIPPLE EFFECT
========================================= */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("click", function(e){

        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;

        let ripple = document.createElement("span");

        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});

/* =========================================
   SCROLL PROGRESS BAR
========================================= */

const progressBar = document.createElement("div");

progressBar.classList.add("progress-bar");

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const windowScroll =
        document.body.scrollTop ||
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrolled = (windowScroll / height) * 100;

    progressBar.style.width = scrolled + "%";

});

/* =========================================
   IMAGE HOVER ZOOM EFFECT
========================================= */

const images = document.querySelectorAll(".program-card img");

images.forEach(img => {

    img.addEventListener("mouseover", () => {

        img.style.transform = "scale(1.1)";
        img.style.transition = "0.5s";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});

/* =========================================
   AUTO FADE-IN FOR HERO CONTENT
========================================= */

window.addEventListener("load", () => {

    document.querySelector(".hero-content").style.opacity = "1";
    document.querySelector(".hero-content").style.transform = "translateY(0)";

});

/* =========================================
   GLOW EFFECT ON MOUSE MOVE
========================================= */

document.addEventListener("mousemove", (e) => {

    const cards = document.querySelectorAll(".pillar-card");

    cards.forEach(card => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
            radial-gradient(
                circle at ${x}px ${y}px,
                rgba(0,194,168,0.15),
                white 40%
            )
        `;

    });

});

console.log("NBC Foundation Interactive JS Loaded Successfully");
