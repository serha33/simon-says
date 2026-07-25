let gameseq = [];
let userseq = [];
let started = false;
let level = 0;
const h3 = document.querySelector("h3");
let btns = ["red", "green", "blue", "yellow"];
let startbtn = document.querySelector("#start-btn");
startbtn.addEventListener("click", function () {
    if (!started) {
        started = true;
        startbtn.style.display = "none";
        levelup();
    }
});
function checkans(idx) {
    idx = userseq.length - 1;
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelup, 1000);
            console.log(userseq[idx]);
            console.log(gameseq[idx]);

        }
    } else {
        h3.innerHTML = `Game Over! <br>Your score is ${level - 1}. </br>Press Retry to restart`;
        startbtn.innerText = "Retry";
        startbtn.style.display = "inline-block";
        reset();
    }
}
function btnflash(btn) {
    btn.classList.add("pressed");
    setTimeout(() => {
        btn.classList.remove("pressed");
    }, 200);
}
function userflash(btn) {
    btn.classList.add("opacity");
    setTimeout(() => {
        btn.classList.remove("opacity");
    }, 200);
}
function btnpressed() {
    let btn = this;
    userflash(btn);
    let usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    console.log("User sequence: ", userseq);
    checkans(userseq.length - 1);
}
function levelup() {
    level++;
    userseq = [];
    h3.innerHTML = `Level ${level}`;
    let randindex = Math.floor(Math.random() * 4);
    let randcolor = btns[randindex];
    let randbtn = document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    console.log("random generated color: ", gameseq);
    btnflash(randbtn);
}

let allbtn = document.querySelectorAll(".btn");
for (btn of allbtn) {
    btn.addEventListener("click", btnpressed);
}
function reset() {
    gameseq = [];
    userseq = [];
    level = 0;
    started = false;
}
