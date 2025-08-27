// script.js

const pads = document.querySelectorAll(".pad");
const startEndBtn = document.getElementById("startEndBtn");
const resetBtn = document.getElementById("resetBtn");
const scoreDisplay = document.getElementById("score");
const levelNum = document.querySelector("#level");
const instructionModal = document.getElementById("instructionModal");
const closeIcon = document.querySelector(".close");
const closeBtn = document.getElementById("closeGameOver");
const finalScore = document.getElementById("finalScore");

window.onload = function () {
    instructionModal.style.display ="flex";
};

closeIcon.addEventListener("click", ()=>{
    instructionModal.style.display = "none";
});

closeBtn.addEventListener("click", ()=>{
   gameOverModal.style.display = "none";
});

let gameSeq= [];       
let playerSeq = []; 
let level = 0;
let score =0;
let started = false;
let btns = ["green", "red", "yellow", "blue"];

function checkAns(idx) {
    if(playerSeq[idx] === gameSeq[idx]) {
        if(playerSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    } else {
        finalScore.innerText = score;
        gameOverModal.style.display = "block";
        reset();
        startEndBtn.textContent = "START GAME";
    }
}

function btnPress() {
    let btn = this;
    btnFlash(btn);
    userColor = btn.getAttribute("id");
    playerSeq.push(userColor); 

    checkAns(playerSeq.length-1);
}

let allBtns = document.querySelectorAll(".pad");
for(let btn of allBtns){
    btn.addEventListener("click", btnPress);
}


startEndBtn.addEventListener("click", function () {
    if (!started) {
        started = true;
        score = 0;
        console.log("Game Started");
        startEndBtn.textContent = "END GAME";
        levelUp();
    } else {
        finalScore.innerText = score;
        gameOverModal.style.display = "block";
        started = false;
        startEndBtn.textContent = "START GAME";
        level = 0;
        score = 0;
        levelNum.innerText = level;
        scoreDisplay.innerText = score;
        reset();
    }
});

function btnFlash (btn) {
   btn.classList.add("flash");
   setTimeout(function () {
     btn.classList.remove("flash")
   }, 200);
}

function levelUp() {
    playerSeq = [];
    level++;
    score = level-1;
    levelNum.innerText = level;
    scoreDisplay.innerText = score;
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);
    console.log(gameSeq)
    let randBtn = document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
};


function reset() {
    started = false;
    gameSeq = [];
    playerSeq = [];
    level =0;
    score =0;
    levelNum.innerText = level;
    scoreDisplay.innerText =score;
}

resetBtn.addEventListener("click", reset);