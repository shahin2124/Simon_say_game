let gameSeq = [];
let userSeq = [];
let btn = ["yellow","red","purple","green"];
let started = false;
level = 0;
h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game started");
        started = true;
        levelUp();
    }
    
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 300);

}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    }, 300);

}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randInx = Math.floor(Math.random()*4);
    let randColor = btn[randInx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}
function checkAns(idx){
   if(userSeq[idx] === gameSeq[idx]){
    if(userSeq.length == gameSeq.length){
        setTimeout(levelUp,1000);
    }
   }
   else{
    h2.innerHtml = `Game Over! <br> Your score was ${level}<br> Press any key to start.`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";
    },350);
    reset();
   }
}
function btnPressed(){
   let btn = this;
   console.log(btn);
   userFlash(btn);

   userColor = btn.getAttribute("id");
   console.log(userColor);
   userSeq.push(userColor);
   checkAns(userSeq.length - 1);
}
let allBtns = document.querySelectorAll(".btn");
for( let b of allBtns){
    b.addEventListener("click",btnPressed);
}
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}