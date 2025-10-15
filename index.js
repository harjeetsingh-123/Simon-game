let  gameseq=[];
let  userseq=[];

let  btns=["red","yellow","green","purple"];

let  gameStart=false;
let  level=0;

let  h1=document.querySelector("h1");

document.addEventListener("keypress",function(){
    if (gameStart==false){
        gameStart=true;
        console.log("Game Start");
        //  Level Up Button Function call  
        LevelUp();
    }
});
function LevelUp(){
    userseq=[];
    level++;
h1.innerText=`level:${level}`

let Randomidx=Math.floor(Math.random()*4);
let randomColor=btns[Randomidx];
gameseq.push(randomColor);
console.log(gameseq);
let  Randombtn=document.querySelector(`.${randomColor}`);
//  Game btn  Flash call.
btnflash(Randombtn)
}

//  Game  Flash  Button.

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    },1000); 
}

//  Access  Buttons  and Track  press  button.

  let  Btns  =document.querySelectorAll(".btn")
  for (const btn of Btns){
    btn.addEventListener("click",function(){
        userseq.push(btn.getAttribute("id"));
        UserFlash(this);
    })
}
// User flash Button  function
function UserFlash(btn){
    let  Btn=btn;
btn.classList.add("userFlash");
setTimeout(() =>{
    btn.classList.remove("userFlash");
}, 1000);

checkSeq(userseq.length-1);
}

//  Here we check  userSeq last index and  Game seqlast  index .
function checkSeq(idx){
    if (userseq[idx]===gameseq[idx]){
        if (userseq.length==gameseq.length) {
              setTimeout(function(){
              LevelUp ();
            },1000);   
        }
    } else {
        h1.innerHTML=`your Score <b>${level}</b> <br> Press  any  key to Start`;
           document.querySelector("body").style.backgroundColor="red";
        setTimeout(() =>{
            document.querySelector("body").style.backgroundColor="white";
        }, 200);
        reset();
    }
}
// Restart  Game.
function reset(){
    level =0;
    userseq=[];
    gameseq=[];
    gameStart=false;
}


