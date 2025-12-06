
const slider = document.querySelector(".slider")
const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");

const left = document.createElement("button")
left.classList = "btn leftbtn";
left.textContent = "❮"
const right = document.createElement("button");
right.classList = "btn rightbtn";
right.textContent = "❯"

slider.prepend(left);
slider.append(right);

let index = 0;
let count = slide.length;


left.addEventListener("click",()=>{
    index--;
    if(index<0) index=count-1;
    slides.style.transform = `translateX(-${index*100}%)`;
});

right.addEventListener("click",()=>{
    index++;
    if(index>=count) index=0;
    slides.style.transform = `translateX(-${index*100}%)`;
});

