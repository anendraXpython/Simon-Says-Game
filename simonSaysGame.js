let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");



document.addEventListener("keypress", startGame);

h2.addEventListener("click", startGame);
h2.addEventListener("touchstart", startGame);   // lets mobile taps start the game

document.addEventListener("touchstart", startGame); // tapping anywhere on screen also starts it


function startGame() {

    if (started == false) {

        console.log("game is started");

        started = true;

        levelUp();
    }

}


// ========================================
// GAME FLASH
// ========================================

function gameflash(btn) {

    btn.classList.add("flash");

    setTimeout(function() {

        btn.classList.remove("flash");

    }, 250);
}


// ========================================
// USER FLASH
// ========================================

function userflash(btn) {

    btn.classList.add("userflash");

    setTimeout(function() {

        btn.classList.remove("userflash");

    }, 250);
}


// ========================================
// LEVEL UP
// ========================================

function levelUp() {

    // User sequence reset
    userSeq = [];

    level++;

    h2.innerText = `Level ${level}`;


    // Generate random color

    let randIdx = Math.floor(Math.random() * btns.length);

    let randColor = btns[randIdx];

    let randBtn = document.querySelector(`.${randColor}`);


    // Add color to game sequence

    gameSeq.push(randColor);

    console.log(gameSeq);


    // Flash random button

    gameflash(randBtn);
}


// ========================================
// CHECK ANSWER
// ========================================

function checkAns(idx) {

    if (userSeq[idx] === gameSeq[idx]) {

        if (userSeq.length == gameSeq.length) {

            setTimeout(levelUp, 1000);
        }

    } else {

        h2.innerHTML =
            `GAME OVER ! Your SCORE was <b>${level}</b> <br> Press any key to start.`;


        // Game over red flash

        document.querySelector("body").style.backgroundColor = "red";


        setTimeout(function() {

            document.querySelector("body").style.backgroundColor = "white";

        }, 150);


        // Reset game

        reset();
    }
}


// ========================================
// USER BUTTON CLICK
// ========================================

function btnPress(e) {

    e.stopPropagation(); 

    console.log(this);

    let btn = this;

    userflash(btn);


    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);


    checkAns(userSeq.length - 1);
}


// ========================================
// BUTTONS
// ========================================

let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {

    btn.addEventListener("click", btnPress);
    btn.addEventListener("touchstart", btnPress); // NEW: mobile tap support on the color buttons too

}


// ========================================
// RESET
// ========================================

function reset() {

    started = false;

    gameSeq = [];

    userSeq = [];

    level = 0;
}
