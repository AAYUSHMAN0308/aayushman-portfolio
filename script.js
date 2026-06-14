/* particles */

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

let particles = [];

class Particle{

  constructor(){

    this.x = Math.random() * canvas.width;

    this.y = Math.random() * canvas.height;

    this.size = Math.random() * 3;

    this.speedX = Math.random() * 1 - 0.5;

    this.speedY = Math.random() * 1 - 0.5;
  }

  update(){

    this.x += this.speedX;

    this.y += this.speedY;

    if(this.x > canvas.width) this.x = 0;

    if(this.x < 0) this.x = canvas.width;

    if(this.y > canvas.height) this.y = 0;

    if(this.y < 0) this.y = canvas.height;
  }

  draw(){

    ctx.fillStyle = "#38bdf8";

    ctx.beginPath();

    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);

    ctx.fill();
  }

}

function init(){

  particles = [];

  for(let i=0;i<80;i++){

    particles.push(new Particle());
  }

}

function animate(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  for(let p of particles){

    p.update();

    p.draw();
  }

  requestAnimationFrame(animate);
}

init();

animate();

window.addEventListener("resize",()=>{

  canvas.width = window.innerWidth;

  canvas.height = window.innerHeight;

  init();

});

/* AI ASSISTANT */

function sendMessage(){

  const input = document.getElementById("userInput");

  const chat = document.getElementById("chat");

  const userText = input.value.toLowerCase();

  if(userText === "") return;

  // USER MESSAGE

  chat.innerHTML += `
    <p class="user">${input.value}</p>
  `;

  let reply = "😎 Ask about skills, projects, sports or music.";

  // REPLIES

  if(userText.includes("skill")){

    reply = "💻 Aayushman knows C, Python, C++ and Web Development.";

  }

  else if(userText.includes("project")){

    reply = "🚀 He built a modern portfolio website using HTML, CSS & JavaScript.";

  }

  else if(userText.includes("sport")){

    reply = "🏅 Aayushman is passionate about sports and fitness.";

  }

  else if(userText.includes("music") || userText.includes("sing")){

    reply = "🎤 Singing is one of his favorite passions.";

  }

  else if(userText.includes("college")){

    reply = "🎓 He studies at Shree Ramswaroop Memorial University.";

  }

  // BOT MESSAGE

  setTimeout(() => {

    chat.innerHTML += `
      <p class="bot">${reply}</p>
    `;

    chat.scrollTop = chat.scrollHeight;

  }, 500);

  input.value = "";
}
/* CATCH THE BALL */

const ball = document.getElementById("ball");

const gameArea =
  document.getElementById("gameArea");

const scoreText =
  document.getElementById("score");

let score = 0;

function moveBall(){

  const maxX =
    gameArea.clientWidth - 70;

  const maxY =
    gameArea.clientHeight - 70;

  const randomX =
    Math.random() * maxX;

  const randomY =
    Math.random() * maxY;

  ball.style.left = randomX + "px";

  ball.style.top = randomY + "px";
}

ball.addEventListener("click",()=>{

  score++;

  scoreText.innerHTML =
    "Score: " + score;

  moveBall();
});

moveBall();
/* SCROLL REVEAL */

const hiddenElements =
  document.querySelectorAll(".hidden");

const observer =
  new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

      if(entry.isIntersecting){

        entry.target.classList.add("show");
      }

    });

  });

hiddenElements.forEach((el)=>observer.observe(el));
/* 3D PARALLAX EFFECT */

const hero =
  document.querySelector(".parallax");

const heroText =
  document.querySelector(".hero-text");

const heroImage =
  document.querySelector(".hero-image");

hero.addEventListener("mousemove",(e)=>{

  const x =
    (window.innerWidth / 2 - e.pageX) / 25;

  const y =
    (window.innerHeight / 2 - e.pageY) / 25;

  heroText.style.transform =
    `translate(${x}px, ${y}px)`;

  heroImage.style.transform =
    `translate(${-x}px, ${-y}px)`;
});

hero.addEventListener("mouseleave",()=>{

  heroText.style.transform =
    "translate(0,0)";

  heroImage.style.transform =
    "translate(0,0)";
});
/* WEBSITE LOADER */

window.addEventListener("load",()=>{

  const loader =
    document.getElementById("loader");

  setTimeout(()=>{

    loader.classList.add("hide");

  },2500);

});
/* GALLERY POPUP */

const images =
document.querySelectorAll(".gallery-img");

const popup =
document.getElementById("popup");

const popupImg =
document.getElementById("popupImg");

const closeBtn =
document.getElementById("closePopup");

const nextBtn =
document.getElementById("nextBtn");

const prevBtn =
document.getElementById("prevBtn");

let current = 0;

function showImage(index){

popup.style.display = "flex";

popupImg.src =
images[index].src;
}

images.forEach((img,index)=>{

img.addEventListener("click",()=>{

current = index;

showImage(current);

});

});

nextBtn.addEventListener("click",()=>{

current++;

if(current >= images.length){

current = 0;
}

showImage(current);

});

prevBtn.addEventListener("click",()=>{

current--;

if(current < 0){

current = images.length - 1;
}

showImage(current);

});

closeBtn.addEventListener("click",()=>{

popup.style.display = "none";

});