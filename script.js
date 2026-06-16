// ===== TERMINAL INTRO =====

const terminalText = document.getElementById("terminalText");

const lines = [
"Initializing System...",
"Searching Database...",
"Identity Found ✓",
"",
"Name: Gauri Sharma",
"Nickname: Jess ✨",
"",
"Loading Intelligence Module...",
"Loading Singing Talent...",
"Loading Krishna Devotion...",
"Loading Friendship Archive...",
"",
"System Ready ✓"
];

let lineIndex = 0;

function typeLines() {

    if (lineIndex < lines.length) {

        terminalText.innerHTML += lines[lineIndex] + "<br>";

        lineIndex++;

        setTimeout(typeLines, 400);

    } else {

        setTimeout(() => {

            document.getElementById("loader").style.opacity = "0";

            setTimeout(() => {

                document.getElementById("loader").style.display = "none";

            }, 1000);

        }, 1000);
    }
}

typeLines();


// ===== BEGIN JOURNEY =====

function enterSite(){

    document.getElementById("about")
    .scrollIntoView({
        behavior:"smooth"
    });

}


// ===== SECRET MESSAGE =====

function showMessage(){

    const box = document.getElementById("secretBox");

    if(box.style.display === "block"){

        box.style.display = "none";

    }else{

        box.style.display = "block";

        box.animate([
            {
                opacity:0,
                transform:"translateY(40px)"
            },

            {
                opacity:1,
                transform:"translateY(0)"
            }

        ],{
            duration:800
        });

    }
}


// ===== SCROLL REVEAL =====

const sections = document.querySelectorAll(
".card, .glass, .item"
);

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0px)";

}

});

},

{
threshold:0.15
}

);


sections.forEach(section=>{

section.style.opacity = "0";

section.style.transform =
"translateY(50px)";

section.style.transition =
"all 0.8s ease";

observer.observe(section);

});


// ===== TITLE GLOW EFFECT =====

const title = document.getElementById("mainTitle");

setInterval(()=>{

title.style.textShadow =
"0 0 30px rgba(255,255,255,0.9)";

setTimeout(()=>{

title.style.textShadow =
"0 0 15px rgba(255,255,255,0.4)";

},500);

},2000);


// ===== RANDOM STARS =====

const starsContainer =
document.getElementById("stars");

for(let i=0;i<100;i++){

    let star =
    document.createElement("div");

    star.style.position = "absolute";

    star.style.width = "2px";
    star.style.height = "2px";

    star.style.background = "white";

    star.style.left =
    Math.random()*100 + "%";

    star.style.top =
    Math.random()*100 + "%";

    star.style.opacity =
    Math.random();

    starsContainer.appendChild(star);
}


// ===== FOOTER EFFECT =====

window.addEventListener("scroll",()=>{

const scroll =
window.scrollY;

document.body.style.backgroundPositionY =
scroll * 0.2 + "px";

});


// ===== CONSOLE MESSAGE =====

console.log(
"Welcome Jess ✨"
);