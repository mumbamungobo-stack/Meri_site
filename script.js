const clickSound=document.getElementById("clickSound");
const music=document.getElementById("music");

function nextPage(num){
  clickSound.play();
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  const next=document.getElementById("page"+num);
  next.classList.add("active");
  gsap.fromTo(next,{opacity:0,y:50},{opacity:1,y:0,duration:1.2,ease:"power2.out"});
  if(num===10){document.querySelectorAll("button").forEach(b=>b.disabled=true); music.play();}
}

// Particles cœurs flottants interactifs
tsParticles.load("bg",{
  particles:{
    number:{value:50},
    shape:{type:"heart"},
    move:{enable:true,speed:2,random:true},
    size:{value:{min:3,max:8}},
    opacity:{value:0.8},
    interactivity:{events:{onhover:{enable:true,mode:"repulse"}}}
  }
});

// Prénom dynamique et message selon heure
const name="Meri";
document.querySelectorAll("#name,#finalName").forEach(el=>el.textContent=name+" ❤️");
const hour=new Date().getHours();
const greeting=hour<12?"Bonjour ☀️":hour<18?"Coucou 😏":"Bonsoir 🌙";
document.querySelectorAll(".page h1:first-child").forEach(el=>el.textContent=el.textContent+" "+greeting);