console.log("MikAPPLE LOADED");
const btn =
document.getElementById("theme-toggle");

btn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});
gsap.from(".hero-content",{
  opacity:0,
  y:100,
  duration:1.2
});

gsap.from(".hero-image",{
  opacity:0,
  x:100,
  duration:1.2
});
const themeToggle = document.getElementById("theme-toggle");

if(themeToggle){

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

}