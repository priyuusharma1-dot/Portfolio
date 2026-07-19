/*==============================
        TYPING EFFECT
==============================*/

const typing = document.querySelector(".typing");

const words = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer",
    "UI Designer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!isDeleting){

        typing.textContent =
        currentWord.substring(0,charIndex++);

        if(charIndex > currentWord.length){

            isDeleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }

    else{

        typing.textContent =
        currentWord.substring(0,charIndex--);

        if(charIndex < 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,
    isDeleting ? 60 : 120);

}

typeEffect();

/*==============================
      SCROLL PROGRESS BAR
==============================*/

window.addEventListener("scroll",()=>{

const scrollTop =
document.documentElement.scrollTop;

const scrollHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const scroll =
(scrollTop/scrollHeight)*100;

document.getElementById("progressBar").style.width =
scroll + "%";

});

/*==============================
        MOBILE MENU
==============================*/

const menu =
document.querySelector(".menu");

const nav =
document.querySelector("nav");

menu.onclick = ()=>{

nav.classList.toggle("active");

}

/*==============================
        ACTIVE LINK
==============================*/

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav a");

window.onscroll=()=>{

let current="";

sections.forEach(sec=>{

const top=window.scrollY;

const offset=sec.offsetTop-200;

const height=sec.offsetHeight;

if(top>=offset && top<offset+height){

current=sec.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

}

/*==============================
      SCROLL TO TOP
==============================*/

const topBtn =
document.createElement("button");

topBtn.id="topBtn";

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("show");

}

else{

topBtn.classList.remove("show");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}
/*=====================================
        SCROLL REVEAL ANIMATION
=====================================*/

const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show-animation");
        }
    });
},{
    threshold:0.15
});

document.querySelectorAll(
".section-title,.about-container,.skill-card,.service-card,.project-card,.timeline-box,.certificate-card,.counter-box,.contact-container"
).forEach((el)=>{
    observer.observe(el);
});


/*=====================================
        COUNTER ANIMATION
=====================================*/

const counters=document.querySelectorAll(".counter-box h2");

const counterObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

let counter=entry.target;

let target=parseInt(counter.innerText);

if(isNaN(target)) return;

let count=0;

let speed=Math.ceil(target/80);

const update=()=>{

count+=speed;

if(count>=target){

counter.innerText=target+"+";

}

else{

counter.innerText=count+"+";

requestAnimationFrame(update);

}

}

update();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});


/*=====================================
        BUTTON RIPPLE EFFECT
=====================================*/

document.querySelectorAll("button,.btns a,.project-btns a,.about-btn")
.forEach(btn=>{

btn.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

circle.style.width=diameter+"px";
circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";
circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


/*=====================================
        PARALLAX IMAGE
=====================================*/

window.addEventListener("mousemove",(e)=>{

const img=document.querySelector(".image img");

if(!img) return;

let x=(window.innerWidth/2-e.pageX)/40;

let y=(window.innerHeight/2-e.pageY)/40;

img.style.transform=
`translate(${x}px,${y}px)`;

});


/*=====================================
        HEADER SHADOW
=====================================*/

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>80){

header.style.boxShadow=
"0 10px 30px rgba(0,217,255,.25)";

}

else{

header.style.boxShadow="none";

}

});


/*=====================================
        SMOOTH APPEAR
=====================================*/

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});