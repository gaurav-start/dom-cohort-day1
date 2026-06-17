const main = document.querySelector("main");

const btn = document.querySelector("button");
const topE1 =document.querySelector("#topE1");
const box = document.createElement("div");

box.classList.add("box");
 main.append(box);
let time=0;
let interval;
const randomColor=() =>{


    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`
}
const randomBox = () =>{
    box.style.backgroundColor=randomColor();
    let MainH = main.clientHeight-box.offsetHeight;
    let MainW = main.clientWidth-box.offsetWidth;

    time +=1;
        topE1.textContent = time;
        
    const rY= Math.random()*MainH;
    const rX = Math.random()*MainW;
    box.style.top = `${rY}px`;
    box.style.left = `${rX}px`;

}
btn.addEventListener("click",() =>{
    clearInterval(interval);


    interval = setInterval(() => {
        randomBox();
        

        
    }, 1000);
    setTimeout(() => {
        clearInterval(interval);
        
    }, 10000);


});

