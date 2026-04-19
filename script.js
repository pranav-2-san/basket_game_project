let gameArea = document.getElementById("gameArea");
let basket = document.getElementById("basket");
let scoreDisplay = document.getElementById("score");
let livesDisplay = document.getElementById("lives");
let gameOverText = document.getElementById("gameOver");
let restartBtn = document.getElementById("restartBtn");

let score = 0;
let lives = 3;
let basketX = 160;
let gameRunning = true;

basket.style.left = basketX + "px";


// keyboard control
document.addEventListener("keydown", function(event){

    if(!gameRunning) return;

    if(event.key == "ArrowLeft"){
        basketX -= 20;
    }

    if(event.key == "ArrowRight"){
        basketX += 20;
    }

    if(basketX < 0){
        basketX = 0;
    }

    if(basketX > 320){
        basketX = 320;
    }

    basket.style.left = basketX + "px";
});


// mouse control
gameArea.addEventListener("mousemove", function(e){

    if(!gameRunning) return;

    let rect = gameArea.getBoundingClientRect();
    basketX = e.clientX - rect.left - 40;

    if(basketX < 0){
        basketX = 0;
    }

    if(basketX > 320){
        basketX = 320;
    }

    basket.style.left = basketX + "px";
});


// create ball
function createBall(){

    if(!gameRunning) return;

    let ball = document.createElement("div");
    ball.classList.add("ball");

    let x = Math.random() * 380;
    ball.style.left = x + "px";

    gameArea.appendChild(ball);

    let topPosition = 0;

    let fall = setInterval(function(){

        if(!gameRunning){
            clearInterval(fall);
            return;
        }

        topPosition += 5;
        ball.style.top = topPosition + "px";

        let basketRect = basket.getBoundingClientRect();
        let ballRect = ball.getBoundingClientRect();

        // caught
        if(
            ballRect.bottom >= basketRect.top &&
            ballRect.left < basketRect.right &&
            ballRect.right > basketRect.left
        ){
            score++;
            scoreDisplay.innerText = score;

            ball.remove();
            clearInterval(fall);
        }

        // missed
        if(topPosition > 500){

            lives--;
            updateLives();

            ball.remove();
            clearInterval(fall);

            if(lives == 0){
                endGame();
            }
        }

    },30);
}


// update hearts
function updateLives(){

    let hearts = "";

    for(let i=0;i<lives;i++){
        hearts += "❤️ ";
    }

    livesDisplay.innerHTML = hearts;
}


// end game
function endGame(){

    gameRunning = false;

    gameOverText.innerText = "Game Over!";
    restartBtn.style.display = "inline-block";
}


// restart game
restartBtn.addEventListener("click", function(){

    score = 0;
    lives = 3;
    gameRunning = true;

    scoreDisplay.innerText = score;
    gameOverText.innerText = "";
    restartBtn.style.display = "none";

    updateLives();

    // remove all balls
    document.querySelectorAll(".ball").forEach(ball => ball.remove());

});


// create balls
setInterval(createBall,1000);